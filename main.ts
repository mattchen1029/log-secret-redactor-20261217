const { readdirSync, readFileSync, writeFileSync } = require("node:fs");

let names = [];
try { names = readdirSync("/input"); } catch {}
let text;
let outPath = null;
if (names.length) {
  const name = names[0];
  text = readFileSync("/input/" + name, "utf8");
  const base = name.endsWith(".in") ? name.slice(0, -3) : name;
  outPath = "/output/" + base + ".out";
} else {
  text = readFileSync(0, "utf8");
}
const out = text
  .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, "[KEY]")
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[EMAIL]")
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, "[CARD]");
if (outPath) writeFileSync(outPath, out);
else process.stdout.write(out);
