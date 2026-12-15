// Renders the catalog from SHOPS (shops.js) using the logic in filter.js.

const MAX_VISIBLE_ARTISTS = 8;
const PRICE_SIGNS = { 1: "$", 2: "$$", 3: "$$$" };

const COUNTRY_CODES = {
  Australia: "AU", Austria: "AT", Belgium: "BE", Canada: "CA", China: "CN", "Czech Republic": "CZ", Denmark: "DK", France: "FR",
  Germany: "DE", "Hong Kong": "HK", India: "IN", Ireland: "IE", Israel: "IL", Italy: "IT", Japan: "JP", Lithuania: "LT", Malaysia: "MY",
  Netherlands: "NL", Norway: "NO", Poland: "PL", Singapore: "SG", Slovakia: "SK", "South Korea": "KR", Spain: "ES", Sweden: "SE",
  Switzerland: "CH", Taiwan: "TW", Thailand: "TH", Ukraine: "UA", "United Kingdom": "GB", "United States": "US", Vietnam: "VN",
};

// Builds a flag emoji from a two-letter country code (regional indicator symbols start at 0x1F1E6).
function flag(country) {
  const code = COUNTRY_CODES[country];
  return code ? String.fromCodePoint(...[...code].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65)) : "";
}

const state = { query: "", selected: {}, sort: "name", view: "grid", expanded: new Set() };
for (const group of FILTER_GROUPS) state.selected[group.id] = new Set();

const countryGroup = FILTER_GROUPS.find((g) => g.id === "country");
countryGroup.options = Object.fromEntries(
  [...new Set(SHOPS.map((s) => s.country).filter(Boolean))].sort().map((c) => [c, c])
);

const $ = (id) => document.getElementById(id);

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === null || value === false) continue;
    if (key === "class") node.className = value;
    else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value === true ? "" : value);
  }
  node.append(...children.flat().filter((c) => c !== null && c !== undefined && c !== false));
  return node;
}

function renderFilters() {
  const container = $("filter-groups");
  const openGroups = new Set([...container.querySelectorAll("details[open]")].map((d) => d.dataset.group));
  const firstRender = container.childElementCount === 0;
  container.replaceChildren(
    ...FILTER_GROUPS.map((group, index) => {
      // Facet counts: how many shops would match if this option were added, given the other groups' selections.
      const pool = SHOPS.filter((s) => matchesSearch(s, state.query) && matchesFilters(s, state.selected, group.id));
      const options = Object.entries(group.options).map(([value, label]) => {
        const count = pool.filter((s) => shopValues(s, group.id).includes(value)).length;
        const checked = state.selected[group.id].has(value);
        if (count === 0 && !checked && group.id === "country") return null;
        return el("li", {},
          el("label", { class: count === 0 && !checked ? "zero" : null },
            el("input", { type: "checkbox", checked, onchange: (e) => toggle(group.id, value, e.target.checked) }),
            label,
            el("span", { class: "count" }, String(count))));
      });
      const open = firstRender ? index < 4 : openGroups.has(group.id) || state.selected[group.id].size > 0;
      return el("details", { "data-group": group.id, open },
        el("summary", {}, el("h3", {}, group.title)),
        el("ul", {}, options));
    })
  );
  const active = Object.values(state.selected).reduce((n, set) => n + set.size, 0);
  $("active-count").textContent = active ? "(" + active + ")" : "";
}

function toggle(groupId, value, on) {
  if (on) state.selected[groupId].add(value);
  else state.selected[groupId].delete(value);
  render();
}

function tagsFor(shop) {
  const tags = [];
  const label = (groupId, value) => FILTER_GROUPS.find((g) => g.id === groupId).options[value];
  for (const m of shop.materials) tags.push(el("li", {}, label("materials", m)));
  for (const t of shop.traditions) tags.push(el("li", {}, label("traditions", t)));
  if (shop.vintage) tags.push(el("li", {}, "Vintage"));
  if (shop.sellsTea) tags.push(el("li", {}, "Sells tea"));
  if (shop.status === "blocked") tags.push(el("li", { class: "flag", title: "The site blocked automated checks; details may be incomplete" }, "Unverified"));
  return tags;
}

function makersFor(shop) {
  if (shop.artists.length === 0) return null;
  const hits = matchingArtists(shop, state.query);
  // A search hit among the hidden makers opens the full list.
  const hiddenHit = shop.artists.slice(MAX_VISIBLE_ARTISTS).some((a) => hits.includes(a.name));
  const showAll = state.expanded.has(shop.key) || hiddenHit;
  const visible = showAll ? shop.artists : shop.artists.slice(0, MAX_VISIBLE_ARTISTS);
  const hiddenCount = shop.artists.length - MAX_VISIBLE_ARTISTS;
  return el("div", { class: "makers" },
    el("span", { class: "makers-label" }, shop.artists.length === 1 ? "Maker" : shop.artists.length + " makers"),
    el("ul", {}, visible.map((a) =>
      el("li", { class: hits.includes(a.name) ? "hit" : null },
        // Makers without their own page on the shop are listed as plain text.
        a.url ? el("a", { href: a.url, target: "_blank", rel: "noopener" }, a.name) : el("span", { class: "maker-name" }, a.name),
        a.note ? el("span", { class: "note" }, " — " + a.note) : null))),
    hiddenCount > 0 && !hiddenHit
      ? el("button", { class: "link-button more", onclick: () => {
          if (showAll) state.expanded.delete(shop.key); else state.expanded.add(shop.key);
          renderShops();
        } }, showAll ? "Show fewer" : "+" + hiddenCount + " more")
      : null);
}

const TRUST_LABELS = { good: "Well reviewed", mixed: "Mixed reviews", poor: "Poor reviews", unknown: "Few reviews found" };

function trustFor(shop) {
  if (!shop.trust) return null;
  const ratings = shop.ratings.map((r) =>
    el("li", {},
      el("a", { href: r.url, target: "_blank", rel: "noopener" },
        r.scale === 100 ? r.rating + "% positive" : "★ " + r.rating,
        el("span", { class: "source" }, " " + r.source + (r.count ? " · " + r.count.toLocaleString("en") : "")))));
  return el("div", { class: "trust trust-" + shop.trust },
    el("span", { class: "trust-label" }, TRUST_LABELS[shop.trust]),
    ratings.length ? el("ul", {}, ratings) : null,
    shop.reputation
      ? el("p", {}, shop.reputation, shop.reputationUrl ? [" ", el("a", { href: shop.reputationUrl, target: "_blank", rel: "noopener" }, "source")] : null)
      : null);
}

function shopCard(shop) {
  const image = shop.image
    ? el("a", { class: "shop-image", href: shop.url, target: "_blank", rel: "noopener", tabindex: "-1" },
        el("img", { src: shop.image, alt: "", loading: "lazy" }))
    : el("a", { class: "shop-image missing", href: shop.url, target: "_blank", rel: "noopener", tabindex: "-1" }, shop.name);
  return el("li", { class: "shop" },
    image,
    el("p", { class: "country" }, [flag(shop.country), shop.country].filter(Boolean).join("  ")),
    el("h2", {},
      el("a", { href: shop.url, target: "_blank", rel: "noopener" }, shop.name),
      shop.price ? el("span", { class: "price", title: "Typical teapot price" }, PRICE_SIGNS[shop.price]) : null),
    el("p", { class: "description" }, shop.description),
    el("ul", { class: "tags" }, tagsFor(shop)),
    trustFor(shop),
    makersFor(shop));
}

function renderShops() {
  const results = applyAll(SHOPS, state);
  $("shops").replaceChildren(...results.map(shopCard));
  $("shops").className = "shops " + state.view;
  $("result-count").textContent = results.length === SHOPS.length ? SHOPS.length + " shops" : results.length + " of " + SHOPS.length + " shops";
  $("empty-state").hidden = results.length > 0;
  $("random").disabled = results.length === 0;
}

function render() {
  renderFilters();
  renderShops();
}

function clearAll() {
  for (const set of Object.values(state.selected)) set.clear();
  state.query = "";
  $("search").value = "";
  render();
}

// Opens a random shop from the current (filtered) results in a new tab.
function pickRandom() {
  const results = applyAll(SHOPS, state);
  if (results.length === 0) return;
  const shop = results[Math.floor(Math.random() * results.length)];
  window.open(shop.url, "_blank", "noopener");
}

function setView(view) {
  state.view = view;
  $("view-grid").setAttribute("aria-pressed", view === "grid");
  $("view-list").setAttribute("aria-pressed", view === "list");
  renderShops();
}

$("search").addEventListener("input", (e) => { state.query = e.target.value; render(); });
$("sort").addEventListener("change", (e) => { state.sort = e.target.value; renderShops(); });
$("view-grid").addEventListener("click", () => setView("grid"));
$("view-list").addEventListener("click", () => setView("list"));
$("clear").addEventListener("click", clearAll);
$("random").addEventListener("click", pickRandom);
$("clear-2").addEventListener("click", clearAll);
$("filters-toggle").addEventListener("click", (e) => {
  const open = $("filters").classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded", open);
});
function closeFilters() {
  $("filters").classList.remove("open");
  $("filters-toggle").setAttribute("aria-expanded", "false");
}
$("filters-close").addEventListener("click", closeFilters);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeFilters();
});

$("updated").textContent = "updated " + CATALOG_UPDATED;
render();
