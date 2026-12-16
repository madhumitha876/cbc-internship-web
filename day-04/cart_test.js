// day-04/cart_test.js  - run:  node day-04/cart_test.js
// Test the DOM logic without a browser: the same functions the click handlers call.
const assert = require("assert");
const { addItem, removeItem, totals, render } = require("./cart.js");
const products = require("../data/products.json");
const [pen, bag] = [products.find((p) => p.name === "Pen pack"), products.find((p) => p.name === "Backpack")];
let cart = [];
cart = addItem(cart, pen); cart = addItem(cart, pen); cart = addItem(cart, bag);
const t = totals(cart);
console.log(`Cart: ${t.items} items, sub-total Rs ${t.sub}, GST Rs ${t.gst}, total Rs ${t.total}`);
assert.strictEqual(cart.length, 2, "same product adds to qty, not a new line");
cart = removeItem(cart, pen.id);
console.log("After removing Pen pack:", totals(cart).items, "item(s)");
const html = render([{ id: 99, name: "<script>alert(1)</script>", price: 10, qty: 1 }]);
assert.ok(!html.includes("<script>"), "names are escaped");
console.log("A product name with <script> is shown as text, not run: OK");
console.log("All cart tests passed");
