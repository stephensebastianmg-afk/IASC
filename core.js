// Routing logic with no page code, so it can be tested on its own.
const R_EARTH = 6371000;
function dist(a, b) {                       // metres between two [lat, lon] points
  const rad = Math.PI / 180, dLat = (b[0] - a[0]) * rad, dLon = (b[1] - a[1]) * rad;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R_EARTH * Math.asin(Math.sqrt(x));
}
// Turn an OpenStreetMap (Overpass "out geom") answer into nodes + edges.
function fromOverpass(j) {
  const nodes = {}, edges = [], places = placesIn(j);
  for (const w of j.elements || []) {
    if (w.type !== "way" || !w.geometry || !w.nodes) continue;
    const t = w.tags || {};
    if (t.access === "private" || t.access === "no" || t.foot === "no") continue;
    for (let k = 0; k < w.nodes.length - 1; k++) {
      const a = w.geometry[k], b = w.geometry[k + 1];
      if (!a || !b) continue;
      const pa = [a.lat, a.lon], pb = [b.lat, b.lon];
      nodes[w.nodes[k]] = pa; nodes[w.nodes[k + 1]] = pb;
      edges.push({u: w.nodes[k], v: w.nodes[k + 1], len: dist(pa, pb), name: t.name || "", hw: t.highway || "", noWheel: badForWheels(t), line: [pa, pb]});
    }
  }
  return {nodes, edges, places};
}
const badForWheels = t => t.wheelchair === "no" || /^(very_bad|horrible|very_horrible|impassable)$/.test(t.smoothness || "") || /^(sand|mud)$/.test(t.surface || "");
function placesIn(j) {
  return (j.elements || []).filter(e => e.type === "node" && e.tags && e.tags.name && (e.tags.amenity || e.tags.shop) && Number.isFinite(e.lat))
    .map(e => ({name: e.tags.name, at: [e.lat, e.lon]}));
}
// Add step and surface tags from OpenStreetMap to roads that were saved without them (the Jakarta demo).
// The saved roads are simplified, so they are matched by position: a piece that runs along such a way gets its tags.
function addDetails(raw, j) {
  const bad = [];
  for (const w of j.elements || []) {
    if (w.type !== "way" || !w.geometry) continue;
    const t = w.tags || {}, steps = t.highway === "steps", no = badForWheels(t);
    if (!steps && !no) continue;
    for (let k = 1; k < w.geometry.length; k++) {
      const a = w.geometry[k - 1], b = w.geometry[k];
      if (a && b) bad.push({a: [a.lat, a.lon], b: [b.lat, b.lon], steps, no});
    }
  }
  const on = (p, s) => Math.abs(p[0] - s.a[0]) < 0.003 && segDist(p, s.a, s.b) < 1;
  let matched = 0;
  const edges = raw.edges.map(e => {
    let steps = false, no = false;
    for (const s of bad) for (let k = 1; k < e.line.length; k++) {
      const p = e.line[k - 1], q = e.line[k];
      if (on(p, s) && on(q, s) && on([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], s)) { steps = steps || s.steps; no = no || s.no; break; }
    }
    if (!steps && !no) return e;
    matched++;
    return {...e, hw: steps ? "steps" : e.hw, noWheel: e.noWheel || no};
  });
  return {raw: {nodes: raw.nodes, edges, places: placesIn(j)}, matched};
}
// Cut roads into pieces of at most PIECE metres, so a small flood marks only the bit it covers.
const PIECE = 15;
function densify(raw) {
  const nodes = {}, edges = [];
  let next = -1;
  for (const e of raw.edges) {
    const line = e.line, lens = line.slice(1).map((p, i) => dist(line[i], p)), total = lens.reduce((a, b) => a + b, 0);
    const scale = total > 0 ? e.len / total : 1;
    let prev = Number(e.u), prevPt = line[0];
    nodes[prev] = raw.nodes[e.u];
    lens.forEach((len, i) => {
      const n = Math.max(1, Math.ceil(len / PIECE));
      for (let k = 1; k <= n; k++) {
        const end = i === lens.length - 1 && k === n;
        const a = line[i], b = line[i + 1], pt = [a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n];
        const id = end ? Number(e.v) : next--;
        nodes[id] = end ? raw.nodes[e.v] : pt;
        edges.push({u: prev, v: id, len: len / n * scale, name: e.name, hw: e.hw, noWheel: e.noWheel, line: [prevPt, pt]});
        prev = id; prevPt = pt;
      }
    });
  }
  return {nodes, edges};
}
// Build the graph and keep only the largest connected piece, so A and B can't land on an island.
function makeGraph(input) {
  const raw = densify(input);
  const adj0 = new Map();
  raw.edges.forEach((e, i) => { for (const [a, b] of [[e.u, e.v], [e.v, e.u]]) { if (!adj0.has(a)) adj0.set(a, []); adj0.get(a).push(b); } });
  const comp = new Map(); let best = [], c = 0;
  for (const s of adj0.keys()) {
    if (comp.has(s)) continue;
    const members = [s]; comp.set(s, c);
    for (let k = 0; k < members.length; k++) for (const n of adj0.get(members[k])) if (!comp.has(n)) { comp.set(n, c); members.push(n); }
    if (members.length > best.length) best = members;
    c++;
  }
  const keep = new Set(best), edges = raw.edges.filter(e => keep.has(e.u) && keep.has(e.v)), nodes = {};
  best.forEach(n => nodes[n] = raw.nodes[n]);
  edges.forEach(e => { e.u = Number(e.u); e.v = Number(e.v); e.mid = [(e.line[0][0] + e.line[e.line.length - 1][0]) / 2, (e.line[0][1] + e.line[e.line.length - 1][1]) / 2]; });
  const adj = new Map();
  edges.forEach((e, i) => { for (const [a, b] of [[e.u, e.v], [e.v, e.u]]) { if (!adj.has(a)) adj.set(a, []); adj.get(a).push({to: b, i}); } });
  return {nodes, edges, adj, places: input.places || []};
}
// The closest point on any road, so a barrier sits on the street and not beside it.
function snap(G, ll) {
  const kx = Math.cos(ll[0] * Math.PI / 180);
  let best = null, bd = Infinity;
  for (const e of G.edges) {
    const [a, b] = [e.line[0], e.line[e.line.length - 1]];
    const ax = (a[1] - ll[1]) * kx, ay = a[0] - ll[0], dx = (b[1] - a[1]) * kx, dy = b[0] - a[0], L = dx * dx + dy * dy;
    const t = L ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / L)) : 0, d = (ax + t * dx) ** 2 + (ay + t * dy) ** 2;
    if (d < bd) { bd = d; best = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; }
  }
  return best;
}
// Barriers stay whatever the water does. `all: false` means it only stops wheelchairs.
// Returned as very deep "floods" so every route calculation treats them as closed.
const BARRIER_R = 4;
function blocks(barriers, t) { return (barriers || []).filter(b => b.all || t.noSteps).map(b => ({lat: b.lat, lon: b.lon, r: BARRIER_R, cm: 10000, barrier: true})); }

// ---- Live flooded areas (PetaBencana) ----
// Their states are whole neighbourhoods: 1 unknown, 2 about 10 to 70 cm, 3 about 71 to 150 cm, 4 over 150 cm.
// We take the top of each range, to be careful. State 1 has no depth, so it is shown but does not close roads.
const AREA_CM = {1: 0, 2: 70, 3: 150, 4: 200};
function parseAreas(j) {
  const body = (j && j.result) || j || {}, out = [];
  const add = (props, polys) => {
    const state = Number(props && props.state);
    if (!(state >= 1 && state <= 4)) return;
    const rings = polys.map(poly => poly[0]).filter(r => r && r.length >= 3).map(r => r.map(p => [p[1], p[0]]));
    if (rings.length) out.push({state, cm: AREA_CM[state], name: [props.area_name, props.parent_name].filter(Boolean).join(", "), updated: props.last_updated || "", poly: rings});
  };
  if (body.type === "FeatureCollection") {
    for (const f of body.features || []) {
      const g = f.geometry;
      if (g && g.type === "Polygon") add(f.properties, [g.coordinates]);
      if (g && g.type === "MultiPolygon") add(f.properties, g.coordinates);
    }
  } else if (body.type === "Topology") {                       // TopoJSON: shared borders stored once, as arcs
    const tf = body.transform, arcs = (body.arcs || []).map(arc => {
      let x = 0, y = 0;
      return arc.map(p => tf ? [(x += p[0]) * tf.scale[0] + tf.translate[0], (y += p[1]) * tf.scale[1] + tf.translate[1]] : p);
    });
    const ring = ids => ids.flatMap((id, k) => { const a = id < 0 ? arcs[~id].slice().reverse() : arcs[id]; return k ? a.slice(1) : a; });
    for (const obj of Object.values(body.objects || {})) for (const g of obj.geometries || []) {
      if (g.type === "Polygon") add(g.properties, [g.arcs.map(ring)]);
      if (g.type === "MultiPolygon") add(g.properties, g.arcs.map(poly => poly.map(ring)));
    }
  } else throw new Error("unexpected answer");
  return out;
}
function inside(p, ring) {
  let yes = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const a = ring[i], b = ring[j];
    if ((a[0] > p[0]) !== (b[0] > p[0]) && p[1] < (b[1] - a[1]) * (p[0] - a[0]) / (b[0] - a[0]) + a[1]) yes = !yes;
  }
  return yes;
}
function nearestNode(G, ll) {
  let best = null, bd = Infinity;
  for (const k in G.nodes) { const d = (G.nodes[k][0] - ll[0]) ** 2 + (G.nodes[k][1] - ll[1]) ** 2; if (d < bd) { bd = d; best = Number(k); } }
  return best;
}
// Distance in metres from point p to the straight piece a-b.
function segDist(p, a, b) {
  const kx = 111320 * Math.cos(p[0] * Math.PI / 180), ky = 110540;
  const ax = (a[1] - p[1]) * kx, ay = (a[0] - p[0]) * ky, bx = (b[1] - p[1]) * kx, by = (b[0] - p[0]) * ky;
  const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy;
  const t = L ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / L)) : 0;
  return Math.hypot(ax + t * dx, ay + t * dy);
}
function roadDistance(G, ll) { let best = Infinity; for (const e of G.edges) { const d = segDist(ll, e.line[0], e.line[1]); if (d < best) best = d; } return best; }
// A flood is either a whole named street ({street, cm}) or one spot ({lat, lon, r, cm}).
function hit(f, e) {
  if (f.street) return e.name === f.street;
  if (f.section !== undefined) return e.section === f.section;
  if (f.poly) return f.poly.some(ring => inside(e.mid || e.line[0], ring));
  if (Math.abs(e.line[0][0] - f.lat) > (f.r + PIECE + 5) / 110540) return false;     // far away: skip the maths
  return segDist([f.lat, f.lon], e.line[0], e.line[1]) <= f.r;
}
// Moving water pushes harder than still water. Our own assumption: a traveller's depth limit is halved in flowing
// water and quartered in fast water. They also stop at a set depth x speed (t.dv), or in any water at 2 m/s or faster.
function effectiveCm(f, t) {
  if (!t || !f.v || !(f.cm > 0)) return f.cm;
  const limit = t.cm * (f.v >= 1.5 ? 0.25 : 0.5);
  return f.cm >= limit || (f.cm / 100) * f.v >= t.dv || f.v >= 2 ? Math.max(f.cm, t.cm) : f.cm;
}
// Water on each road piece. With a traveller t, dangerous flow counts as "too deep" for them.
function depthMap(G, floods, t) {
  const d = {};
  floods.forEach(f => { const cm = effectiveCm(f, t); G.edges.forEach((e, i) => { if (cm > (d[i] || 0) && hit(f, e)) d[i] = cm; }); });
  return d;
}
// Dijkstra: a road is blocked once its water depth reaches the traveller's limit.
// Deeper water also costs more, so nobody wades just to save a few metres. `len` in the answer is the true length.
// `depth` is {road: cm}, or a function (road, metres travelled by the end of it) for water that changes with time.
const WADE_PENALTY = 2;
function route(G, start, goal, depth, limit, noSteps, penalty = WADE_PENALTY) {
  const water = typeof depth === "function" ? depth : i => depth[i] || 0, metres = new Map([[start, 0]]);
  const E = G.edges, dist2 = new Map([[start, 0]]), prev = new Map(), h = [[0, start]];
  const push = x => { h.push(x); let i = h.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (h[p][0] <= h[i][0]) break; [h[p], h[i]] = [h[i], h[p]]; i = p; } };
  const pop = () => { const top = h[0], last = h.pop(); if (h.length) { h[0] = last; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= h.length) break; if (c + 1 < h.length && h[c + 1][0] < h[c][0]) c++; if (h[i][0] <= h[c][0]) break; [h[i], h[c]] = [h[c], h[i]]; i = c; } } return top; };
  while (h.length) {
    const [d, n] = pop();
    if (d > dist2.get(n)) continue;
    if (n === goal) break;
    for (const {to, i} of G.adj.get(n) || []) {
      if (noSteps && (E[i].hw === "steps" || E[i].noWheel)) continue;
      const m = metres.get(n) + E[i].len, cm = water(i, m);
      if (cm >= limit) continue;
      const nd = d + E[i].len * (1 + penalty * cm / limit);
      if (nd < (dist2.get(to) ?? Infinity)) { dist2.set(to, nd); metres.set(to, m); prev.set(to, [n, i]); push([nd, to]); }
    }
  }
  if (!dist2.has(goal)) return null;
  const used = [], path = [goal];
  for (let n = goal; n !== start;) { const [p, i] = prev.get(n); used.push(i); path.push(p); n = p; }
  return {len: metres.get(goal), edges: used.reverse(), nodes: path.reverse()};
}
// Compass bearing in degrees from point a to point b.
function bearing(a, b) { return (Math.atan2((b[1] - a[1]) * Math.cos(a[0] * Math.PI / 180), b[0] - a[0]) * 180 / Math.PI + 360) % 360; }
const COMPASS = ["north", "north-east", "east", "south-east", "south", "south-west", "west", "north-west"];
// Turn a route into plain directions: "Head east on X", "Turn left onto Y".
function directions(G, r, places = G.places || []) {
  const legs = [];
  r.edges.forEach((i, k) => {
    const n = G.edges[i].name || "an unnamed path", last = legs[legs.length - 1];
    if (last && last.n === n) { last.m += G.edges[i].len; last.to = k + 1; }
    else legs.push({n, m: G.edges[i].len, from: k, to: k + 1});
  });
  // a short unnamed piece in the middle of one street (a crossing, a kink in the map) is not a turn worth saying
  for (let k = legs.length - 2; k > 0; k--) {
    const a = legs[k - 1], b = legs[k], c = legs[k + 1];
    if (b.n === "an unnamed path" && b.m < 25 && a.n === c.n) { a.m += b.m + c.m; a.to = c.to; legs.splice(k, 2); }
  }
  const P = r.nodes.map(n => G.nodes[n]);
  // direction over about the first / last 20 m of a leg, so tiny kinks don't matter
  const head = leg => { let k = leg.from + 1; while (k < leg.to && dist(P[leg.from], P[k]) < 20) k++; return bearing(P[leg.from], P[k]); };
  const tail = leg => { let k = leg.to - 1; while (k > leg.from && dist(P[k], P[leg.to]) < 20) k--; return bearing(P[k], P[leg.to]); };
  // a named shop or building within 30 m of a turn helps people find it
  const landmark = p => { let best = null, bd = 30; for (const s of places) { const d = dist(p, s.at); if (d < bd) { bd = d; best = s.name; } } return best ? `, near ${best}` : ""; };
  return legs.map((leg, k) => {
    if (!k) return {text: `Head ${COMPASS[Math.round(head(leg) / 45) % 8]} on ${leg.n}`, m: leg.m};
    const turn = ((head(leg) - tail(legs[k - 1]) + 540) % 360) - 180;
    const how = Math.abs(turn) < 30 ? "Continue onto" : Math.abs(turn) > 150 ? "Turn back onto" : turn < 0 ? "Turn left onto" : "Turn right onto";
    return {text: `${how} ${leg.n}${landmark(P[leg.from])}`, m: leg.m};
  });
}

// ---- Stress test: many made-up floods, same trips, compare against a route that ignores water ----
function seeded(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function quantile(sorted, q) { if (!sorted.length) return null; const i = (sorted.length - 1) * q, lo = Math.floor(i); return sorted[lo] + (sorted[Math.min(lo + 1, sorted.length - 1)] - sorted[lo]) * (i - lo); }
// opts: {n, floodsPer, seed, trip: [A, B] or null for random trips, travellers: {key: {cm, noSteps}}}
function makeScenarios(G, opts) {
  const rnd = seeded(opts.seed), total = G.edges.reduce((a, e) => a + e.len, 0), cum = [];
  G.edges.reduce((a, e, i) => (cum[i] = a + e.len), 0);
  const pointOnRoad = () => { const t = rnd() * total; let lo = 0, hi = cum.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (cum[m] < t) lo = m + 1; else hi = m; } const [a, b] = G.edges[lo].line, f = rnd(); return [a[0] + f * (b[0] - a[0]), a[1] + f * (b[1] - a[1])]; };
  const ids = Object.keys(G.nodes).map(Number), out = [];
  for (let k = 0; k < opts.n; k++) {
    let S, T;
    if (opts.trip) { S = nearestNode(G, opts.trip[0]); T = nearestNode(G, opts.trip[1]); }
    else { let tries = 0; do { S = ids[Math.floor(rnd() * ids.length)]; T = ids[Math.floor(rnd() * ids.length)]; } while (tries++ < 50 && dist(G.nodes[S], G.nodes[T]) < 300); }
    const floods = [];
    for (let j = 0; j < opts.floodsPer; j++) { const [lat, lon] = pointOnRoad(); floods.push({lat, lon, r: 20 + Math.floor(rnd() * 41), cm: 1 + Math.floor(rnd() * 60)}); }
    out.push({S, T, floods});
  }
  return out;
}
function runScenario(G, sc, travellers) {
  const res = {}, still = depthMap(G, sc.floods);
  for (const key in travellers) {
    const {cm, noSteps} = travellers[key], depth = still;
    const dry = route(G, sc.S, sc.T, {}, 1, noSteps);
    if (!dry) continue;                                            // no way there even when dry
    const wetTrip = dry.edges.some(i => (depth[i] || 0) >= cm);    // would the usual route be too deep?
    const safe = wetTrip ? route(G, sc.S, sc.T, depth, cm, noSteps) : dry;
    res[key] = {dry: dry.len, usualBlocked: wetTrip, found: !!safe, extra: safe ? safe.len - dry.len : null};
  }
  return res;
}
function summarise(results, travellers) {
  const out = {};
  for (const key in travellers) {
    const rows = results.map(r => r[key]).filter(Boolean);
    const blocked = rows.filter(r => r.usualBlocked), saved = blocked.filter(r => r.found), extra = saved.map(r => r.extra).sort((a, b) => a - b);
    out[key] = {trips: rows.length, usualBlocked: blocked.length, rerouted: saved.length, noRoute: blocked.length - saved.length, medianExtra: quantile(extra, .5), p90Extra: quantile(extra, .9)};
  }
  return out;
}
// ---- Rising water ----
// Latest minute you can set off and still arrive, if every marked flood keeps rising at `rate` cm per hour.
// Each road is checked at the minute you would reach it. Dry reports (0 cm) stay dry.
function waterAt(G, floods, t, speed, rate, leave) {
  const hits = new Map();
  const on = i => { if (!hits.has(i)) hits.set(i, floods.filter(f => f.cm > 0 && hit(f, G.edges[i]))); return hits.get(i); };
  return (i, metres) => on(i).reduce((worst, f) => Math.max(worst, effectiveCm({...f, cm: f.cm + rate * (leave + metres / speed / 60) / 60}, t)), 0);
}
function latest(ok, maxMin) {
  if (!ok(0)) return {state: "closed"};
  if (ok(maxMin)) return {state: "open", minutes: maxMin};
  let lo = 0, hi = maxMin;
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (ok(mid)) lo = mid; else hi = mid; }
  return {state: "closing", minutes: lo};
}
function leaveBy(G, S, T, floods, t, speed, rate, maxMin = 360) {
  return latest(leave => !!route(G, S, T, waterAt(G, floods, t, speed, rate, leave), t.cm, t.noSteps, 0), maxMin);
}
// The same question for one particular route (the line on the screen).
function routeLeaveBy(G, edges, floods, t, speed, rate, maxMin = 360) {
  return latest(leave => { const water = waterAt(G, floods, t, speed, rate, leave); let m = 0; return edges.every(i => water(i, m += G.edges[i].len) < t.cm); }, maxMin);
}

// ---- Who gets cut off ----
// Every junction that can still reach at least one safe place.
function reach(G, sources, depth, limit, noSteps) {
  const seen = new Set(sources), queue = [...seen];
  for (let k = 0; k < queue.length; k++) {
    for (const {to, i} of G.adj.get(queue[k]) || []) {
      if (seen.has(to) || (depth[i] || 0) >= limit || (noSteps && (G.edges[i].hw === "steps" || G.edges[i].noWheel))) continue;
      seen.add(to); queue.push(to);
    }
  }
  return seen;
}
const streetMetres = (G, test) => G.edges.reduce((a, e, i) => a + (test(e, i) ? e.len : 0), 0);
// Metres of street that could reach a safe place when dry, but cannot now. `bars` come from blocks().
function cutOff(G, sources, floods, t, bars = []) {
  const gone = depthMap(G, bars), dry = reach(G, sources, gone, 10000, t.noSteps), depth = depthMap(G, floods.concat(bars), t), wet = reach(G, sources, depth, t.cm, t.noSteps);
  const lost = new Set(), flooded = new Set();
  G.edges.forEach((e, i) => {
    if (gone[i] || !dry.has(e.u) || (t.noSteps && (e.hw === "steps" || e.noWheel))) return;
    if ((depth[i] || 0) >= t.cm) flooded.add(i); else if (!wet.has(e.u) && !wet.has(e.v)) lost.add(i);
  });
  const total = streetMetres(G, e => dry.has(e.u));
  return {total, flooded, lost, floodedM: streetMetres(G, (e, i) => flooded.has(i)), lostM: streetMetres(G, (e, i) => lost.has(i))};
}
// Many paths have no name. Split them into stretches between junctions, so each can be tested on its own.
function sections(G) {
  if (G.sections) return G.sections;
  const list = [];
  G.edges.forEach((start, s) => {
    if (start.name || start.section !== undefined) return;
    const id = list.length, ids = [s]; start.section = id;
    for (const from of [start.u, start.v]) {
      let node = from, prev = s;
      for (;;) {
        const around = G.adj.get(node);
        if (around.length !== 2) break;
        const next = around.find(x => x.i !== prev);
        if (!next || G.edges[next.i].name || G.edges[next.i].section !== undefined) break;
        G.edges[next.i].section = id; ids.push(next.i); prev = next.i; node = next.to;
      }
    }
    list.push({id, ids, m: ids.reduce((a, i) => a + G.edges[i].len, 0)});
  });
  // name each stretch after the closest named street you can walk to from it
  for (const sec of list) {
    const seen = new Set(sec.ids.flatMap(i => [G.edges[i].u, G.edges[i].v])), queue = [...seen];
    sec.near = "";
    for (let k = 0; k < queue.length && !sec.near && k < 400; k++) for (const {to, i} of G.adj.get(queue[k])) {
      if (G.edges[i].name) { sec.near = G.edges[i].name; break; }
      if (!seen.has(to)) { seen.add(to); queue.push(to); }
    }
  }
  return G.sections = list;
}
// Which single street or path, if it also flooded, would strand the most OTHER street? Those are the ones to protect first.
// One search per candidate over plain arrays, so it stays quick on a phone-sized browser.
function criticalStreets(G, sources, floods, t, cm, top = 8, bars = []) {
  if (cm < t.cm) return [];                                  // water this shallow closes nothing for this traveller
  const E = G.edges, depth = depthMap(G, floods.concat(bars), t);
  const id = new Map([...G.adj.keys()].map((n, k) => [n, k])), U = E.map(e => id.get(e.u)), V = E.map(e => id.get(e.v));
  const around = [...G.adj.values()].map(list => list.map(x => ({to: id.get(x.to), i: x.i})));
  const closed = Uint8Array.from(E, (e, i) => (depth[i] || 0) >= t.cm || (t.noSteps && (e.hw === "steps" || e.noWheel)) ? 1 : 0);
  const starts = [...new Set(sources)].map(n => id.get(n)), seen = new Int32Array(id.size), queue = new Int32Array(id.size);
  let round = 0;
  const search = shut => {
    round++; let n = 0;
    for (const s of starts) { seen[s] = round; queue[n++] = s; }
    for (let k = 0; k < n; k++) for (const {to, i} of around[queue[k]]) if (seen[to] !== round && !closed[i] && !shut[i]) { seen[to] = round; queue[n++] = to; }
  };
  const shut = new Uint8Array(E.length);
  search(shut);
  const before = E.map((e, i) => !closed[i] && seen[U[i]] === round);        // open streets that can get out now
  // a stretch of path between two junctions can only strand others if it is the sole link, i.e. a bridge
  const bridge = bridges(around, closed, E.length);
  const byName = new Map();
  E.forEach((e, i) => { if (e.name) { if (!byName.has(e.name)) byName.set(e.name, []); byName.get(e.name).push(i); } });
  const tries = [...byName].map(([name, ids]) => ({name, ids}))
    .concat(sections(G).filter(s => s.m >= 10 && s.ids.some(i => bridge[i])).map(s => ({name: s.near ? `Unnamed path near ${s.near}` : "Unnamed path", section: s.id, ids: s.ids})));
  return tries.map(x => {
    x.ids.forEach(i => shut[i] = 1); search(shut);
    let m = 0;
    for (let i = 0; i < E.length; i++) if (before[i] && !shut[i] && seen[U[i]] !== round && seen[V[i]] !== round) m += E[i].len;
    x.ids.forEach(i => shut[i] = 0);
    return {name: x.name, section: x.section, strandedM: m};
  }).filter(r => r.strandedM >= 20).sort((a, b) => b.strandedM - a.strandedM).slice(0, top);
}
// Edges whose loss alone would split the open network (Tarjan's method, without recursion).
function bridges(around, closed, edgeCount) {
  const out = new Uint8Array(edgeCount), order = new Int32Array(around.length), low = new Int32Array(around.length);
  let clock = 0;
  for (let root = 0; root < around.length; root++) {
    if (order[root]) continue;
    order[root] = low[root] = ++clock;
    const stack = [{n: root, via: -1, k: 0}];
    while (stack.length) {
      const top = stack[stack.length - 1];
      if (top.k < around[top.n].length) {
        const {to, i} = around[top.n][top.k++];
        if (i === top.via || closed[i]) continue;
        if (order[to]) low[top.n] = Math.min(low[top.n], order[to]);
        else { order[to] = low[to] = ++clock; stack.push({n: to, via: i, k: 0}); }
      } else {
        stack.pop();
        const up = stack[stack.length - 1];
        if (up) { low[up.n] = Math.min(low[up.n], low[top.n]); if (low[top.n] > order[up.n]) out[top.via] = 1; }
      }
    }
  }
  return out;
}

if (typeof module !== "undefined") module.exports = {addDetails, snap, blocks, parseAreas, inside, sections, effectiveCm, routeLeaveBy, leaveBy, reach, cutOff, criticalStreets, dist, segDist, roadDistance, fromOverpass, makeGraph, nearestNode, hit, depthMap, route, directions, makeScenarios, runScenario, summarise};
