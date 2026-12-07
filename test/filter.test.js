// Run: node test/filter.test.js
const assert = require("node:assert");
const { matchingArtists, matchesSearch, matchesFilters, applyAll } = require("../filter.js");

const shop = (over) => ({
  name: "X", description: "", country: "Japan", status: "ok", price: 2,
  materials: ["stoneware"], items: ["teapot"], artists: [], ...over,
});
const a = shop({ name: "Bravo", price: 3, materials: ["porcelain"], artists: [{ name: "Jiří Lang", note: "shibo" }] });
const b = shop({ name: "Alpha", price: 1, status: "blocked" });

// search reaches artists, ignoring accents
assert.ok(matchesSearch(a, "jiri"));
assert.deepStrictEqual(matchingArtists(a, "LANG"), ["Jiří Lang"]);
assert.ok(!matchesSearch(b, "jiri"));

// OR within a group, AND across groups
assert.ok(matchesFilters(a, { materials: new Set(["porcelain", "yixing"]) }));
assert.ok(!matchesFilters(a, { materials: new Set(["porcelain"]), items: new Set(["kettle"]) }));
assert.ok(matchesFilters(a, { materials: new Set(["porcelain"]), items: new Set(["kettle"]) }, "items"));
// numeric price matches string option keys; flags
assert.ok(matchesFilters(b, { price: new Set(["1"]), flags: new Set(["unverified"]) }));

// sorting
const names = (list) => list.map((s) => s.name);
assert.deepStrictEqual(names(applyAll([a, b], { query: "", selected: {}, sort: "name" })), ["Alpha", "Bravo"]);
assert.deepStrictEqual(names(applyAll([b, a], { query: "", selected: {}, sort: "artists" })), ["Bravo", "Alpha"]);

// reputation: filter and sort (good before unknown)
const good = shop({ name: "Zulu", trust: "good" });
const unknown = shop({ name: "Yankee", trust: "unknown" });
assert.ok(matchesFilters(good, { trust: new Set(["good"]) }) && !matchesFilters(unknown, { trust: new Set(["good"]) }));
assert.deepStrictEqual(names(applyAll([unknown, good], { query: "", selected: {}, sort: "trust" })), ["Zulu", "Yankee"]);

console.log("filter tests passed");
