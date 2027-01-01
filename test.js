const C = require("./core.js"), fs = require("fs"), assert = require("assert");
const P = (r, c) => ({lat: -6.1 + r * 0.0005, lon: 106.8 + c * 0.0005}), N = (r, c) => 1000 + r * 10 + c, ll = p => [p.lat, p.lon];
const els = [];
for (let r = 0; r < 6; r++) els.push({type: "way", tags: {highway: "residential", name: "Row " + r}, nodes: [0,1,2,3,4,5].map(c => N(r, c)), geometry: [0,1,2,3,4,5].map(c => P(r, c))});
for (let c = 0; c < 6; c++) els.push({type: "way", tags: {highway: "residential", name: "Col " + c}, nodes: [0,1,2,3,4,5].map(r => N(r, c)), geometry: [0,1,2,3,4,5].map(r => P(r, c))});
els.push({type: "way", tags: {highway: "footway"}, nodes: [9001, 9002], geometry: [{lat: -6.2, lon: 106.9}, {lat: -6.2001, lon: 106.9}]});
const G = C.makeGraph(C.fromOverpass({elements: els}));
assert(!G.nodes[9001], "island removed");
assert(G.edges.every(e => e.len <= 15.5), "short pieces");
const S = C.nearestNode(G, ll(P(0,0))), T = C.nearestNode(G, ll(P(0,5))), dry = C.route(G, S, T, {}, 5);
// a flood a QUARTER of the way along a road segment must be caught (the old bug)
const d = C.depthMap(G, [{lat: -6.1, lon: 106.8 + 2.25 * 0.0005, r: 10, cm: 30}]);
assert(Object.keys(d).length >= 1 && Object.keys(d).length <= 4, "only the covered pieces");
assert(C.route(G, S, T, d, 5).len > dry.len + 50, "wheelchair detours");
assert(Math.abs(C.route(G, S, T, d, 40).len - dry.len) < 1, "walker passes");
assert(Math.abs(C.depthMap(G, [{street: "Row 0", cm: 9}]) && dry.len - 5 * C.dist(ll(P(0,0)), ll(P(0,1)))) < 1, "length kept");
const dir = C.directions(G, C.route(G, C.nearestNode(G, ll(P(0,0))), C.nearestNode(G, ll(P(3,3))), {}, 5));
assert(dir[0].text.startsWith("Head ") && dir.slice(1).every(s => /^(Turn left|Turn right|Continue|Turn back)/.test(s.text)), "directions");
// turn sense: go east then north = left turn
const L = C.makeGraph(C.fromOverpass({elements: [els[0], els[11]]}));
const t = C.directions(L, C.route(L, C.nearestNode(L, ll(P(0,0))), C.nearestNode(L, ll(P(4,5))), {}, 5));
assert(t[1].text === "Turn left onto Col 5", t[1].text);
// Jakarta data
const J = JSON.parse(fs.readFileSync("roads.json")), X = JSON.parse(fs.readFileSync("examples.json"));
const GJ = C.makeGraph({nodes: J.nodes, edges: J.edges});
const s = C.nearestNode(GJ, [J.start[1], J.start[2]]), g = C.nearestNode(GJ, [J.goal[1], J.goal[2]]);
const dj = C.depthMap(GJ, X.map(x => ({street: x.street, cm: x.depth_cm})));
console.log("Jakarta dry", Math.round(C.route(GJ, s, g, {}, 1).len), "| 6 messages 5/10/40:", [5,10,40].map(l => { const r = C.route(GJ, s, g, dj, l); return r ? Math.round(r.len) : "none"; }).join(" / "), "| pieces", GJ.edges.length);
let seed = 7, rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, miss = 0;
for (let k = 0; k < 2000; k++) { const e = GJ.edges[Math.floor(rnd() * GJ.edges.length)], f = rnd(), p = [0,1].map(i => e.line[0][i] + f * (e.line[1][i] - e.line[0][i])); if (!C.hit({lat: p[0], lon: p[1], r: 15, cm: 1}, e)) miss++; }
assert.strictEqual(miss, 0, "no missed floods");
console.log("ALL TESTS PASSED");

// ---- v4: moving water, leave-by, cut-off ----
const W = {cm: 5, dv: 0.1, noSteps: true}, K = {cm: 40, dv: 0.3};
assert.strictEqual(C.effectiveCm({cm: 20, v: 0}, K), 20, "still water");
assert.strictEqual(C.effectiveCm({cm: 10, v: 1.5}, K), 40, "a quarter of the limit in fast water");
assert.strictEqual(C.effectiveCm({cm: 9, v: 1.5}, K), 9, "just under a quarter of the limit");
assert.strictEqual(C.effectiveCm({cm: 3, v: 2}, K), 40, "very fast water");
const mid = {lat: -6.1, lon: 106.8 + 2.25 * 0.0005, r: 10, cm: 20};
assert(Math.abs(C.route(G, S, T, C.depthMap(G, [mid], K), 40).len - dry.len) < 1, "still: walker passes");
assert(C.route(G, S, T, C.depthMap(G, [{...mid, v: 1.5}], K), 40).len > dry.len + 50, "fast: walker detours");
// leave-by: block every way into the corner with slowly rising water
const corner = [{lat: -6.1, lon: 106.8, r: 40, cm: 10}];
const lb = C.leaveBy(G, S, T, corner, K, 1.3, 30);
assert(lb.state === "closing" && lb.minutes >= 55 && lb.minutes <= 60, "10 cm rising 30 cm/h reaches 40 cm in 60 min, minus walking time: " + lb.minutes);
assert.strictEqual(C.leaveBy(G, S, T, [], K, 1.3, 30).state, "open");
assert.strictEqual(C.leaveBy(G, S, T, [{...corner[0], cm: 50}], K, 1.3, 30).state, "closed");
// cut-off: a single dead-end street, flooded in the middle, strands the far part
const line = C.makeGraph(C.fromOverpass({elements: [els[0]]}));
const home = [C.nearestNode(line, [P(0,0).lat, P(0,0).lon])];
const co = C.cutOff(line, home, [{lat: -6.1, lon: 106.8 + 2.5 * 0.0005, r: 10, cm: 30}], W);
const unit = C.dist([P(0,0).lat, P(0,0).lon], [P(0,1).lat, P(0,1).lon]);
assert(co.lostM > 2 * unit && co.lostM < 2.6 * unit && co.floodedM > 0, "far half stranded " + co.lostM / unit);
assert.strictEqual(C.cutOff(G, [S], [mid], W).lost.size, 0, "a grid has other ways round");
const cr = C.criticalStreets(GJ, [s, g], [], W, 25);
console.log("Jakarta weak streets (example safe places):", cr.slice(0, 5).map(r => r.name + " " + Math.round(r.strandedM) + "m").join("; "));
const demoCut = C.cutOff(GJ, [s, g], X.map(x => ({street: x.street, cm: x.depth_cm})), W);
console.log("with 6 messages, wheelchair cut off m:", Math.round(demoCut.lostM), "flooded m:", Math.round(demoCut.floodedM), "of", Math.round(demoCut.total));
console.log("V4 TESTS PASSED");

// a short unnamed piece between two parts of one street is not announced as two turns
{
  const g = {nodes: {1: [0, 0], 2: [0, .001], 3: [0, .0011], 4: [0, .002]}, edges: [{i: 0, name: "High Street", len: 111}, {i: 1, name: "", len: 11}, {i: 2, name: "High Street", len: 100}]};
  const d = C.directions(g, {edges: [0, 1, 2], nodes: [1, 2, 3, 4]});
  require("assert")(d.length === 1 && Math.round(d[0].m) === 222, "short unnamed piece merged");
  console.log("POLISH TESTS PASSED");
}

// problems found in review
{
  const A = require("assert");
  const g = C.makeGraph({nodes: {1: [0, 0], 2: [0, .0018], 3: [.0001, .0009]}, edges: [
    {u: 1, v: 2, len: 200, name: "Wet", hw: "", line: [[0, 0], [0, .0018]]},
    {u: 1, v: 3, len: 101, name: "Dry", hw: "", line: [[0, 0], [.0001, .0009]]},
    {u: 3, v: 2, len: 101, name: "Dry", hw: "", line: [[.0001, .0009], [0, .0018]]}]});
  const r = C.route(g, 1, 2, C.depthMap(g, [{street: "Wet", cm: 29}]), 30);
  A.strictEqual(Math.round(r.len), 202, "does not wade to save 2 m");
  A(C.effectiveCm({cm: 3, v: 0.5}, {cm: 5, dv: .1}) === 5, "flowing water halves the wheelchair limit");
  A(C.effectiveCm({cm: 8, v: 1.5}, {cm: 30, dv: .3}) === 30, "fast water quarters the walking limit");
  A(C.effectiveCm({cm: 0, v: 2}, {cm: 30, dv: .3}) === 0, "a dry report stays dry");
  const t = {cm: 10, dv: .15};
  A(C.leaveBy(g, 1, 2, [{street: "Wet", cm: 0}, {street: "Dry", cm: 0}], t, 1, 30).state === "open", "dry reports never rise");
  const lb = C.leaveBy(g, 1, 2, [{street: "Dry", cm: 50}, {street: "Wet", cm: 4}], t, 1, 10);
  const water = 4 + 10 * (lb.minutes + 200 / 60) / 60;
  A(lb.state === "closing" && water < 10 && water > 9.7, "leave-by is checked at the minute you reach the road: " + lb.minutes);
  console.log("REVIEW TESTS PASSED");
}

// ---- v9: barriers, unnamed paths, live areas, stair data, landmarks, Indonesian ----
{
  const sq = (r, c) => C.nearestNode(G, ll(P(r, c))), from = sq(0, 0), to = sq(0, 5);
  const bar = {lat: -6.1, lon: 106.8 + 2.25 * 0.0005, all: false};
  const chair = {cm: 5, dv: 0.1, noSteps: true}, walker = {cm: 30, dv: 0.3};
  const go = t => C.route(G, from, to, C.depthMap(G, C.blocks([bar], t), t), t.cm, t.noSteps).len;
  const plain = C.route(G, from, to, {}, 1).len;
  assert(go(chair) > plain + 50, "a wheelchair barrier diverts the wheelchair");
  assert(Math.abs(go(walker) - plain) < 1, "and not a walker");
  bar.all = true; assert(go(walker) > plain + 50, "a barrier for everyone diverts the walker too");
  const onRoad = C.snap(G, [-6.1 + 0.00007, 106.8 + 1.5 * 0.0005]);
  assert(Math.abs(onRoad[0] + 6.1) < 1e-9, "barrier snaps onto the road");

  // live areas: the same square as GeoJSON and as TopoJSON
  const ring = [[106.7999, -6.1001], [106.8011, -6.1001], [106.8011, -6.0999], [106.7999, -6.0999], [106.7999, -6.1001]], props = {state: 2, area_name: "RW 1"};
  const a = C.parseAreas({result: {type: "FeatureCollection", features: [{properties: props, geometry: {type: "Polygon", coordinates: [ring]}}]}});
  const b = C.parseAreas({result: {type: "Topology", arcs: [ring], objects: {output: {geometries: [{type: "Polygon", arcs: [[0]], properties: props}]}}}});
  assert.deepStrictEqual(a, b, "both formats read the same");
  assert.strictEqual(a[0].cm, 70, "minor flood counted at the top of its range");
  assert(Object.keys(C.depthMap(G, a)).length > 5, "roads inside the area are wet");
  assert(C.inside([-6.1, 106.8005], a[0].poly[0]) && !C.inside([-6.1, 106.802], a[0].poly[0]), "inside / outside");
  assert.throws(() => C.parseAreas({result: {message: "error"}}), "a strange answer is not read as dry");

  // stair data is matched by position
  const raw = {nodes: {1: [-6, 106], 2: [-6, 106.001]}, edges: [{u: 1, v: 2, len: 110, name: "", line: [[-6, 106], [-6, 106.0005], [-6, 106.001]]}]};
  const d = C.addDetails(raw, {elements: [{type: "way", tags: {highway: "steps"}, geometry: [{lat: -6, lon: 106.0005}, {lat: -6, lon: 106.001}]}]});
  assert(d.matched === 1 && d.raw.edges[0].hw === "steps", "steps found on a simplified road");
  assert.strictEqual(C.addDetails(raw, {elements: [{type: "way", tags: {highway: "steps"}, geometry: [{lat: -6.001, lon: 106}, {lat: -6.001, lon: 106.001}]}]}).matched, 0, "a street nearby is not matched");

  // landmarks
  const lm = C.directions(G, C.route(G, sq(0, 0), sq(3, 3), {}, 5), [{name: "Toko Test", at: ll(P(0, 3))}]);
  assert(lm.some(s => /near Toko Test/.test(s.text)) || C.directions(G, C.route(G, sq(0, 0), sq(3, 3), {}, 5)).length === 1, "landmark named at a turn");

  // a path with no name that is the only way out is ranked
  const way = (name, ids, pts) => ({type: "way", tags: name ? {highway: "residential", name} : {highway: "footway"}, nodes: ids, geometry: pts});
  const Q = x => ({lat: -6.3, lon: 106.8 + x * 0.001});
  const H = C.makeGraph(C.fromOverpass({elements: [way("Home Street", [1, 2], [Q(0), Q(1)]), way("", [2, 3], [Q(1), Q(2)]), way("Shelter Road", [3, 4], [Q(2), Q(3)])]}));
  const top = C.criticalStreets(H, [C.nearestNode(H, ll(Q(3)))], [], walker, 40);
  assert(top.some(r => r.section !== undefined && /^Unnamed path near /.test(r.name)), "unnamed link is ranked");
}
// Indonesian: sentences with numbers and names in them
{
  const vm = require("vm"), box = {window: {FW: {}}, localStorage: {getItem: () => "id"}, document: {addEventListener() {}}, CustomEvent: function () {}};
  vm.runInNewContext(fs.readFileSync("i18n.js", "utf8"), box);
  const tr = box.window.FW.tr;
  assert.strictEqual(tr("Turn left onto Jalan X, near Toko Y"), "Belok kiri ke Jalan X, dekat Toko Y");
  assert.strictEqual(tr("Added by you Tue 10.15. Not live data."), "Ditambahkan oleh Anda Tue 10.15. Bukan data langsung.");
  assert.strictEqual(tr("Made-up flood: 25 cm of water along Jalan Z. Press Remove floods to try your own."), "Banjir rekaan: air 25 cm di sepanjang Jalan Z. Tekan Hapus genangan untuk mencoba sendiri.");
  assert.strictEqual(tr("Too deep for walking: Jalan A, an unnamed path. Wait for the water to drop, or ask for help."), "Terlalu dalam untuk jalan kaki: Jalan A, jalur tanpa nama. Tunggu air surut, atau minta bantuan.");
  assert.strictEqual(tr("Jalan Something New"), "Jalan Something New", "unknown text is left as it is");
}
console.log("V9 TESTS PASSED");
