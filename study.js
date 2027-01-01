const C = require("./core.js"), J = require("./roads.json"), G = C.makeGraph({nodes: J.nodes, edges: J.edges});
const T = {wheelchair: {cm: 5, noSteps: true}, walkingCautious: {cm: 10}, walking: {cm: 30}};
const sc = C.makeScenarios(G, {n: 500, floodsPer: 8, seed: 1, trip: null});
console.log(JSON.stringify(C.summarise(sc.map(s => C.runScenario(G, s, T)), T), null, 1));
