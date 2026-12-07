// Pure filtering/sorting logic, shared by the page (app.js) and the test (test/filter.test.js).

// Each filter group: which shop field it reads, and its option labels in display order.
const FILTER_GROUPS = [
  { id: "price", title: "Price", options: { 1: "$ · under $80", 2: "$$ · $80–250", 3: "$$$ · over $250" } },
  { id: "materials", title: "Material", options: {
    yixing: "Yixing / zisha", nixing: "Nixing", jianshui: "Jianshui", porcelain: "Porcelain",
    celadon: "Celadon", stoneware: "Stoneware", "wood-fired": "Wood-fired", glass: "Glass", metal: "Metal", wood: "Wood" } },
  { id: "items", title: "Pieces", options: {
    teapot: "Teapots", gaiwan: "Gaiwans", cup: "Cups", pitcher: "Pitchers / chahai", chawan: "Chawan",
    tray: "Trays", jar: "Jars", kettle: "Kettles", accessories: "Accessories" } },
  { id: "traditions", title: "Tradition", options: { gongfu: "Gongfu", japanese: "Japanese", korean: "Korean", western: "Western" } },
  { id: "sellerType", title: "Seller", options: { artist: "Artist studio", gallery: "Gallery / multi-artist", teashop: "Tea shop", marketplace: "Marketplace store" } },
  { id: "trust", title: "Reputation", options: { good: "Well reviewed", mixed: "Mixed reviews", poor: "Poor reviews", unknown: "Too few reviews" } },
  { id: "handmade", title: "Making", options: { handmade: "Handmade", mixed: "Mixed", mass: "Mass-produced" } },
  { id: "country", title: "Country", options: null }, // options come from the data
  { id: "flags", title: "Also", options: { sellsTea: "Also sells tea", vintage: "Vintage / antique", empty: "Currently empty", unverified: "Unverified" } },
];

// The values a shop has for a filter group, as strings.
function shopValues(shop, groupId) {
  if (groupId === "flags") {
    const flags = [];
    if (shop.sellsTea) flags.push("sellsTea");
    if (shop.vintage) flags.push("vintage");
    if (shop.empty) flags.push("empty");
    if (shop.status === "blocked") flags.push("unverified");
    return flags;
  }
  const value = shop[groupId];
  if (value === null || value === undefined || value === "") return [];
  return (Array.isArray(value) ? value : [value]).map(String);
}

// Lowercase and strip accents, so "jiri" finds "Jiří".
function normalize(text) {
  return String(text).toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

// Names of artists matching the search query (empty query: none).
function matchingArtists(shop, query) {
  const q = normalize(query.trim());
  if (!q) return [];
  return shop.artists.filter((a) => normalize(a.name + " " + a.note).includes(q)).map((a) => a.name);
}

function matchesSearch(shop, query) {
  const q = normalize(query.trim());
  if (!q) return true;
  const text = [shop.name, shop.description, shop.country, ...shop.artists.map((a) => a.name + " " + a.note)].join(" ");
  return normalize(text).includes(q);
}

// selected: { groupId: Set of values }. Within a group any value matches (OR); across groups all must match (AND).
// skipGroup lets facet counts ignore their own group.
function matchesFilters(shop, selected, skipGroup) {
  return Object.entries(selected).every(([groupId, values]) => {
    if (groupId === skipGroup || values.size === 0) return true;
    return shopValues(shop, groupId).some((v) => values.has(v));
  });
}

const TRUST_ORDER = ["good", "mixed", "unknown", "poor"];

const SORTS = {
  name: (a, b) => a.name.localeCompare(b.name),
  country: (a, b) => (a.country || "~").localeCompare(b.country || "~") || a.name.localeCompare(b.name),
  price: (a, b) => (a.price ?? 9) - (b.price ?? 9) || a.name.localeCompare(b.name),
  trust: (a, b) => TRUST_ORDER.indexOf(a.trust) - TRUST_ORDER.indexOf(b.trust) || a.name.localeCompare(b.name),
  artists: (a, b) => b.artists.length - a.artists.length || a.name.localeCompare(b.name),
};

function applyAll(shops, { query, selected, sort }) {
  return shops
    .filter((s) => matchesSearch(s, query) && matchesFilters(s, selected))
    .sort(SORTS[sort]);
}

if (typeof module !== "undefined") {
  module.exports = { FILTER_GROUPS, shopValues, matchingArtists, matchesSearch, matchesFilters, applyAll };
}
