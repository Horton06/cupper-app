// Bakes the vocabulary into index.html. Run from anywhere: node tools/embed.js
//   flavor-map.json  -> between /*MAP*/ and /*END*/   (every note, what it rolls up to, its kind)
//   notes.txt        -> between /*NOTES*/ and /*END*/ (description, related notes, order on screen)
// Stops with a list of problems if notes.txt names a note that does not exist or leaves one out.
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const map = JSON.parse(fs.readFileSync(path.join(root, "flavor-map.json"), "utf8"));
const byName = Object.fromEntries(map.nodes.map(n => [n.name, n]));

const problems = [], notes = [];
let cur = null;
fs.readFileSync(path.join(root, "notes.txt"), "utf8").split(/\r?\n/).forEach((raw, i) => {
  const line = raw.trim(), at = "line " + (i + 1);
  if (!line || line.startsWith("#")) return;
  const near = line.match(/^near\s*:\s*(.*)$/i);
  if (near) {
    if (!cur) { problems.push(at + ": a near line with no note above it"); return; }
    cur.near = near[1].split(",").map(s => s.trim()).filter(Boolean).map(name => {
      if (!byName[name]) { problems.push(at + ': "' + name + '" is not a note (near ' + cur.name + ")"); return null; }
      if (name === cur.name) { problems.push(at + ": " + name + " lists itself"); return null; }
      return byName[name].id;
    }).filter(Boolean);
    return;
  }
  const m = line.match(/^([^:]+?)\s*:\s*(.+)$/);
  if (!m) { problems.push(at + ": expected 'Name: description' or 'near: ...'"); return; }
  const n = byName[m[1]];
  if (!n) { problems.push(at + ': "' + m[1] + '" is not a note'); cur = null; return; }
  if (notes.some(x => x.id === n.id)) problems.push(at + ": " + m[1] + " appears twice");
  cur = { id: n.id, name: n.name, desc: m[2], near: [] };
  notes.push(cur);
});
for (const n of map.nodes) if (!notes.some(x => x.id === n.id)) problems.push("missing from notes.txt: " + n.name);
for (const x of notes) if (x.near.length > 6) console.warn("note: " + x.name + " lists " + x.near.length + " related notes; only the first six are shown");
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }

const file = path.join(root, "index.html");
let html = fs.readFileSync(file, "utf8");
html = html.replace(/\/\*MAP\*\/[\s\S]*?\/\*END\*\//, () => "/*MAP*/[\n" + map.nodes.map(n => JSON.stringify(n)).join(",\n") + "\n]/*END*/");
html = html.replace(/\/\*NOTES\*\/[\s\S]*?\/\*END\*\//, () => "/*NOTES*/[\n" + notes.map(x => JSON.stringify({ id: x.id, desc: x.desc, near: x.near })).join(",\n") + "\n]/*END*/");
fs.writeFileSync(file, html);
const nearCount = notes.reduce((s, x) => s + x.near.length, 0);
console.log("embedded", map.nodes.length, "notes,", notes.length, "descriptions,", nearCount, "related links");
