const fs = require("fs");
const path = require("path");
function walk(dir) {
  let results = [];
  for (const file of fs.readdirSync(dir)) {
    const full = path.join(dir, file);
    if (fs.statSync(full).isDirectory()) results = results.concat(walk(full));
    else if (file.endsWith(".html")) results.push(full);
  }
  return results;
}
const files = walk("public");
let missing = [];
for (const f of files) {
  if (!fs.readFileSync(f, "utf8").includes("data-pagefind-body")) missing.push(f);
}
console.log("Total HTML:", files.length);
console.log("Missing data-pagefind-body:", missing.length);
missing.forEach((f) => console.log("  MISSING:", f));