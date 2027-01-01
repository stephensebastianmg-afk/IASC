// Shared by every page: light/dark theme, saved depth limits, header, background and settings dialog.
(function () {
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const DEFAULTS = {wheelchair: 5, walkingCautious: 10, walking: 30};
  const NAMES = {wheelchair: "Wheelchair", walkingCautious: "Walking, cautious", walking: "Walking"};
  const HELP = {wheelchair: "Manual or powered chair", walkingCautious: "Elderly, or with a child", walking: "Normal walking"};
  const SUB = {
    wheelchair: c => `Blocked at ${c} cm of water`,
    walkingCautious: c => `Elderly or with a child: ${c} cm`,
    walking: c => `Normal walking: ${c} cm`
  };
  const MAX_CM = 60;
  // Moving water: stop when depth (m) x speed (m/s) reaches this. 0.3 is the top of the lowest hazard class (H1) in
  // Australian Disaster Resilience Guideline 7-3. The two stricter values are our own cautious assumptions.
  const DV = {wheelchair: 0.1, walkingCautious: 0.15, walking: 0.3};

  // ---- theme (set before the page paints) ----
  let theme = store.get("fw_theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.dataset.theme = theme;

  // ---- depth limits ----
  function readCm() {
    let saved = {};
    try { saved = JSON.parse(store.get("fw_limits") || "{}"); } catch (e) {}
    const out = {};
    for (const k in DEFAULTS) { const n = Number(saved[k]); out[k] = Number.isFinite(n) && n >= 1 && n <= MAX_CM ? Math.round(n) : DEFAULTS[k]; }
    return out;
  }
  let cm = readCm();
  function limits() {
    const L = {};
    for (const k in DEFAULTS) L[k] = {name: NAMES[k], cm: cm[k], sub: SUB[k](cm[k]), noSteps: k === "wheelchair", dv: DV[k]};
    return L;
  }
  const announce = name => document.dispatchEvent(new CustomEvent(name));
  function setLimit(k, v) { cm[k] = v; store.set("fw_limits", JSON.stringify(cm)); announce("fw:limits"); }
  function resetLimits() { cm = {...DEFAULTS}; store.set("fw_limits", JSON.stringify(cm)); announce("fw:limits"); }
  function setTheme(t) { theme = t; document.documentElement.dataset.theme = t; store.set("fw_theme", t); announce("fw:theme"); syncThemeButton(); }
  const cssVar = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();

  // ---- background: contour lines like a topographic map ----
  function contours() {
    const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 1600 1000"); svg.setAttribute("preserveAspectRatio", "xMidYMid slice"); svg.setAttribute("aria-hidden", "true");
    const hills = [[1250, 230, 15, 0.5], [260, 780, 13, 1.7], [760, 1000, 9, 3.1]];
    let d = "";
    for (const [cx, cy, rings, ph] of hills) {
      for (let k = 1; k <= rings; k++) {
        let p = "";
        for (let a = 0; a <= 72; a++) {
          const t = a / 72 * Math.PI * 2, r = k * 46 * (1 + .16 * Math.sin(3 * t + ph + k * .08) + .09 * Math.sin(5 * t + ph * 2));
          p += (a ? "L" : "M") + (cx + r * Math.cos(t) * 1.25).toFixed(1) + " " + (cy + r * Math.sin(t) * .8).toFixed(1);
        }
        d += p + "Z";
      }
    }
    const path = document.createElementNS(NS, "path");
    path.setAttribute("d", d); path.setAttribute("fill", "none"); path.setAttribute("stroke", "currentColor"); path.setAttribute("stroke-width", "1.4");
    svg.appendChild(path);
    const bg = document.createElement("div"); bg.className = "bg"; bg.appendChild(svg);
    document.body.prepend(bg);
  }

  // ---- header ----
  const sun = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>';
  const moon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/></svg>';
  function syncThemeButton() {
    const b = document.getElementById("fwTheme"); if (!b) return;
    const label = theme === "dark" ? "Light mode" : "Dark mode";
    b.innerHTML = theme === "dark" ? sun : moon;
    b.setAttribute("aria-label", label); b.title = label;
    const bar = document.querySelector('meta[name="theme-color"]') || document.head.appendChild(Object.assign(document.createElement("meta"), {name: "theme-color"}));
    bar.content = cssVar("--deep");
  }
  function header(active) {
    const el = document.getElementById("site-header"); if (!el) return;
    const link = (href, label, id) => `<a href="${href}"${active === id ? ' aria-current="page"' : ""}>${label}</a>`;
    el.innerHTML = `<header class="site"><div class="site-in">
      <a class="logo" href="index.html"><svg viewBox="0 0 26 34" aria-hidden="true"><rect x="2" y="1" width="12" height="32" fill="#fbfbf8" stroke="currentColor" stroke-width="2"/><path d="M2 5h6M2 11h6M2 17h6M2 23h6M2 29h6" stroke="currentColor" stroke-width="3"/><path d="M2 20c3-2 5 2 8 0s3-2 4-1v14H2z" fill="#52b6e6" opacity=".9"/></svg>Clearway</a>
      <nav aria-label="Pages">${active === "home" ? '<a href="#how">How it works</a><a href="#limits">Limits</a>' : ""}${link("app.html", "Route map", "app")}${link("riverwatch.html", "RiverWatch", "river")}${link("plan.html", "Who's trapped", "plan")}</nav>
      <div class="site-tools">
        <button type="button" class="btn small" id="fwHeights"><span class="wide">Depth limits</span><span class="narrow">Limits</span></button>
        <button type="button" class="btn small" id="fwTheme"></button></div>
    </div><div class="ruler" aria-hidden="true"></div></header>`;
    document.getElementById("fwTheme").onclick = () => setTheme(theme === "dark" ? "light" : "dark");
    document.getElementById("fwHeights").onclick = openSettings;
    syncThemeButton();
  }

  // ---- settings dialog ----
  let dlg;
  function openSettings() {
    if (!dlg) {
      dlg = document.createElement("dialog"); dlg.className = "fw"; dlg.setAttribute("aria-labelledby", "fwT");
      dlg.innerHTML = `<form method="dialog"><h2 id="fwT">Depth limits</h2>
        <p>How deep the water can be before each traveller cannot pass, from 1 to ${MAX_CM} cm. Changes apply straight away and are saved in this browser.</p>
        ${Object.keys(DEFAULTS).map(k => `<div class="fw-row"><label for="fw_${k}"><b>${NAMES[k]}</b><small>${HELP[k]}. Default ${DEFAULTS[k]} cm</small></label><input id="fw_${k}" type="number" inputmode="numeric" min="1" max="${MAX_CM}" step="1"></div>`).join("")}
        <p class="fw-err" id="fwErr" role="alert"></p>
        <div class="fw-actions"><button type="button" class="btn" id="fwReset">Reset to defaults</button><button class="btn main">Done</button></div></form>`;
      document.body.appendChild(dlg);
      Object.keys(DEFAULTS).forEach(k => dlg.querySelector("#fw_" + k).oninput = e => {
        const n = Number(e.target.value);
        if (!Number.isInteger(n) || n < 1 || n > MAX_CM) { dlg.querySelector("#fwErr").textContent = `${NAMES[k]}: enter a whole number from 1 to ${MAX_CM}.`; return; }
        dlg.querySelector("#fwErr").textContent = ""; setLimit(k, n);
      });
      dlg.querySelector("#fwReset").onclick = () => { resetLimits(); fill(); dlg.querySelector("#fwErr").textContent = ""; };
    }
    const fill = () => Object.keys(DEFAULTS).forEach(k => dlg.querySelector("#fw_" + k).value = cm[k]);
    fill(); dlg.showModal();
  }

  window.FW = {limits, setLimit, resetLimits, setTheme, cssVar, DEFAULTS, MAX_CM, openSettings, theme: () => theme};
  document.addEventListener("DOMContentLoaded", () => { contours(); header(document.body.dataset.page); });
  // keeps the pages and Jakarta demo available without a connection
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
