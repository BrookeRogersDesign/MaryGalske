/* Milan page: sideways "The Stay" row + placeholder availability calendar */
(() => {
  /* ---------- sideways row ---------- */
  const sec = document.querySelector(".mi-stay");
  const track = sec && sec.querySelector(".mi-track");
  if (sec && track) {
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const wide = matchMedia("(min-width: 901px)");
    let dist = 0;
    const layout = () => {
      const on = wide.matches && !calm.matches;
      sec.classList.toggle("is-pinned", on);
      track.style.transform = "";
      sec.style.height = "";
      if (!on) return;
      dist = Math.max(0, track.scrollWidth - innerWidth);
      const pin = sec.querySelector(".mi-stay-pin");
      sec.style.height = pin.offsetHeight + dist + "px";
      move();
    };
    const move = () => {
      if (!sec.classList.contains("is-pinned")) return;
      const r = sec.getBoundingClientRect();
      const run = sec.offsetHeight - sec.querySelector(".mi-stay-pin").offsetHeight;
      const p = Math.min(1, Math.max(0, (48 - r.top) / (run || 1)));
      track.style.transform = `translateX(${-p * dist}px)`;
    };
    addEventListener("scroll", move, { passive: true });
    addEventListener("resize", layout);
    wide.addEventListener("change", layout);
    addEventListener("load", layout);
    document.fonts && document.fonts.ready.then(layout);
    layout();
    const step = () => track.querySelector(".mi-card").offsetWidth + 24;
    sec.querySelector(".mi-prev").addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
    sec.querySelector(".mi-next").addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
  }

  /* ---------- availability calendar (sample data until Mary's real calendar is connected) ---------- */
  const cal = document.querySelector("[data-cal]");
  if (!cal) return;
  const monthsEl = cal.querySelector(".mi-months");
  const picked = document.querySelector(".mi-picked");
  const req = document.querySelector(".mi-request");
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const key = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  // SAMPLE booked stretches, relative to today so the demo always shows some
  const booked = new Set();
  [[6, 11], [19, 23], [34, 41], [52, 55], [63, 70]].forEach(([a, b]) => {
    for (let i = a; i <= b; i++) { const d = new Date(today); d.setDate(d.getDate() + i); booked.add(key(d)); }
  });
  let view = new Date(today.getFullYear(), today.getMonth(), 1);
  let start = null, end = null;
  const fmt = (d) => d.toLocaleDateString("en-GB", { day: "numeric", month: "long" });
  const clash = (a, b) => { for (let d = new Date(a); d <= b; d.setDate(d.getDate() + 1)) if (booked.has(key(d))) return true; return false; };

  const render = () => {
    monthsEl.innerHTML = "";
    for (let m = 0; m < 2; m++) {
      const first = new Date(view.getFullYear(), view.getMonth() + m, 1);
      const box = document.createElement("div"); box.className = "mi-month";
      box.innerHTML = `<h3>${first.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</h3>`;
      const g = document.createElement("div"); g.className = "mi-grid";
      ["M", "T", "W", "T", "F", "S", "S"].forEach((d) => g.insertAdjacentHTML("beforeend", `<span class="dow">${d}</span>`));
      const lead = (first.getDay() + 6) % 7;
      for (let i = 0; i < lead; i++) g.appendChild(document.createElement("span"));
      const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
      for (let n = 1; n <= days; n++) {
        const d = new Date(first.getFullYear(), first.getMonth(), n);
        const b = document.createElement("button"); b.type = "button"; b.textContent = n;
        const k = key(d);
        if (d < today) b.disabled = true;
        else if (booked.has(k)) { b.disabled = true; b.classList.add("booked"); b.setAttribute("aria-label", fmt(d) + ", booked"); }
        else b.setAttribute("aria-label", fmt(d));
        if (start && k === key(start)) b.classList.add("sel");
        if (end && k === key(end)) b.classList.add("sel");
        if (start && end && d > start && d < end) b.classList.add("in-range");
        b.addEventListener("click", () => pick(d));
        g.appendChild(b);
      }
      box.appendChild(g); monthsEl.appendChild(box);
    }
    cal.querySelector(".cal-prev").disabled = view <= new Date(today.getFullYear(), today.getMonth(), 1);
    update();
  };
  const pick = (d) => {
    if (!start || end || d <= start) { start = d; end = null; }
    else if (clash(start, d)) { start = d; end = null; }
    else end = d;
    render();
  };
  const update = () => {
    if (!start) { picked.textContent = "Pick an arrival date."; }
    else if (!end) { picked.textContent = `Arriving ${fmt(start)}. Now pick a departure date.`; }
    else {
      const nights = Math.round((end - start) / 864e5);
      picked.textContent = `${fmt(start)} to ${fmt(end)}, ${nights} night${nights > 1 ? "s" : ""}.`;
    }
    const ok = start && end;
    req.setAttribute("aria-disabled", ok ? "false" : "true");
    const body = ok ? `Hi Mary,%0D%0A%0D%0AI'd love to ask about staying in Milan from ${encodeURIComponent(fmt(start))} to ${encodeURIComponent(fmt(end))}.%0D%0A%0D%0A` : "";
    req.href = `mailto:mary@marygalskeart.com?subject=A%20stay%20in%20Milan${ok ? "&body=" + body : ""}`;
  };
  cal.querySelector(".cal-prev").addEventListener("click", () => { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); render(); });
  cal.querySelector(".cal-next").addEventListener("click", () => { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); render(); });
  render();
})();
