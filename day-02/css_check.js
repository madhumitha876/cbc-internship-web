// day-02/css_check.js  - run:  node day-02/css_check.js
// CSS review: is the layout responsive, are colours in variables, will images fit a phone?
const fs = require("fs");
const css = fs.readFileSync(process.argv[2] || "day-02/style.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const rules = css.match(/[^{}]+\{[^{}]*\}/g) || [];
const vars = css.match(/--[\w-]+(?=\s*:)/g) || [];
const checks = [
  ["box-sizing: border-box", /box-sizing:\s*border-box/.test(css)],
  ["uses flex or grid", /display:\s*(flex|grid)/.test(css)],
  ["a media query for small screens", /@media\s*\(max-width/.test(css)],
  ["images never wider than the screen", /img\s*\{[^}]*max-width:\s*100%/.test(css)],
  ["colours kept in CSS variables", vars.length >= 2],
  ["no fixed width over 600px", !/(?<![-\w])width:\s*([6-9]\d\d|\d{4,})px/.test(css)],
];
checks.forEach(([n, ok]) => console.log((ok ? "PASS " : "FAIL ") + n));
console.log(`Rules: ${rules.length} | variables: ${vars.join(", ")}`);
console.log(`Score: ${checks.filter((c) => c[1]).length} of ${checks.length}`);
