import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(import.meta.dirname, "..");
const SITE = "/wineandvinyl-preview";
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root, "js", "catalog.js"), "utf8"), sandbox);
const cards = sandbox.window.WV.LISTINGS
  .map((item) => sandbox.window.WV.cardHTML(item))
  .join("\n")
  .replaceAll(SITE, "");

const navItems = [
  ["shop", "/shop/", "Shop"],
  ["sell", "/sell/", "Sell"],
  ["about", "/about/", "Visit"],
  ["logos", "/logos/", "Logos"],
];

function headerLockup() {
  const word = fs.readFileSync(path.join(root, "public/logos/chosen/wordmark.svg"), "utf8")
    .replace("<svg ", '<svg class="lockup-word" aria-hidden="true" focusable="false" width="482" height="68" ');
  return `<span class="lockup" data-logo-slot data-shown="chosen"><img class="lockup-mark" src="/public/logos/chosen/mark-96.webp" srcset="/public/logos/chosen/mark-96.webp 110w, /public/logos/chosen/mark-192.webp 219w" sizes="48px" width="110" height="96" alt="" decoding="async">${word}</span>`;
}

function page({ file, title, description, current, main, scripts = [] }) {
  const nav = navItems.map(([id, href, label]) =>
    `<a href="${href}"${current === id ? ' aria-current="page"' : ""}>${label}</a>`).join("\n          ");
  const scriptTags = ["/js/brand.js", ...scripts, "/js/site.js"]
    .map((src) => `  <script src="${src}" defer></script>`)
    .join("\n");
  const html = `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="theme-color" content="#120d0e">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preload" href="/fonts/fraunces-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/css/site.css">
</head>
<body>
  <a class="skip" href="#content">Skip to content</a>
  <div class="preview-bar">
    <div class="wrap"><p>Sales preview. Example listings only. Nothing here is for sale.</p></div>
  </div>
  <header class="site-header">
    <div class="wrap header-row">
      <a class="brand" href="/" aria-label="Wine and Vinyl, home" data-kind="chosen">
        ${headerLockup()}
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">
        <span class="nav-toggle-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Menu</span>
      </button>
      <nav id="primary-nav" class="primary-nav" aria-label="Primary" data-open="false">
          ${nav}
      </nav>
      <a class="basket-link" href="/basket/"${current === "basket" ? ' aria-current="page"' : ""}>Basket <span data-basket-count>0</span></a>
    </div>
  </header>
  <main id="content">
${main}
  </main>
  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div>
        <p class="footer-name">Wine &amp; Vinyl</p>
        <p>A small second-hand record shop in Somerset. Just the two of us.</p>
        <p class="domain">wineandvinyl.co.uk</p>
      </div>
      <nav class="footer-nav" aria-label="Footer">
        <a href="/shop/">Shop</a>
        <a href="/sell/">Sell records</a>
        <a href="/about/">Visit</a>
        <a href="/logos/">Logos</a>
        <a href="/basket/">Basket</a>
      </nav>
      <div>
        <p>Shop address coming soon</p>
        <p>Opening hours coming soon</p>
        <p>Phone coming soon</p>
      </div>
    </div>
    <div class="wrap footer-base">
      <p>Sales preview. Example listings only. Nothing on this site is for sale yet.</p>
      <p class="credit">Preview by <a href="https://wholelottasites.co.uk" rel="noopener noreferrer">WholeLottaSites</a></p>
    </div>
  </footer>
${scriptTags}
</body>
</html>
`;
  const dest = path.join(root, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const published = html
    .replaceAll('href="/', `href="${SITE}/`)
    .replaceAll('srcset="/', `srcset="${SITE}/`)
    .replaceAll('src="/', `src="${SITE}/`)
    .replaceAll(', /public/', `, ${SITE}/public/`);
  fs.writeFileSync(dest, published);
  console.log("wrote", file);
}

function coverTag(id, { eager = false, alt = "", sizes, large = false, cls = "cover" } = {}) {
  const size = large ? "500" : "300";
  const file = `/public/covers/${id}`;
  return `<img class="${cls}" src="${file}-${size}.webp" srcset="${file}-300.webp 300w, ${file}-500.webp 500w" sizes="${sizes}" width="${size}" height="${size}" alt="${alt}" loading="${eager ? "eager" : "lazy"}" decoding="async">`;
}

const SCENE = `<svg width="680" height="520" aria-hidden="true" class="scene" viewBox="0 0 680 520"><ellipse cx="268" cy="452" fill="#1a1210" rx="168" ry="10"/><path fill="#2a1c18" d="M92 418h352v18H92z"/><path fill="#c6a15b" d="M118 436h16v26h-16zm282 0h16v26h-16z"/><g class="spin"><path fill="#0c0a09" d="M268 62c92-4 168 62 172 168 4 108-70 176-172 172-110 4-182-70-178-172-4-108 86-164 178-168"/><circle cx="268" cy="230" r="158" fill="none" stroke="#c6a15b" stroke-width="3"/><circle cx="268" cy="230" r="146" fill="none" stroke="#3d342e" stroke-width="8"/><circle cx="268" cy="230" r="124" fill="none" stroke="#241c18" stroke-width="2"/><circle cx="268" cy="230" r="108" fill="none" stroke="#3d342e" stroke-width="6"/><circle cx="268" cy="230" r="90" fill="none" stroke="#241c18" stroke-width="2"/><circle cx="268" cy="230" r="74" fill="none" stroke="#3d342e" stroke-width="5"/><path fill="none" stroke="#f4ead8" stroke-linecap="round" stroke-width="4" d="M150 150a130 130 0 0 1 196-28" class="glint" opacity=".34"/><path fill="none" stroke="#f4ead8" stroke-linecap="round" stroke-width="2" d="M168 292a96 96 0 0 0 150 36" class="glint" opacity=".16"/><circle cx="268" cy="230" r="52" fill="#6b1d2a"/><circle cx="268" cy="230" r="46" fill="none" stroke="#c6a15b" stroke-width="1.2"/><circle cx="268" cy="230" r="36" fill="none" stroke="#f4ead8" stroke-width="2.2"/><circle cx="268" cy="230" r="18" fill="#8d2a38"/><path fill="none" stroke="#f4ead8" stroke-linecap="round" stroke-width="1.4" d="M256 218a10 6 0 0 1 20 2" opacity=".85"/><circle cx="268" cy="230" r="4.2" fill="#f4ead8"/><circle cx="268" cy="230" r="1.7" fill="#120d0e"/></g><circle cx="455" cy="108" r="16" fill="#1a1412" stroke="#c6a15b" stroke-width="2.5"/><path fill="none" stroke="#c6a15b" stroke-linecap="round" stroke-width="6" d="M455 108c-28 34-62 70-98 96"/><path fill="none" stroke="#e7d3a1" stroke-linecap="round" stroke-width="4" d="m357 204-18 10"/><g class="glass"><path fill="#1c1416" stroke="#f4ead8" stroke-width="2.6" d="M518 118h92c3 58-16 108-46 132-30-24-49-74-46-132z"/><path fill="#6b1d2a" d="M534 176h60c1 28-10 52-30 66-20-14-31-38-30-66"/><ellipse cx="564" cy="186" fill="#8d2a38" class="swirl" rx="24" ry="8"/><path fill="none" stroke="#f4ead8" stroke-linecap="round" stroke-width="1.6" d="M544 188c8-8 20 8 36-2" class="swirl" opacity=".7"/><path fill="none" stroke="#f4ead8" stroke-width="1.8" d="M530 140c14 28 12 64 6 92" opacity=".55"/><path fill="none" stroke="#f4ead8" stroke-width="3.2" d="M564 250v78"/><path fill="none" stroke="#f4ead8" stroke-linecap="round" stroke-width="3.2" d="M524 332c26 18 54 18 80 0"/></g></svg>`;

const hero = `
    <section class="hero cellar">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <img class="hero-logo" src="/public/logos/chosen/full-480.webp" srcset="/public/logos/chosen/full-480.webp 480w, /public/logos/chosen/full-640.webp 640w" sizes="(min-width: 960px) 380px, 78vw" width="480" height="490" alt="Wine and Vinyl" decoding="async">
          <p class="eyebrow">Somerset</p>
          <h1>Put a record on.</h1>
          <p class="lede">We're a small shop in Somerset. Just the two of us. Second-hand vinyl, from the shop and online.</p>
          <p>We only put out records at VG+ and above.</p>
          <div class="hero-actions">
            <a class="button" href="/shop/">See the racks</a>
            <a class="button button-ghost" href="/sell/">Sell us records</a>
          </div>
        </div>
        <div class="scene-wrap">
          ${coverTag("blur-parklife", { eager: true, alt: "Example sleeve, Blur, Parklife", sizes: "(min-width: 960px) 170px, 34vw", cls: "cover hero-sleeve" })}
          ${SCENE}
        </div>
      </div>
    </section>
    <section class="band">
      <div class="wrap story-grid">
        <h2>Just the two of us, in Somerset.</h2>
        <div>
          <p class="lede">A real shop, and a site. Rock, indie, alternative, Britpop, soul and classic pop.</p>
          <p>The records on this page are examples, so you can see the layout. Nothing here is for sale yet.</p>
          <div class="staff-pick">
            ${coverTag("smiths-queen-is-dead", { alt: "Example cover, The Smiths, The Queen Is Dead", sizes: "120px" })}
            <div>
              <p><strong>Staff picks this week</strong></p>
              <p>Example only. When we open, one of us will write a record we actually like here. This cover is not that pick.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="band band-follow" aria-labelledby="sleeve-heading">
      <div class="wrap">
        <h2 id="sleeve-heading">Out of the sleeve.</h2>
        <p class="lede">Example sleeves. Not our stock.</p>
        <div class="sleeve-row">
          <article class="jacket" data-reveal>
            <div class="jacket-disc" aria-hidden="true"></div>
            <div class="jacket-sleeve">${coverTag("oasis-morning-glory", { alt: "Example cover, Oasis, (What's the Story) Morning Glory?", sizes: "(min-width: 960px) 220px, 70vw" })}</div>
          </article>
          <article class="jacket" data-reveal>
            <div class="jacket-disc" aria-hidden="true"></div>
            <div class="jacket-sleeve">${coverTag("marvin-whats-going-on", { alt: "Example cover, Marvin Gaye, What's Going On", sizes: "(min-width: 960px) 220px, 70vw" })}</div>
          </article>
          <article class="jacket" data-reveal>
            <div class="jacket-disc" aria-hidden="true"></div>
            <div class="jacket-sleeve">${coverTag("blur-parklife", { alt: "Example cover, Blur, Parklife", sizes: "(min-width: 960px) 220px, 70vw" })}</div>
          </article>
        </div>
      </div>
    </section>
    <section class="band cellar" aria-labelledby="crate-heading">
      <div class="wrap" data-crate>
        <div class="crate-head">
          <div>
            <h2 id="crate-heading">Dig the crates.</h2>
            <p class="lede">Famous records in the styles we'll stock. Example prices. Flick through.</p>
          </div>
          <div class="crate-nav">
            <button type="button" data-crate-dir="prev" aria-label="Previous records">←</button>
            <button type="button" data-crate-dir="next" aria-label="Next records">→</button>
          </div>
        </div>
        <div class="crate-track">
          <a class="crate-card" href="/record/?id=oasis-morning-glory">${coverTag("oasis-morning-glory", { sizes: "(min-width: 960px) 280px, 80vw" })}<p class="flag">Example</p><div><p>Oasis</p><h3>(What's the Story) Morning Glory?</h3></div><p>LP · Example price £32</p></a>
          <a class="crate-card" href="/record/?id=blur-parklife">${coverTag("blur-parklife", { sizes: "(min-width: 960px) 280px, 80vw" })}<p class="flag">Example</p><div><p>Blur</p><h3>Parklife</h3></div><p>LP · Example price £26</p></a>
          <a class="crate-card" href="/record/?id=marvin-whats-going-on">${coverTag("marvin-whats-going-on", { sizes: "(min-width: 960px) 280px, 80vw" })}<p class="flag">Example</p><div><p>Marvin Gaye</p><h3>What's Going On</h3></div><p>LP · Example price £38</p></a>
          <a class="crate-card" href="/record/?id=smiths-queen-is-dead">${coverTag("smiths-queen-is-dead", { sizes: "(min-width: 960px) 280px, 80vw" })}<p class="flag">Example</p><div><p>The Smiths</p><h3>The Queen Is Dead</h3></div><p>LP · Example price £36</p></a>
          <a class="crate-card" href="/record/?id=radiohead-ok-computer">${coverTag("radiohead-ok-computer", { sizes: "(min-width: 960px) 280px, 80vw" })}<p class="flag">Example</p><div><p>Radiohead</p><h3>OK Computer</h3></div><p>LP · Example price £45</p></a>
          <a class="crate-card" href="/record/?id=fleetwood-rumours">${coverTag("fleetwood-rumours", { sizes: "(min-width: 960px) 280px, 80vw" })}<p class="flag">Example</p><div><p>Fleetwood Mac</p><h3>Rumours</h3></div><p>LP · Example price £34</p></a>
          <a class="crate-card" href="/record/?id=pixies-doolittle">${coverTag("pixies-doolittle", { sizes: "(min-width: 960px) 280px, 80vw" })}<p class="flag">Example</p><div><p>Pixies</p><h3>Doolittle</h3></div><p>LP · Example price £30</p></a>
          <a class="crate-card" href="/record/?id=aretha-never-loved">${coverTag("aretha-never-loved", { sizes: "(min-width: 960px) 280px, 80vw" })}<p class="flag">Example</p><div><p>Aretha Franklin</p><h3>I Never Loved a Man the Way I Love You</h3></div><p>LP · Example price £27</p></a>
        </div>
      </div>
    </section>
    <section class="band" aria-labelledby="racks-heading">
      <div class="wrap">
        <h2 id="racks-heading">Six crates.</h2>
        <p class="lede">The styles we'll stock.</p>
        <div class="racks">
          <a href="/shop/?genre=Rock">Rock</a>
          <a href="/shop/?genre=Indie">Indie</a>
          <a href="/shop/?genre=Alternative">Alternative</a>
          <a href="/shop/?genre=Britpop">Britpop</a>
          <a href="/shop/?genre=Soul">Soul</a>
          <a href="/shop/?genre=Classic%20pop">Classic pop</a>
        </div>
      </div>
    </section>
    <section class="band cellar" aria-labelledby="pour-heading">
      <div class="wrap">
        <h2 id="pour-heading">Pour and play.</h2>
        <p class="lede">An example for this page: a record, and a glass beside it. We don't serve wine. This is not a menu.</p>
        <div class="pairings">
          <article class="pairing">
            <div class="pairing-mark" aria-hidden="true"><span class="mini-glass"></span><span class="mini-disc"></span></div>
            <p class="ex">Example only</p>
            <h3>What's Going On</h3>
            <p>Marvin Gaye, 1971. A glass of red beside the sleeve.</p>
          </article>
          <article class="pairing">
            <div class="pairing-mark" aria-hidden="true"><span class="mini-glass"></span><span class="mini-disc"></span></div>
            <p class="ex">Example only</p>
            <h3>The Queen Is Dead</h3>
            <p>The Smiths, 1986. Something dry.</p>
          </article>
          <article class="pairing">
            <div class="pairing-mark" aria-hidden="true"><span class="mini-glass"></span><span class="mini-disc"></span></div>
            <p class="ex">Example only</p>
            <h3>Parklife</h3>
            <p>Blur, 1994. A brighter glass.</p>
          </article>
        </div>
      </div>
    </section>
    <section class="band">
      <div class="wrap split">
        <div>
          <h2>How we grade.</h2>
          <p>We only put out records at VG+ and above. We use a Goldmine-style scale, in our own words.</p>
          <p>Mint means unplayed. Near Mint has barely been handled and plays cleanly. Very Good Plus has been played and looked after. Light scuffs are fine. Ticks stay in the background and the record does not skip. The sleeve can have a bit of ring-wear or a small crease, and it should still be complete.</p>
          <p>Anything below that, we don't sell.</p>
        </div>
        <div>
          <h2>The shop is in Somerset.</h2>
          <p>The address isn't up yet.</p>
          <dl class="facts">
            <div><dt>Address</dt><dd>Shop address coming soon</dd></div>
            <div><dt>Opening hours</dt><dd>Opening hours coming soon</dd></div>
            <div><dt>Phone</dt><dd>Phone coming soon</dd></div>
          </dl>
          <p><a href="/about/">A bit more about us</a></p>
        </div>
      </div>
    </section>
    <section class="band band-follow" aria-labelledby="list-heading">
      <div class="wrap">
        <h2 id="list-heading">Want a note when the crates are real?</h2>
        <p>Leave an email. This box is part of the preview and does not send.</p>
        <form data-preview-form data-preview-message="Preview only. This signup does not send.">
          <div class="signup">
            <div>
              <label for="list-email">Email address</label>
              <input id="list-email" name="email" type="email" autocomplete="email" required>
            </div>
            <button class="button" type="submit">Leave it with us</button>
          </div>
          <p class="form-note">Preview only. This form does not send.</p>
          <p class="form-result" data-preview-result hidden></p>
        </form>
      </div>
    </section>
`;

page({
  file: "index.html",
  title: "Wine & Vinyl, second-hand records in Somerset",
  description: "Sales preview for Wine & Vinyl, a small second-hand record shop in Somerset. Example listings only.",
  current: "home",
  main: hero,
});

const filters = `
        <div class="filters">
          <div>
            <p class="hand" id="filter-genre">Genre</p>
            <div class="filter-row" role="group" aria-labelledby="filter-genre">
              <button type="button" data-filter="genre" data-value="all" aria-pressed="true">All</button>
              <button type="button" data-filter="genre" data-value="Rock">Rock</button>
              <button type="button" data-filter="genre" data-value="Indie">Indie</button>
              <button type="button" data-filter="genre" data-value="Alternative">Alternative</button>
              <button type="button" data-filter="genre" data-value="Britpop">Britpop</button>
              <button type="button" data-filter="genre" data-value="Soul">Soul</button>
              <button type="button" data-filter="genre" data-value="Classic pop">Classic pop</button>
            </div>
          </div>
          <div>
            <p class="hand" id="filter-format">Format</p>
            <div class="filter-row" role="group" aria-labelledby="filter-format">
              <button type="button" data-filter="format" data-value="all" aria-pressed="true">All</button>
              <button type="button" data-filter="format" data-value="LP">LP</button>
              <button type="button" data-filter="format" data-value="12&quot;">12&quot;</button>
              <button type="button" data-filter="format" data-value="7&quot;">7&quot;</button>
            </div>
          </div>
          <div>
            <p class="hand" id="filter-grade">Media grade</p>
            <div class="filter-row" role="group" aria-labelledby="filter-grade">
              <button type="button" data-filter="grade" data-value="all" aria-pressed="true">All</button>
              <button type="button" data-filter="grade" data-value="M">M</button>
              <button type="button" data-filter="grade" data-value="NM">NM</button>
              <button type="button" data-filter="grade" data-value="VG+">VG+</button>
            </div>
          </div>
        </div>`;

page({
  file: "shop/index.html",
  title: "Shop, Wine & Vinyl",
  description: "Example listings for Wine & Vinyl. Not real stock. Graded vinyl, VG+ and above.",
  current: "shop",
  scripts: ["/js/catalog.js", "/js/shop.js"],
  main: `
    <div class="wrap page-head">
      <p class="eyebrow">Examples</p>
      <h1>The racks</h1>
      <p>These are example listings of well-known records in the styles we'll stock. They are not our copies. The prices and grades are examples. The covers are the real sleeves, shown here as examples, not copies we have.</p>
      ${filters}
      <p id="result-count" class="result-count" aria-live="polite">Showing 16 example listings.</p>
      <p id="added-status" class="visually-hidden" role="status"></p>
      <div id="shop-grid" class="listing-grid">
${cards}
      </div>
    </div>`,
});

page({
  file: "record/index.html",
  title: "Example record, Wine & Vinyl",
  description: "Example record page for the Wine & Vinyl sales preview. Not a real copy in stock.",
  current: "shop",
  scripts: ["/js/catalog.js", "/js/record.js"],
  main: `
    <div class="wrap page-head">
      <p id="added-status" class="visually-hidden" role="status"></p>
      <div id="product"></div>
    </div>`,
});

page({
  file: "basket/index.html",
  title: "Basket, Wine & Vinyl",
  description: "Preview basket for Wine & Vinyl. Stored in this browser only. No payment.",
  current: "basket",
  scripts: ["/js/catalog.js", "/js/basket.js"],
  main: `
    <div class="wrap page-head">
      <p class="eyebrow">Preview</p>
      <h1>Basket</h1>
      <p>You can't pay for anything here. This list stays in this browser, on this device.</p>
      <p id="added-status" class="visually-hidden" role="status"></p>
      <div id="basket-contents"></div>
    </div>`,
});

page({
  file: "sell/index.html",
  title: "Sell us your records, Wine & Vinyl",
  description: "Tell Wine & Vinyl about records you would like to sell. This form is a preview and does not send.",
  current: "sell",
  main: `
    <div class="wrap page-head prose">
      <p class="eyebrow">Preview</p>
      <h1>Sell us your records</h1>
      <p>We're a small shop in Somerset. Just the two of us. If your records are VG+ or better, and they're rock, indie, alternative, Britpop, soul or classic pop, tell us what you've got.</p>
      <p>This form does not send. Nobody gets it. It's here so you can see the page.</p>
      <form class="form-grid" data-preview-form data-preview-message="Preview only. Nothing was sent, and nobody received this.">
        <div>
          <label for="sell-name">Name</label>
          <input id="sell-name" name="name" autocomplete="name" required>
        </div>
        <div>
          <label for="sell-email">Email</label>
          <input id="sell-email" name="email" type="email" autocomplete="email" required>
        </div>
        <div>
          <label for="sell-records">What you have</label>
          <textarea id="sell-records" name="records" required placeholder="Artists, titles, formats"></textarea>
        </div>
        <div>
          <label for="sell-condition">Condition, in your own words</label>
          <textarea id="sell-condition" name="condition" placeholder="How they play, and how the sleeves look"></textarea>
        </div>
        <button class="button" type="submit">Send</button>
        <p class="form-note">Preview only. This form does not send.</p>
        <p class="form-result" data-preview-result hidden></p>
      </form>
    </div>`,
});

page({
  file: "about/index.html",
  title: "About and visit, Wine & Vinyl",
  description: "About Wine & Vinyl, a new independent second-hand record shop in Somerset. Address and hours coming soon.",
  current: "about",
  main: `
    <div class="wrap page-head prose">
      <p class="eyebrow">Somerset</p>
      <h1>About the shop</h1>
      <p>We're a couple starting a second-hand record shop in Somerset. We'll sell online and from a real shop.</p>
      <h2>What goes on the shelf</h2>
      <p>Vinyl at VG+ and above. Rock, indie, alternative, Britpop, soul and classic pop. We grade in a Goldmine style. VG+ is the floor: played and looked after, no skips, sleeve still in one piece. We don't sell anything below that.</p>
      <h2>Visiting</h2>
      <dl class="facts">
        <div><dt>Address</dt><dd>Shop address coming soon</dd></div>
        <div><dt>Opening hours</dt><dd>Opening hours coming soon</dd></div>
        <div><dt>Phone</dt><dd>Phone coming soon</dd></div>
      </dl>
      <div class="map-placeholder map-plain" style="margin-top:1rem">
        <div>
          <p class="hand">Map coming soon</p>
          <p>Somerset</p>
        </div>
      </div>
      <h2>This preview</h2>
      <p>The listings are examples, not our stock. Prices and grades are placeholders. The covers are the real sleeves, shown as examples, not copies we have. The sleeve images come from the Cover Art Archive. Logo options are on the <a href="/logos/">logos page</a>.</p>
    </div>`,
});

const fresh = [
  ["pour", "01", "01-pour", "Pour", "A record seen from above. The label is a glass of wine, and the groove is a pour."],
  ["bowl", "02", "02-bowl", "Bowl", "A wine glass whose bowl is a record."],
  ["seal", "03", "03-seal", "Seal", "A W and V monogram in a brass groove ring."],
];

const earlier = [
  ["glass", "01", "01-glass-and-groove", "Glass &amp; Groove", "A wine glass whose bowl is a spinning record."],
  ["vine", "02", "02-vine-label", "Vine Label", "A grapevine growing across the label of a record."],
  ["tonearm", "03", "03-bottle-tonearm", "Bottle Tonearm", "A wine bottle shaped into the tonearm, needle on the disc."],
  ["needle", "04", "04-needle-ampersand", "Needle Ampersand", "A hand-lettered wordmark whose ampersand drops like a needle."],
  ["stamp", "05", "05-cellar-stamp", "Cellar Stamp", "An imperfect ink stamp with a record pressed in the centre."],
  ["cork", "06", "06-cork-and-groove", "Cork &amp; Groove", "A wine cork seen end-on, the face cut as a record."],
];

function boxSize(file) {
  const svg = fs.readFileSync(path.join(root, "public/logos", file), "utf8");
  const match = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  const w = Number(match[1]);
  const h = Number(match[2]);
  return { w: Math.round(w * 2), h: Math.round(h * 2) };
}

const picker = [["chosen", "", "", "Chosen"], ...fresh, ...earlier].map(([id, , , name]) =>
  `<button type="button" data-pick="${id}" aria-pressed="false">${name}</button>`).join("\n            ");

const newOptions = fresh.map(([id, num, file, name, description]) => {
  const lock = boxSize(`new/${file}-lockup.svg`);
  const mark = boxSize(`new/${file}-mark.svg`);
  const plain = name.replaceAll("&amp;", "and");
  return `
      <section class="logo-option" id="${id}" aria-labelledby="${id}-title">
        <p class="eyebrow">${num}</p>
        <h3 id="${id}-title">${name}</h3>
        <p>${description}</p>
        <p><button type="button" class="button" data-pick="${id}">Use this logo</button></p>
        <p class="downloads">
          <a href="/public/logos/new/${file}-lockup.svg" download>Lockup SVG</a>
          <a href="/public/logos/new/${file}-mark.svg" download>Mark SVG</a>
          <a href="/public/logos/new/${file}-lockup.png" download>Lockup PNG</a>
          <a href="/public/logos/new/${file}-mark.png" download>Mark PNG</a>
        </p>
        <div class="stages stages-new">
          <figure class="stage stage-ink">
            <figcaption>Header lockup</figcaption>
            <img src="/public/logos/new/${file}-lockup.svg" alt="${plain} lockup" width="${lock.w}" height="${lock.h}">
          </figure>
          <figure class="stage stage-ink">
            <figcaption>Mark</figcaption>
            <img src="/public/logos/new/${file}-mark.svg" alt="${plain} mark" width="${mark.w}" height="${mark.h}">
          </figure>
        </div>
      </section>`;
}).join("\n");

const earlierOptions = earlier.map(([id, num, file, name, description]) => `
      <section class="logo-option" id="${id}" aria-labelledby="${id}-title">
        <p class="eyebrow">${num}</p>
        <h3 id="${id}-title">${name}</h3>
        <p>${description}</p>
        <p><button type="button" class="button" data-pick="${id}">Use this logo</button></p>
        <p class="downloads">
          <a href="/public/logos/${file}.svg" download>SVG</a>
          <a href="/public/logos/${file}.png" download>PNG</a>
        </p>
        <div class="stages">
          <figure class="stage stage-light">
            <figcaption>On paper</figcaption>
            <img src="/public/logos/${file}.svg" alt="${name.replaceAll("&amp;", "and")} logo" width="620" height="176">
          </figure>
          <figure class="stage stage-dark">
            <figcaption>On wine</figcaption>
            <div class="stage-art" data-logo-preview="${id}"></div>
          </figure>
        </div>
      </section>`).join("\n");

page({
  file: "logos/index.html",
  title: "Logo options, Wine & Vinyl",
  description: "The chosen Wine and Vinyl logo, plus earlier options. No existing shop logo was found.",
  current: "logos",
  scripts: ["/js/logos-page.js"],
  main: `
    <div class="wrap page-head">
      <p class="eyebrow">Marks</p>
      <h1>Logo options</h1>
      <p class="prose">We looked for a logo for this Somerset shop and didn't find one. wineandvinyl.co.uk is a holding page, not a shop site. Other businesses use similar names. The engraving below is the chosen logo. Pour, Bowl and Seal, and the six sketches under those, are still here to compare. Pick one and the header keeps it in this browser.</p>
      <div class="picker" role="group" aria-label="Header logo">
            ${picker}
      </div>
      <p id="logo-status" role="status"></p>
      <section class="logo-group" aria-labelledby="chosen-logo">
        <h2 id="chosen-logo">Chosen logo</h2>
        <p>Wine poured from the bottle into the grooves of a record, in a gold frame, with the wordmark underneath. This is the logo in the header and on the home page.</p>
        <p><button type="button" class="button" data-pick="chosen">Use this logo</button></p>
        <p class="downloads">
          <a href="/public/logos/chosen/wine-and-vinyl-engraved.webp" download>Original WebP</a>
          <a href="/public/logos/chosen/full-640.webp" download>Full logo WebP</a>
          <a href="/public/logos/chosen/mark-192.webp" download>Mark WebP</a>
          <a href="/public/logos/chosen/wordmark.svg" download>Wordmark SVG</a>
        </p>
        <figure class="stage stage-ink chosen-stage">
          <img src="/public/logos/chosen/full-480.webp" srcset="/public/logos/chosen/full-480.webp 480w, /public/logos/chosen/full-640.webp 640w" sizes="(min-width: 720px) 480px, 92vw" width="480" height="490" alt="Chosen Wine and Vinyl logo">
        </figure>
      </section>
      <section class="logo-group" aria-labelledby="new-options">
        <h2 id="new-options">New options</h2>
        ${newOptions}
      </section>
      <section class="logo-group" aria-labelledby="earlier-sketches">
        <h2 id="earlier-sketches">Earlier sketches</h2>
        ${earlierOptions}
      </section>
    </div>`,
});

page({
  file: "404.html",
  title: "Page not found, Wine & Vinyl",
  description: "That page is not part of the Wine & Vinyl preview.",
  current: "",
  main: `
    <div class="wrap page-head prose">
      <h1>We haven't got that page.</h1>
      <p>That address isn't part of this preview.</p>
      <p><a class="button" href="/">Back to the shop window</a></p>
    </div>`,
});
