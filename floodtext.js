// Flood message reader. A small naive Bayes model (trained in the browser) estimates depth; plain code finds the street.
(function () {
  const TRAIN = {
    0: "tidak banjir|aman tidak ada genangan|sudah surut jalan kering|jalan kering bisa lewat|air sudah surut semua|hari ini tidak ada air|no flood here|road is dry|the water is gone|all clear no water|not flooded today|dry and fine",
    10: "banjir semata kaki|air setinggi mata kaki|genangan tipis di jalan|tergenang sedikit masih bisa lewat|cuma sampai mata kaki|ada genangan kecil|ankle deep water|water up to my ankles|shallow puddles on the road|just a little water|water covers my shoes|slightly flooded",
    25: "banjir sebetis|air setinggi betis|air sampai setengah kaki|motor masih nekat lewat air sebetis|genangan sampai betis|air di bawah lutut|calf deep water|water up to the calf|shin deep flooding|water halfway to the knee|below the knee|water covers half the motorbike wheel",
    45: "banjir selutut|air setinggi lutut|air sampai dengkul|motor mogok banjir selutut|banjir parah sedengkul|air sudah selutut orang dewasa|knee deep water|water up to my knees|flood reaches the knee|knee high flooding|motorbikes stalling in knee water|water at knee level",
    70: "banjir sepaha|air setinggi paha|air sampai pinggang|banjir setinggi pinggang|air sudah sedada|mobil terendam banjir|thigh deep water|water up to the waist|waist high flood|chest deep water|cars are submerged|water above the knees to the thigh"
  };
  const words = t => t.toLowerCase().replace(/[^a-z ]+/g, " ").split(/\s+/).filter(Boolean);
  const grams = t => words(t).flatMap((w, i, a) => {
    const p = `^${w}$`, out = [w];
    if (i) out.push(a[i - 1] + "_" + w);
    for (let j = 0; j + 4 <= p.length; j++) out.push("#" + p.slice(j, j + 4));
    return out;
  });
  const vocab = new Set(), model = Object.entries(TRAIN).map(([cm, text]) => {
    const n = {}; let total = 0;
    text.split("|").flatMap(grams).forEach(g => { n[g] = (n[g] || 0) + 1; total++; vocab.add(g); });
    return {cm: Number(cm), n, total};
  });
  const plain = t => " " + words(t.replace(/\b(jalan|jln|jl)\b\.?/gi, " ")).join(" ") + " ";
  function read(message, streets) {
    const text = plain(message);
    let street = null, part = "";
    streets.forEach(s => {
      const full = plain(s).trim();
      [full, full.replace(/ raya$/, ""), full.replace(/^pluit /, "")].forEach(c => {
        if (c.includes(" ") && c.length > part.length && text.includes(` ${c} `)) { street = s; part = c; }
      });
    });
    const num = message.match(/(\d{1,3})\s*(cm|centi)/i);
    if (num) return {street, cm: Number(num[1]), sure: true};
    if (!/banjir|genang|air|surut|kering|aman|water|flood|dry|deep|puddle|submerged|clear/i.test(message)) return {street, cm: null, sure: false};
    const g = grams(part ? text.replace(part, " ") : text).filter(x => vocab.has(x));
    if (!g.length) return {street, cm: null, sure: false};
    const scores = model.map(m => ({cm: m.cm, s: g.reduce((a, x) => a + Math.log(((m.n[x] || 0) + 0.3) / (m.total + 0.3 * vocab.size)), 0)})).sort((a, b) => b.s - a.s);
    return {street, cm: scores[0].cm, sure: (scores[0].s - scores[1].s) / g.length > 0.1};
  }
  if (typeof document === "undefined") { module.exports = read; return; }

  let mark = null;
  const out = $("msgOut");
  $("msgRead").onclick = () => {
    if (mark) { mark.remove(); mark = null; }
    if (!rawArea) { out.textContent = "Load an area first."; return; }
    const names = [...new Set(rawArea.edges.flatMap(e => [].concat(e.name || [])))];
    const r = read($("msg").value, names);
    if (r.cm === null) { out.textContent = "I could not tell the depth. Set it with the slider below."; return; }
    if (r.cm === 0) { out.textContent = `This reads as no water${r.street ? " on " + r.street : ""}. Nothing to mark.`; return; }
    out.innerHTML = `<p><b>${r.street || "Street not found"}</b>, about <b>${r.cm} cm</b>${r.sure ? "" : " (not sure, please check)"}</p><button type="button" class="btn small main" id="msgUse">Yes, use this depth</button>`;
    $("msgUse").onclick = () => {
      $("cm").value = r.cm; $("cm").dispatchEvent(new Event("input", {bubbles: true}));
      setTool("flood");
      if (r.street) {
        const lines = rawArea.edges.filter(e => [].concat(e.name).includes(r.street)).map(e => e.line || [rawArea.nodes[e.u], rawArea.nodes[e.v]]);
        mark = L.polyline(lines, {color: "#e8a317", weight: 12, opacity: 0.5, interactive: false}).addTo(map);
        map.fitBounds(mark.getBounds());
      }
      out.textContent = "Now tap the map where the water is." + (r.street ? " The street is highlighted." : "");
    };
  };
})();
