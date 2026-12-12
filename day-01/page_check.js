// day-01/page_check.js  - run:  node day-01/page_check.js
// HTML basics: the checks a reviewer (and Google) makes on every page. No packages needed.
const fs = require("fs");
const file = process.argv[2] || "day-01/index.html";
const h = fs.readFileSync(file, "utf8");
const count = (re) => (h.match(re) || []).length;
const imgs = h.match(/<img\b[^>]*>/gi) || [];
const checks = [
  ["lang on <html>", /<html[^>]+lang="\w+/i.test(h)],
  ["viewport meta (phones)", /name="viewport"/i.test(h)],
  ["a <title>", /<title>[^<]{5,}<\/title>/i.test(h)],
  ["a meta description", /name="description"/i.test(h)],
  ["exactly one <h1>", count(/<h1\b/gi) === 1],
  ["every image has alt text", imgs.every((t) => /alt="[^"]+"/i.test(t))],
  ["header, main and footer", ["<header", "<main", "<footer"].every((t) => h.includes(t))],
];
checks.forEach(([n, ok]) => console.log((ok ? "PASS " : "FAIL ") + n));
console.log(`Headings: h1 ${count(/<h1\b/gi)}, h2 ${count(/<h2\b/gi)}, h3 ${count(/<h3\b/gi)} | links ${count(/<a\b/gi)} | images ${imgs.length}`);
console.log(`Score: ${checks.filter((c) => c[1]).length} of ${checks.length}`);
