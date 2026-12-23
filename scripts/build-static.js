const fs = require("fs");
const path = require("path");

const root = process.cwd();
const outDir = path.join(root, "public");
const files = ["index.html", "favicon.png", "og.jpg"];
const dirs = ["css", "js", "images"];

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(from, to);
    else fs.copyFileSync(from, to);
  }
}

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

for (const name of files) {
  fs.copyFileSync(path.join(root, name), path.join(outDir, name));
}

for (const name of dirs) {
  copyDir(path.join(root, name), path.join(outDir, name));
}

console.log("Static site copied to public/");
