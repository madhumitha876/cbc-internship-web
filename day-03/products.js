// day-03/products.js  - run:  node day-03/products.js
// JavaScript basics on real data: arrays, objects, map, filter, reduce, sort.
const products = require("../data/products.json");
const inStock = products.filter((p) => p.stock > 0);
const value = products.reduce((sum, p) => sum + p.price * p.stock, 0);
const byCat = {};
for (const p of products) byCat[p.category] = (byCat[p.category] || 0) + 1;
const top = [...products].sort((a, b) => b.rating - a.rating || a.price - b.price).slice(0, 3);
console.log("Products:", products.length, "| in stock:", inStock.length, "| out of stock:", products.length - inStock.length);
console.log("Stock value: Rs", value.toLocaleString("en-IN"));
console.log("Per category:", byCat);
console.log("Top rated:", top.map((p) => `${p.name} (${p.rating})`).join(", "));
const cheap = products.filter((p) => p.price < 200).map((p) => p.name);
console.log("Under Rs 200:", cheap.length, cheap.join(", "));
const expensiveBook = products
    .filter((p) => p.category === "Books")
    .sort((a, b) => b.price - a.price)[0];

console.log("Most expensive book:", expensiveBook);
