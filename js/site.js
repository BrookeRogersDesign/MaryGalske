/* Mary Galske — site behaviour: sticky header, reveals, and the journal "book". */

// Journal entries come from Mary's Substack (marygalske.substack.com).
// 0-3: the essays Mary chose to feature (copy doc, Dec 26). 4-6: her extras. 7-9: earlier entries; their teaser copy is placeholder.
const ARTICLES = [
  {
    num: "I", cat: "Essays",
    title: "If you want a full life you need to expand your capacity <em>for&nbsp;grief</em>",
    sub: "Autumn leaves, train rides, and fresh encounters",
    date: "13th October 2026",
    img: "img/essay-grief.jpg", cap: "Autumn in Connecticut",
    url: "https://marygalske.substack.com/p/if-you-want-a-full-life-you-need",
    body: ["<span class='ph-copy'>Opening lines to come from Mary.</span>"]
  },
  {
    num: "II", cat: "Essays",
    title: "I turned 32 in <em>Florence</em>",
    sub: "Life in Divine Timing",
    date: "11th May 2026",
    img: "img/essay-florence.jpg", cap: "Botticelli&rsquo;s Primavera, Florence",
    url: "https://marygalske.substack.com/p/i-turned-32-in-florence",
    body: ["<span class='ph-copy'>Opening lines to come from Mary.</span>"]
  },
  {
    num: "III", cat: "Essays",
    title: "December is for slowing down, introspection, and <em>throwing rocks</em>",
    sub: "Don’t rush me, I’m <em>Wintering</em>",
    date: "11th December 2026",
    img: "img/essay-december.jpg", cap: "On the shoreline",
    url: "https://marygalske.substack.com/p/december-is-for-slowing-down-introspection",
    body: ["<span class='ph-copy'>Opening lines to come from Mary.</span>"]
  },
  {
    num: "IV", cat: "Essays",
    title: "I don&rsquo;t want to be cool <em>anymore</em>",
    sub: "My nighttime confessional. Read at your own peril.",
    date: "24th September 2025",
    img: "img/essay-cool.jpg", cap: "The kitchen, late",
    url: "https://marygalske.substack.com/p/i-dont-want-to-be-cool-anymore",
    body: ["<span class='ph-copy'>Opening lines to come from Mary.</span>"]
  },
  {
    num: "V", cat: "Essays",
    title: "Unexpected <em>Resolution</em>",
    sub: "A Sunday in October at Great Island Park",
    date: "28th October 2026",
    img: "img/essay-resolution.jpg", cap: "Great Island Park",
    url: "https://marygalske.substack.com/p/unexpected-resolution",
    body: ["<span class='ph-copy'>Opening lines to come from Mary.</span>"]
  },
  {
    num: "VI", cat: "Essays",
    title: "Nebraska is for sensory <em>deprivation</em>",
    sub: "On snowstorms, nervous systems, and not forcing the next chapter",
    date: "24th February 2026",
    img: "img/essay-nebraska.jpg", cap: "After the snowstorm",
    url: "https://marygalske.substack.com/p/nebraska-is-for-sensory-deprivation",
    body: ["<span class='ph-copy'>Opening lines to come from Mary.</span>"]
  },
  {
    num: "VII", cat: "Essays",
    title: "What it feels like to be <em>loved right</em>",
    sub: "An Awakening in the Dolomites",
    date: "30th December 2025",
    img: "img/essay-loved.jpg", cap: "The Dolomites",
    url: "https://marygalske.substack.com/p/what-it-feels-like-to-be-loved-right",
    body: ["<span class='ph-copy'>Opening lines to come from Mary.</span>"]
  },
  {
    num: "VIII", cat: "Essays",
    title: "Remembering the Ghost of <em>August</em>",
    sub: "An account of the shadow side I found living in my drafts",
    date: "1st December 2026",
    img: "img/MG_Gallery8.jpg", cap: "In the studio, late summer",
    url: "https://marygalske.substack.com/p/remembering-the-ghost-of-august",
    body: [
      "There is an essay in my drafts folder from August that I never published. Reading it again now, I barely recognise the woman who wrote it, and I recognise her completely.",
      "What felt like an ending at the time was really a season of drawing new lines: about what I will carry, and what I am finally ready to set down."
    ]
  },
  {
    num: "IX", cat: "Essays",
    title: "Accepting the Invitation to <em>Slow Down</em>",
    sub: "A modern cure for modern problems",
    date: "15th November 2026",
    img: "img/MG_Gallery3.jpg", cap: "Afternoon light, Milan",
    url: "https://marygalske.substack.com/p/accepting-the-invitation-to-slow",
    body: [
      "I have stopped saying “quickly.” Not as a rule, more as an experiment: what happens when the checkout line, the walk, the morning coffee are allowed to take as long as they take?",
      "The pause, it turns out, is always on offer. We only have to accept it."
    ]
  },
  {
    num: "X", cat: "Reading Lists",
    title: "Short Stories for When the Veil Is <em>Thin</em>",
    sub: "Supernatural, historical, and literary",
    date: "31st October 2026",
    img: "img/MG_Gallery10.jpg", cap: "Sketchbook and roses",
    url: "https://marygalske.substack.com/p/short-stories-for-when-the-veil-is",
    body: [
      "Seven stories, each short enough for a single cup of tea, chosen for atmosphere over gore. Dickens, Saki, Maupassant, Hesse and a few more.",
      "Light a candle, pull a blanket over your knees, and read them aloud if you are brave."
    ]
  }
];

// ---------- header border on scroll ----------
const header = document.querySelector(".site-header");
if (header) {
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

// ---------- reveal on scroll ----------
const io = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" })
  : null;
document.querySelectorAll(".rv").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));

// ---------- the book ----------
const overlay = document.createElement("div");
overlay.className = "book-overlay";
overlay.setAttribute("role", "dialog");
overlay.setAttribute("aria-modal", "true");
overlay.setAttribute("aria-label", "Journal entry");
overlay.innerHTML = `
  <div class="book">
    <button class="book-close" type="button">Close ✕</button>
    <article class="page-r"><div class="page-r__scroll"></div></article>
    <div class="spine"></div>
    <div class="cover">
      <div class="cover__front"></div>
      <div class="cover__back"></div>
    </div>
  </div>`;
document.body.appendChild(overlay);

const $scroll = overlay.querySelector(".page-r__scroll");
const $front = overlay.querySelector(".cover__front");
const $back = overlay.querySelector(".cover__back");
const $close = overlay.querySelector(".book-close");
let lastFocus = null;
let timers = [];

function openBook(i) {
  const a = ARTICLES[i];
  if (!a) return;
  lastFocus = document.activeElement;
  $front.innerHTML = `
        <span class="ct">${a.title}</span>
    <span class="cm">Mary Galske &nbsp;·&nbsp; The Journal</span>`;
  $back.innerHTML = `<img src="${a.img}" alt=""><span class="cap">${a.cap}</span>`;
  $scroll.innerHTML = `
    <img class="mob-img" src="${a.img}" alt="">
    <span class="cat"><em>${a.cat}</em></span>
    <h2 class="h2">${a.title}</h2>
    <p class="sub">${a.sub}</p>
    <div class="by">
      <div><div class="label">Words</div><div class="v">Mary <em>Galske</em></div></div>
      <div><div class="label">The Journal</div><div class="v"><em>${a.cat}</em></div></div>
      <div><div class="label">Published</div><div class="v">${a.date}</div></div>
    </div>
    <div class="txt">${a.body.map((p) => `<p>${p}</p>`).join("")}</div>
    <div class="foot">
      <span class="folio"></span>
      <a class="link" href="${a.url}" target="_blank" rel="noopener">Continue on Substack <span class="arr">→</span></a>
    </div>`;
  $scroll.scrollTop = 0;
  timers.forEach(clearTimeout);
  document.documentElement.style.overflow = "hidden";
  overlay.classList.add("is-on");
  // let the closed book settle, then lift the cover
  timers.push(setTimeout(() => overlay.classList.add("is-open"), 520));
  timers.push(setTimeout(() => $close.focus(), 900));
}

addEventListener("pageshow", () => { if (!overlay.classList.contains("is-on")) document.documentElement.style.overflow = ""; });
function closeBook() {
  timers.forEach(clearTimeout);
  overlay.classList.remove("is-open");
  timers.push(setTimeout(() => {
    overlay.classList.remove("is-on");
    document.documentElement.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }, 900));
}

$close.addEventListener("click", closeBook);
overlay.addEventListener("click", (e) => { if (e.target === overlay) closeBook(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && overlay.classList.contains("is-on")) closeBook(); });
document.querySelectorAll("[data-article]").forEach((el) => {
  el.addEventListener("click", (e) => { e.preventDefault(); openBook(+el.dataset.article); });
});

// ---------- journal filters ----------
document.querySelectorAll(".filters button").forEach((b) => {
  b.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach((x) => x.classList.toggle("is-active", x === b));
    const f = b.dataset.filter;
    document.querySelectorAll(".latest [data-article]").forEach((card) => {
      card.style.display = !f || ARTICLES[+card.dataset.article].cat === f ? "" : "none";
    });
  });
});

// ---------- commission form (prototype: shows a note, sends nothing) ----------
document.querySelectorAll(".cform").forEach((f) => {
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    f.querySelector(".done").hidden = false;
    f.querySelector(".btn").disabled = true;
  });
});

// ---------- mobile menu ----------
const menuBtn = document.querySelector(".menu-btn");
if (menuBtn) {
  const romans = ["I", "II", "III", "IV", "V", "VI"];
  const links = [...document.querySelectorAll(".site-header nav a:not(.shop)")];
  const shop = document.querySelector(".site-header nav a.shop");
  const mm = document.createElement("div");
  mm.className = "mmenu";
  mm.id = "mobile-menu";
  mm.setAttribute("aria-label", "Menu");
  const dxCols = [...document.querySelectorAll(".dx-index .dx-col")];
  if (dxCols.length) {
    // phone menu matches the desktop index: same groups, same big grey sans links
    mm.classList.add("mm-index");
    mm.innerHTML = `<nav class="mm-groups">${dxCols.map((c) => `<div class="mm-g"><span class="mm-k">${c.querySelector(".dx-k").textContent}</span>${[...c.querySelectorAll("a")].map((a) => a.outerHTML).join("")}</div>`).join("")}</nav>
    <div class="mm-foot"><span>Connecticut &amp; Milan</span><span><a href="https://www.instagram.com/marygalskeart" target="_blank" rel="noopener">Instagram</a> &nbsp;·&nbsp; <a href="https://marygalske.substack.com" target="_blank" rel="noopener">Substack</a></span></div>`;
  } else mm.innerHTML = `
    <nav class="mm-links">${links.map((a, i) =>
      `<a href="${a.getAttribute("href")}"${a.hasAttribute("aria-current") ? ' aria-current="page"' : ""}>${a.textContent}</a>`).join("")}</nav>
    ${shop ? `<a class="mm-shop" href="${shop.getAttribute("href")}">Shop Art</a>` : ""}
    <div class="mm-foot"><span>Connecticut &amp; Milan</span><span><a href="https://www.instagram.com/marygalskeart" target="_blank" rel="noopener">Instagram</a> &nbsp;·&nbsp; <a href="https://marygalske.substack.com" target="_blank" rel="noopener">Substack</a></span></div>`;
  document.body.appendChild(mm);
  const setMenu = (on) => {
    mm.classList.toggle("is-on", on);
    document.documentElement.classList.toggle("menu-open", on);
    menuBtn.textContent = on ? "Close" : "Menu";
    menuBtn.setAttribute("aria-expanded", on);
  };
  menuBtn.addEventListener("click", () => setMenu(!mm.classList.contains("is-on")));
  mm.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mm.classList.contains("is-on")) setMenu(false); });
  // never leave the page scroll-locked: close the phone menu if the window grows to desktop or the page is restored from history
  matchMedia("(min-width: 901px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });
  addEventListener("pageshow", () => setMenu(false));
}

// ---------- desktop index menu: sticky, slims down after scrolling ----------
(() => {
  const dx = document.querySelector(".dx-index");
  if (!dx) return;
  let on = false, full = 0;
  const setH = () => { if (!on) document.documentElement.style.setProperty("--dx-h", dx.offsetHeight + "px"); };
  setH(); addEventListener("load", setH); document.fonts && document.fonts.ready.then(setH); addEventListener("resize", setH);
  const measure = () => { if (!on) full = dx.offsetHeight; };
  const tick = () => {
    const c = on ? scrollY > 40 : scrollY > 160;           // a little give so it doesn't flicker
    if (c === on) return;
    if (c) measure();
    on = c; dx.classList.toggle("is-compact", c);
    // keep the page from jumping when the menu shrinks
    dx.style.marginBottom = c ? Math.max(0, full - dx.offsetHeight) + "px" : "";
  };
  addEventListener("scroll", tick, { passive: true });
  addEventListener("resize", () => { if (on) { dx.classList.remove("is-compact"); full = dx.offsetHeight; dx.classList.add("is-compact"); dx.style.marginBottom = Math.max(0, full - dx.offsetHeight) + "px"; } });
  tick();
})();

// ---------- no widows: glue the last two words of text blocks together (Dec 13) ----------
(() => {
  const sel = "p, h1, h2, h3, h4, li, dd, figcaption, blockquote, .lede, .say, .mi-say, .t, .cap";
  const glue = (el) => {
    if (el.dataset.nw || el.querySelector("p, div, ul, ol, input, select, textarea, button, img, svg")) return;
    el.dataset.nw = 1;
    if ((el.textContent.trim().match(/\S+/g) || []).length < 4) return;
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    let seenWord = false;
    for (let i = nodes.length - 1; i >= 0; i--) {
      const t = nodes[i].nodeValue;
      const trimmed = seenWord ? t : t.replace(/\s+$/, "");
      if (!seenWord && !trimmed) continue;
      const k = trimmed.search(/\s\S*$/);
      if (k > 0 || (k === 0 && seenWord)) { nodes[i].nodeValue = t.slice(0, k) + " " + t.slice(k + 1); return; }
      if (k === 0) { nodes[i].nodeValue = " " + t.slice(1); return; }
      seenWord = true;
    }
  };
  const run = (root) => root.querySelectorAll(sel).forEach(glue);
  run(document);
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) { if (n.matches(sel)) glue(n); run(n); } }))).observe(document.body, { childList: true, subtree: true });
})();
