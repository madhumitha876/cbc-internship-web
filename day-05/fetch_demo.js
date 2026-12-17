// day-05/fetch_demo.js  - run:  node day-05/fetch_demo.js
// fetch, JSON and async/await. A tiny local server stands in for an API, so this works offline.
const http = require("http");
const courses = require("../data/courses.json");
const server = http.createServer((req, res) => {
  if (req.url === "/api/courses") { res.writeHead(200, { "Content-Type": "application/json" }); return res.end(JSON.stringify(courses)); }
  res.writeHead(404, { "Content-Type": "application/json" }); res.end(JSON.stringify({ error: "not found" }));
});
async function main() {
  await new Promise((ok) => server.listen(0, ok));
  const base = `http://localhost:${server.address().port}`;
  const r = await fetch(`${base}/api/courses`);
  const list = await r.json();
  console.log("Status:", r.status, "| courses:", list.length);
  console.log("Free courses:", list.filter((c) => c.fee === 0).map((c) => c.title).join(", "));
  const avg = list.filter((c) => c.fee > 0).reduce((s, c, _, a) => s + c.fee / a.length, 0);
  console.log("Average paid fee: Rs", Math.round(avg));
  const bad = await fetch(`${base}/api/nope`);
  console.log("Wrong path:", bad.status, (await bad.json()).error);
  try { await fetch("http://localhost:1/"); } catch (e) { console.log("Server down: caught the error, the page shows 'Try again'"); }
  server.close();
}
main();
