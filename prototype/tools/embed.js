// Pastes flavor-map.json into index.html between the MAP markers. Run after build.js: node embed.js
const fs = require("fs"), path = require("path");
const map = JSON.parse(fs.readFileSync(path.join(__dirname,"../flavor-map.json"),"utf8"));
const file = path.join(__dirname,"../index.html");
const rows = map.nodes.map(n => JSON.stringify(n)).join(",\n");
const html = fs.readFileSync(file,"utf8").replace(/\/\*MAP\*\/[\s\S]*?\/\*END\*\//, () => "/*MAP*/[\n" + rows + "\n]/*END*/");
fs.writeFileSync(file, html);
console.log("embedded", map.nodes.length, "nodes");
