/* Shop prototype: filters, sizes, quantity, add-to-cart message. The live store runs on Shopify. */
(() => {
  let toast;
  const say = (msg) => {
    if (!toast) { toast = document.createElement("div"); toast.className = "shop-toast"; toast.setAttribute("role", "status"); document.body.appendChild(toast); }
    toast.textContent = msg; toast.classList.add("on");
    clearTimeout(say.t); say.t = setTimeout(() => toast.classList.remove("on"), 2600);
  };
  document.querySelectorAll("[data-add]").forEach((b) => b.addEventListener("click", (e) => {
    e.preventDefault(); e.stopPropagation();
    say(`${b.dataset.add} added to your cart. (Prototype: checkout runs through Shopify on the live store.)`);
  }));
  // print filters
  const count = document.querySelector(".pr-count");
  document.querySelectorAll(".pr-tools .filters button").forEach((btn, _, all) => btn.addEventListener("click", () => {
    all.forEach((x) => x.classList.toggle("is-active", x === btn));
    let n = 0;
    document.querySelectorAll(".pr-grid .pr-card").forEach((c) => { const show = btn.dataset.f === "all" || c.dataset.cat === btn.dataset.f; c.hidden = !show; if (show) n++; });
    if (count) count.textContent = `${n} print${n === 1 ? "" : "s"}`;
  }));
  // print sizes + quantity
  const price = document.querySelector("[data-price]");
  const out = document.querySelector(".qty output");
  const upd = () => { const s = document.querySelector(".pd-sizes input:checked"); if (price && s) price.textContent = "$" + (+s.value * +(out ? out.value || out.textContent : 1)); };
  document.querySelectorAll(".pd-sizes input").forEach((i) => i.addEventListener("change", upd));
  document.querySelectorAll("[data-q]").forEach((b) => b.addEventListener("click", () => { const v = Math.max(1, +out.textContent + +b.dataset.q); out.textContent = v; upd(); }));
})();
