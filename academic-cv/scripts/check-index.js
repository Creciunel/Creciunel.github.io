const fs = require("fs");
const data = JSON.parse(fs.readFileSync("public/pagefind/pagefind-entry.json", "utf8"));
console.log("Type:", typeof data);
if (Array.isArray(data)) {
  console.log("Length:", data.length);
  const paths = data.map(i => i.url || i.path || String(i)).slice(0, 50);
  paths.forEach(p => console.log("  ", p));
} else if (typeof data === "object") {
  console.log("Keys:", Object.keys(data).slice(0, 30));
}