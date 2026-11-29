const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "..", "public");

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const full = path.join(dir, file);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      results = results.concat(walk(full));
    } else if (file.endsWith(".html")) {
      results.push(full);
    }
  }
  return results;
}

const files = walk(publicDir);
let fixed = 0;

for (const file of files) {
  let html = fs.readFileSync(file, "utf8");

  if (html.includes('data-pagefind-body')) continue;

  // Add data-pagefind-body to the <html> tag
  if (html.includes('<html')) {
    html = html.replace(/<html([\s\S]*?)>/, (match, attrs) => {
      if (attrs.includes('data-pagefind-body')) return match;
      return `<html${attrs} data-pagefind-body>`;
    });
    fs.writeFileSync(file, html);
    fixed++;
  }
}

console.log(`Added data-pagefind-body to ${fixed} page(s).`);