// RiverWatch: a small logistic-regression model trained in Colab. It runs here in the browser.
// It predicts high RIVER FLOW for tomorrow, not flooding on a street.
async function loadRiverwatch() {
  const M = await fetch("riverwatch.json").then(r => r.json());
  const q = `latitude=${M.lat}&longitude=${M.lon}&timezone=auto`;
  const [rain, flow] = await Promise.all([
    fetch(`https://api.open-meteo.com/v1/forecast?${q}&daily=precipitation_sum&past_days=7&forecast_days=1`).then(r => r.json()),
    fetch(`https://flood-api.open-meteo.com/v1/flood?${q}&daily=river_discharge&past_days=7&forecast_days=2`).then(r => r.json())
  ]);
  const rp = rain.daily.precipitation_sum, rd = rain.daily.time, fm = {}, sum = a => a.reduce((x, y) => x + y, 0);
  flow.daily.time.forEach((d, i) => fm[d] = flow.daily.river_discharge[i]);
  let x = null, day = null;
  for (let i = rd.length - 1; i >= 6; i--) {
    const f = fm[rd[i]], s7 = rp.slice(i - 6, i + 1);
    if (Number.isFinite(f) && s7.every(Number.isFinite)) { const v = {rain: rp[i], rain_3d: sum(rp.slice(i - 2, i + 1)), rain_7d: sum(s7), rain_prev2: sum(rp.slice(i - 2, i)), rain_prev4: sum(rp.slice(i - 6, i - 2)), flow: f};
      x = M.features.map(n => v[n]); day = rd[i]; break; }
  }
  if (!x) throw new Error("no data");
  // standardise each input, weight it, add the intercept, squash to 0..1
  const z = x.reduce((a, v, k) => a + M.coef[k] * (v - M.mean[k]) / M.std[k], M.intercept);
  const score = 1 / (1 + Math.exp(-z));
  return {M, x, day, score, warn: score > M.cutoff};
}
