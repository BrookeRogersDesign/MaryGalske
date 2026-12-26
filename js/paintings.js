/* Mary's paintings, from her 2026 catalog. painting.html?p=<slug> shows one of them. */
(() => {
  const P = [
    {
      "slug": "healing-is-a-layered-experience",
      "title": "Healing is a <em>Layered Experience</em>",
      "size": "36 × 48 in",
      "frame": "Unframed",
      "price": "$3,450",
      "img": "img/art-healing-is-a-layered-experience.jpg",
      "sold": false
    },
    {
      "slug": "walking-barefoot-through-the-snow",
      "title": "Walking Barefoot <em>Through the Snow</em>",
      "size": "36 × 48 in",
      "frame": "Unframed",
      "price": "$3,450",
      "img": "img/art-walking-barefoot-through-the-snow.jpg",
      "sold": false
    },
    {
      "slug": "raw-expression",
      "title": "Raw <em>Expression</em>",
      "size": "32 × 26 in",
      "frame": "Custom frame",
      "price": "$2,350",
      "img": "img/raw-expression.jpg",
      "sold": false
    },
    {
      "slug": "unexpected-friendship",
      "title": "Unexpected <em>Friendship</em>",
      "size": "24 × 48 in",
      "frame": "Unframed",
      "price": "$2,300",
      "img": "img/art-unexpected-friendship.jpg",
      "sold": false
    },
    {
      "slug": "waking-up-from-the-dream",
      "title": "Waking Up from the Dream of Being Lost in the <em>Wrong Connection</em>",
      "size": "37 × 25 in",
      "frame": "Polished nickel floating frame",
      "price": "$2,100",
      "img": "img/art-waking-up-from-the-dream.jpg",
      "sold": false
    },
    {
      "slug": "i-love-our-phone-calls",
      "title": "I Love Our <em>Phone Calls</em>",
      "size": "30 × 30 in",
      "frame": "Gold floating frame",
      "price": "$2,050",
      "img": "img/art-i-love-our-phone-calls.jpg",
      "sold": false
    },
    {
      "slug": "kiss-me-thru-the-phone",
      "title": "Kiss Me <em>Thru the Phone</em>",
      "size": "24 × 36 in",
      "frame": "Unframed",
      "price": "$1,750",
      "img": "img/art-kiss-me-thru-the-phone.jpg",
      "sold": false
    },
    {
      "slug": "entering-a-new-paradigm",
      "title": "Entering a <em>New Paradigm</em>",
      "size": "24 × 36 in",
      "frame": "Unframed",
      "price": "$1,750",
      "img": "img/art-entering-a-new-paradigm.jpg",
      "sold": false
    },
    {
      "slug": "it-came-to-me-in-a-dream",
      "title": "It Came to Me <em>in a Dream</em>",
      "size": "24 × 36 in",
      "frame": "Unframed",
      "price": "$1,750",
      "img": "img/art-it-came-to-me-in-a-dream.jpg",
      "sold": false
    },
    {
      "slug": "nothing-is-as-it-seems",
      "title": "Nothing Is <em>as It Seems</em>",
      "size": "24 × 36 in",
      "frame": "Unframed",
      "price": "$1,750",
      "img": "img/art-nothing-is-as-it-seems.jpg",
      "sold": false
    },
    {
      "slug": "stoned-and-crying-in-the-airport",
      "title": "Stoned and Crying <em>in the Airport</em>",
      "size": "22 × 28 in",
      "frame": "Unframed",
      "price": "$1,250",
      "img": "img/art-stoned-and-crying-in-the-airport.jpg",
      "sold": false
    },
    {
      "slug": "remembering-who-i-am-without-you",
      "title": "Remembering Who I Am <em>Without You</em>",
      "size": "28 × 22 in",
      "frame": "Unframed",
      "price": "$1,250",
      "img": "img/art-remembering-who-i-am-without-you.jpg",
      "sold": false
    },
    {
      "slug": "i-am-finally-ready-to-let-go",
      "title": "I Am <s>Finally</s> Ready <em>to Let Go</em>",
      "size": "24 × 24 in",
      "frame": "Unframed",
      "price": "$1,150",
      "img": "img/art-i-am-finally-ready-to-let-go.jpg",
      "sold": false
    },
    {
      "slug": "thank-you-for-the-not-so-small-reminders",
      "title": "Thank You for the <em>Not So Small Reminders</em>",
      "size": "20 × 20 in",
      "frame": "Brushed nickel frame",
      "price": "$1,000",
      "img": "img/art-thank-you-for-the-not-so-small-reminders.jpg",
      "sold": false
    },
    {
      "slug": "about-you",
      "title": "About <em>You</em>",
      "size": "24 × 18 in",
      "frame": "Black floating frame",
      "price": "$1,000",
      "img": "img/art-about-you.jpg",
      "sold": false
    },
    {
      "slug": "grieving-you",
      "title": "Grieving <em>You</em>",
      "size": "24 × 20 in",
      "frame": "Unframed",
      "price": "$950",
      "img": "img/art-grieving-you.jpg",
      "sold": false
    },
    {
      "slug": "figuring-it-all-out",
      "title": "Figuring <em>It All Out</em>",
      "size": "20 × 24 in",
      "frame": "Unframed",
      "price": "$950",
      "img": "img/art-figuring-it-all-out.jpg",
      "sold": false
    },
    {
      "slug": "how-i-hold-my-pain",
      "title": "How I Hold My Pain <em>(with grace)</em>",
      "size": "24 × 30 in",
      "frame": "Unframed",
      "price": "Sold",
      "img": "img/IMAGE04.jpg",
      "sold": true
    },
    {
      "slug": "good-friends-make-life-worth-living",
      "title": "Good Friends Make Life <em>Worth Living</em>",
      "size": "24 × 30 in",
      "frame": "Unframed",
      "price": "Sold",
      "img": "img/MG_Gallery3.jpg",
      "sold": true
    }
  ];
  const root = document.querySelector("[data-painting]");
  if (!root) return;
  const slug = new URLSearchParams(location.search).get("p") || "unexpected-friendship";
  const i = Math.max(0, P.findIndex((x) => x.slug === slug));
  const p = P[i];
  const plain = (t) => t.replace(/<[^>]+>/g, "").replace(/\u00a0/g, " ");
  const $ = (s) => root.querySelector(s);
  document.title = plain(p.title) + " — Mary Galske";
  const img = $(".pd-main img");
  img.src = p.img; img.alt = plain(p.title) + ", oil painting";
  $("h1").innerHTML = p.title;
  $(".pd-price").textContent = p.price;
  $("[data-size]").textContent = p.size;
  $("[data-frame]").textContent = p.frame;
  const add = $(".pd-add");
  add.dataset.add = plain(p.title);
  if (p.sold) { add.textContent = "Sold"; add.disabled = true; }
  const avail = P.filter((x) => !x.sold && x !== p);
  const start = p.sold ? 0 : i;
  const more = [0, 1, 2].map((k) => avail[(start + k) % avail.length]);
  document.querySelector("[data-more]").innerHTML = more.map((x) => `<a class="og-card" href="painting.html?p=${x.slug}"><div class="og-mat"><img src="${x.img}" alt="" loading="lazy"></div><div class="og-info"><h3 class="h3">${x.title}</h3><span class="og-st">Available</span></div></a>`).join("");
})();
