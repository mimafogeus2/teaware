// Lists bookmarks in Chrome's "teaware" folder that the catalog doesn't cover yet,
// and catalog shops whose bookmarks are all gone.
// Run: node scripts/new-bookmarks.js [path to Chrome Bookmarks file]
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const vm = require("node:vm");

const bookmarksFile = process.argv[2] ||
  path.join(os.homedir(), "Library/Application Support/Google/Chrome/Default/Bookmarks");

function findFolder(node, name) {
  if (node.type === "folder" && node.name.toLowerCase() === name) return node;
  for (const child of node.children || []) {
    const found = findFolder(child, name);
    if (found) return found;
  }
  return null;
}

function urlsIn(node) {
  if (node.type === "url") return [{ title: node.name, url: node.url }];
  return (node.children || []).flatMap(urlsIn);
}

const roots = JSON.parse(fs.readFileSync(bookmarksFile, "utf8")).roots;
const folder = Object.values(roots).filter((r) => typeof r === "object").map((r) => findFolder(r, "teaware")).find(Boolean);
if (!folder) {
  console.error("No 'teaware' bookmark folder found in " + bookmarksFile);
  process.exit(1);
}
const bookmarks = urlsIn(folder);

// shops.js declares SHOPS and DROPPED_BOOKMARKS for the browser; run it in a sandbox to read them.
const code = fs.readFileSync(path.join(__dirname, "..", "shops.js"), "utf8");
const { SHOPS, DROPPED_BOOKMARKS } = vm.runInNewContext(code + ";({ SHOPS, DROPPED_BOOKMARKS })");

const known = new Set([...SHOPS.flatMap((s) => s.bookmarks), ...DROPPED_BOOKMARKS.map((d) => d.url)]);
const current = new Set(bookmarks.map((b) => b.url));

const added = bookmarks.filter((b) => !known.has(b.url));
// Shops with no bookmarks were added from research, not from the folder; skip them.
const removed = SHOPS.filter((s) => s.bookmarks.length && !s.bookmarks.some((url) => current.has(url)));

console.log(added.length ? "New bookmarks (" + added.length + "):" : "No new bookmarks.");
for (const b of added) console.log("  + " + b.title + "\n    " + b.url);
console.log(removed.length ? "\nIn the catalog but no longer bookmarked (" + removed.length + "):" : "\nEvery catalog shop is still bookmarked.");
for (const s of removed) console.log("  - " + s.name);
