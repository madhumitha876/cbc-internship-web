// day-04/cart.js  - the cart logic (pure functions, no page needed). Used by cart.html and the tests.
function addItem(cart, product, qty = 1) {
  const next = cart.map((i) => ({ ...i }));
  const hit = next.find((i) => i.id === product.id);
  if (hit) hit.qty += qty; else next.push({ id: product.id, name: product.name, price: product.price, qty });
  return next;
}
function removeItem(cart, id) { return cart.filter((i) => i.id !== id); }
function totals(cart) {
  const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const gst = Math.round(sub * 0.18);
  return { items: cart.reduce((s, i) => s + i.qty, 0), sub, gst, total: sub + gst };
}
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function render(cart) {
  const t = totals(cart);
  return `<ul>${cart.map((i) => `<li>${escapeHtml(i.name)} x ${i.qty} = Rs ${i.price * i.qty}</li>`).join("")}</ul><p>Total Rs ${t.total} (GST Rs ${t.gst})</p>`;
}
if (typeof module !== "undefined") module.exports = { addItem, removeItem, totals, render, escapeHtml };
