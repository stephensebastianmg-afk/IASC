// River watch for other places: is the forecast river flow unusual compared with this river's own history?
// Data: GloFAS river model through Open-Meteo. No training, no AI: just percentiles.
const FLOOD_API = "https://flood-api.open-meteo.com/v1/flood";
const HISTORY = ["1997-01-01", "2020-12-31"];

function percentile(values, q) {
  const v = values.filter(Number.isFinite).sort((a, b) => a - b);
  if (!v.length) return null;
  const i = (v.length - 1) * q, lo = Math.floor(i);
  return v[lo] + (v[Math.min(lo + 1, v.length - 1)] - v[lo]) * (i - lo);
}
async function getJson(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(r.status === 429 ? "the free data service is busy, try again later" : "the data service answered " + r.status);
  return r.json();
}
// The model grid is about 5 km, so the nearest square may hold a tiny stream. Look at 9 squares and take the biggest river.
async function findRiver(lat, lon) {
  const lats = [], lons = [];
  for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) { lats.push((lat + i * .05).toFixed(3)); lons.push((lon + j * .05).toFixed(3)); }
  const j = await getJson(`${FLOOD_API}?latitude=${lats}&longitude=${lons}&daily=river_discharge&past_days=92&forecast_days=1`);
  let best = null;
  (Array.isArray(j) ? j : [j]).forEach((c, k) => {
    const v = c.daily.river_discharge.filter(Number.isFinite);
    const mean = v.length ? v.reduce((a, b) => a + b, 0) / v.length : -1;
    if (!best || mean > best.mean) best = {mean, lat: Number(lats[k]), lon: Number(lons[k])};
  });
  if (!best || best.mean < 1) throw new Error("no sizeable river was found near this point");
  return best;
}
function level(peak, p95, p99) {
  if (peak > p99) return {key: "far", text: "River forecast far above normal"};
  if (peak > p95) return {key: "high", text: "River forecast unusually high"};
  return {key: "usual", text: "River forecast within its usual range"};
}
async function checkRiver(lat, lon) {
  const cacheKey = `fw_river_${lat.toFixed(2)}_${lon.toFixed(2)}`;
  let base = null;
  try { base = JSON.parse(localStorage.getItem(cacheKey)); } catch (e) {}
  if (!base) {
    const at = await findRiver(lat, lon);
    const h = await getJson(`${FLOOD_API}?latitude=${at.lat}&longitude=${at.lon}&daily=river_discharge&start_date=${HISTORY[0]}&end_date=${HISTORY[1]}`);
    const all = h.daily.river_discharge.filter(Number.isFinite);
    if (all.length < 3000) throw new Error("there is not enough river history for this point");
    base = {lat: at.lat, lon: at.lon, p50: percentile(all, .5), p95: percentile(all, .95), p99: percentile(all, .99)};
    try { localStorage.setItem(cacheKey, JSON.stringify(base)); } catch (e) {}
  }
  const [f, rain] = await Promise.all([
    getJson(`${FLOOD_API}?latitude=${base.lat}&longitude=${base.lon}&daily=river_discharge&forecast_days=7`),
    getJson(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=precipitation_sum&forecast_days=7&timezone=auto`).catch(() => null)
  ]);
  const days = f.daily.time.map((d, i) => ({date: d, flow: f.daily.river_discharge[i], rain: rain ? rain.daily.precipitation_sum[rain.daily.time.indexOf(d)] : null})).filter(d => Number.isFinite(d.flow));
  if (!days.length) throw new Error("no forecast is available for this point");
  const peak = Math.max(...days.map(d => d.flow));
  return {base, days, peak, ...level(peak, base.p95, base.p99)};
}
if (typeof module !== "undefined") module.exports = {percentile, level, findRiver, checkRiver};
