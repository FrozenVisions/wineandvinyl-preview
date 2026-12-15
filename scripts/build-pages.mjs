import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const SITE = "/wineandvinyl-preview";

const navItems = [
  ["shop", "/shop/", "Shop"],
  ["sell", "/sell/", "Sell"],
  ["about", "/about/", "Visit"],
  ["logos", "/logos/", "Logos"],
];

function page({ file, title, description, current, main, scripts = [] }) {
  const nav = navItems.map(([id, href, label]) =>
    `<a href="${href}"${current === id ? ' aria-current="page"' : ""}>${label}</a>`).join("\n          ");
  const scriptTags = ["/js/brand.js", ...scripts, "/js/site.js"]
    .map((src) => `  <script src="${src}"></script>`)
    .join("\n");
  const html = `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="theme-color" content="#3C1219">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/css/site.css">
</head>
<body>
  <a class="skip" href="#content">Skip to content</a>
  <div class="preview-bar">
    <div class="wrap"><p>Sales preview · example listings only, nothing here is for sale</p></div>
  </div>
  <header class="site-header">
    <div class="wrap header-row">
      <a class="brand" href="/" aria-label="Wine and Vinyl, home">
        <span class="brand-logo" data-logo-mount><span class="brand-fallback">Wine &amp; Vinyl</span></span>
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
        <p>Independent second-hand records in Somerset.</p>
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
  const published = html.replaceAll('href="/', `href="${SITE}/`).replaceAll('src="/', `src="${SITE}/`);
  fs.writeFileSync(dest, published);
  console.log("wrote", file);
}

const hero = `
    <section class="wrap hero">
      <div>
        <p class="kicker">Somerset · second-hand vinyl</p>
        <h1>Wine &amp; Vinyl</h1>
        <svg class="squiggle" viewBox="0 0 180 16" width="150" height="14" aria-hidden="true">
          <path d="M2 10 C 24 2, 40 15, 62 8 S 104 1, 132 9 S 162 15, 178 5" fill="none" stroke="#6E2230" stroke-width="2.6" stroke-linecap="round"/>
        </svg>
        <p class="deck">A new independent second-hand record shop in Somerset, started by a couple. Graded vinyl, VG+ and above, online and from the shop.</p>
        <div class="hero-actions">
          <a class="button" href="/shop/">Browse the shop</a>
          <a class="button button-ghost" href="/sell/">Sell us your records</a>
        </div>
        <p class="muted">Rock, indie, alternative, Britpop, soul and classic pop. The shop page uses example listings while real stock is still to come.</p>
      </div>
      <svg class="hero-art" viewBox="0 0 420 460" role="img" aria-label="A wine glass whose bowl is a vinyl record">
        <g transform="rotate(-8 120 230)">
          <rect x="36" y="118" width="148" height="198" fill="#6E2230"/>
        </g>
        <g transform="rotate(5 170 220)">
          <rect x="86" y="92" width="154" height="208" fill="#FBF7F1" stroke="#1C1214" stroke-width="3"/>
          <rect x="104" y="128" width="92" height="14" fill="#1C1214"/>
          <rect x="104" y="156" width="58" height="8" fill="#6E2230"/>
        </g>
        <g class="hero-disc">
          <circle cx="268" cy="214" r="108" fill="#141414"/>
          <circle cx="268" cy="214" r="109" fill="none" stroke="#1C1214" stroke-width="3"/>
          <circle cx="268" cy="214" r="82" fill="none" stroke="#C4BDB4" stroke-width="2"/>
          <circle cx="268" cy="214" r="60" fill="none" stroke="#C4BDB4" stroke-width="1.6"/>
          <circle cx="268" cy="214" r="30" fill="#F4EBDD"/>
          <circle cx="268" cy="214" r="8" fill="#7A2432"/>
          <path d="M214 176 C 236 150, 258 148, 286 176" fill="none" stroke="#F7F1E8" stroke-width="3" stroke-linecap="round"/>
        </g>
        <path d="M266 322 C 274 352, 256 386, 268 412" fill="none" stroke="#1C1214" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="270" cy="424" rx="58" ry="13" fill="#1C1214"/>
      </svg>
    </section>
    <section class="wrap section" aria-labelledby="genres-heading">
      <h2 id="genres-heading">Shop by genre</h2>
      <p class="section-intro">Six shelves. The same rule on each: VG+ and above.</p>
      <div class="genre-grid">
        <a class="genre-tile" href="/shop/?genre=Rock"><span>Shop</span><strong>Rock</strong></a>
        <a class="genre-tile" href="/shop/?genre=Indie"><span>Shop</span><strong>Indie</strong></a>
        <a class="genre-tile" href="/shop/?genre=Alternative"><span>Shop</span><strong>Alternative</strong></a>
        <a class="genre-tile" href="/shop/?genre=Britpop"><span>Shop</span><strong>Britpop</strong></a>
        <a class="genre-tile" href="/shop/?genre=Soul"><span>Shop</span><strong>Soul</strong></a>
        <a class="genre-tile" href="/shop/?genre=Classic%20pop"><span>Shop</span><strong>Classic pop</strong></a>
      </div>
    </section>
    <section class="band" aria-labelledby="grading-heading">
      <div class="wrap band-pad">
        <h2 id="grading-heading">Why our grading</h2>
        <p class="section-intro">Wine &amp; Vinyl only shelves records at VG+ and above, using a Goldmine-style scale. The short version:</p>
        <div class="grade-grid">
          <article class="grade-card">
            <p class="mark">M</p>
            <h3>Mint</h3>
            <p>Unplayed, with nothing to mark it. It still looks as it did when it was pressed.</p>
          </article>
          <article class="grade-card">
            <p class="mark">NM</p>
            <h3>Near Mint</h3>
            <p>Barely handled. It plays cleanly, and the surface shows only the lightest signs of use.</p>
          </article>
          <article class="grade-card">
            <p class="mark">VG+</p>
            <h3>Very Good Plus</h3>
            <p>Played, and looked after. Light scuffs are fine. Any ticks stay in the background and the record does not skip. The sleeve can have mild ring-wear or a small crease and should still be solid.</p>
            <p class="floor">The shop floor</p>
          </article>
        </div>
      </div>
    </section>
    <section class="visit-band" aria-labelledby="visit-heading">
      <div class="wrap band-pad visit-layout">
        <div>
          <h2 id="visit-heading">Visit the shop in Somerset</h2>
          <p>A physical shop, as well as online. The address, hours and phone are not set yet.</p>
          <dl class="facts">
            <div><dt>Address</dt><dd>Shop address coming soon</dd></div>
            <div><dt>Opening hours</dt><dd>Opening hours coming soon</dd></div>
            <div><dt>Phone</dt><dd>Phone coming soon</dd></div>
          </dl>
          <p><a href="/about/">About the shop</a></p>
        </div>
        <div class="map-placeholder">
          <div>
            <p class="hand">Map coming soon</p>
            <p>Somerset</p>
          </div>
        </div>
      </div>
    </section>
    <section class="wrap section" aria-labelledby="list-heading">
      <h2 id="list-heading">Hear when the shop opens its crates</h2>
      <p class="section-intro">Leave an email for news of real stock. This signup is part of the preview and does not send.</p>
      <form data-preview-form data-preview-message="Preview only. This signup does not send.">
        <div class="signup">
          <div>
            <label for="list-email">Email address</label>
            <input id="list-email" name="email" type="email" autocomplete="email" required>
          </div>
          <button class="button" type="submit">Join the list</button>
        </div>
        <p class="form-note">Preview only. This form does not send.</p>
        <p class="form-result" data-preview-result hidden></p>
      </form>
    </section>`;

page({
  file: "index.html",
  title: "Wine & Vinyl — second-hand records in Somerset",
  description: "Sales preview for Wine & Vinyl, a new independent second-hand record shop in Somerset. Example listings only.",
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
  title: "Shop — Wine & Vinyl",
  description: "Example listings for Wine & Vinyl. Not real stock. Graded vinyl, VG+ and above.",
  current: "shop",
  scripts: ["/js/catalog.js", "/js/shop.js"],
  main: `
    <div class="wrap page-head">
      <p class="kicker">Preview shop</p>
      <h1>Example listings</h1>
      <p>These are well-known records in the genres Wine &amp; Vinyl will stock. They are not copies for sale, the sleeve art is a placeholder, and the prices are examples.</p>
      ${filters}
      <p id="result-count" class="result-count" aria-live="polite"></p>
      <p id="added-status" class="visually-hidden" role="status"></p>
      <div id="shop-grid" class="listing-grid"></div>
    </div>`,
});

page({
  file: "record/index.html",
  title: "Example record — Wine & Vinyl",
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
  title: "Basket — Wine & Vinyl",
  description: "Preview basket for Wine & Vinyl. Stored in this browser only. No payment.",
  current: "basket",
  scripts: ["/js/catalog.js", "/js/basket.js"],
  main: `
    <div class="wrap page-head">
      <p class="kicker">Preview only</p>
      <h1>Basket</h1>
      <p>Nothing here can be paid for. The list stays in this browser, on this device.</p>
      <p id="added-status" class="visually-hidden" role="status"></p>
      <div id="basket-contents"></div>
    </div>`,
});

page({
  file: "sell/index.html",
  title: "Sell us your records — Wine & Vinyl",
  description: "Tell Wine & Vinyl about records you would like to sell. This form is a preview and does not send.",
  current: "sell",
  main: `
    <div class="wrap page-head prose">
      <p class="kicker">From your shelves</p>
      <h1>Sell us your records</h1>
      <p>Wine &amp; Vinyl is a new shop for graded second-hand vinyl: rock, indie, alternative, Britpop, soul and classic pop, at VG+ and above. If you have records in that world, send a note.</p>
      <p>This form is a preview. It does not send anything, and nobody receives it.</p>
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
  title: "About and visit — Wine & Vinyl",
  description: "About Wine & Vinyl, a new independent second-hand record shop in Somerset. Address and hours coming soon.",
  current: "about",
  main: `
    <div class="wrap page-head prose">
      <p class="kicker">Somerset</p>
      <h1>About &amp; visit</h1>
      <p>Wine &amp; Vinyl is a new independent second-hand record shop in Somerset, started by a couple. It will sell online and from a physical shop.</p>
      <h2>On the shelves</h2>
      <p>Graded vinyl, VG+ and above only, in rock, indie, alternative, Britpop, soul and classic pop. Grading follows a Goldmine-style scale. The shop floor is Very Good Plus: played and looked after, with no skips, and sleeves that are still solid.</p>
      <h2>Visit</h2>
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
      <p>The listings are examples, not stock. Prices, grades and sleeve art are placeholders. Logo ideas for the shop are on the <a href="/logos/">logos page</a>.</p>
    </div>`,
});

const logos = [
  ["glass", "01", "01-glass-and-groove", "Glass &amp; Groove", "A wine glass whose bowl is a spinning record."],
  ["vine", "02", "02-vine-label", "Vine Label", "A grapevine growing across the label of a record."],
  ["tonearm", "03", "03-bottle-tonearm", "Bottle Tonearm", "A wine bottle shaped into the tonearm, needle on the disc."],
  ["needle", "04", "04-needle-ampersand", "Needle Ampersand", "A script wordmark whose ampersand drops like a needle."],
  ["stamp", "05", "05-cellar-stamp", "Cellar Stamp", "An imperfect ink stamp with a record pressed in the centre."],
  ["cork", "06", "06-cork-and-groove", "Cork &amp; Groove", "A wine cork seen end-on, the face cut as a record."],
];

const picker = logos.map(([id, , , name]) =>
  `<button type="button" data-pick="${id}" aria-pressed="false">${name}</button>`).join("\n            ");

const options = logos.map(([id, num, file, name, description]) => `
      <section class="logo-option" id="${id}" aria-labelledby="${id}-title">
        <p class="kicker">${num}</p>
        <h2 id="${id}-title">${name}</h2>
        <p>${description}</p>
        <p><button type="button" class="button" data-pick="${id}">Use this logo</button></p>
        <p class="downloads">
          <a href="/public/logos/${file}.svg" download>SVG</a>
          <a href="/public/logos/${file}.png" download>PNG</a>
        </p>
        <div class="stages">
          <figure class="stage stage-light">
            <figcaption>On paper</figcaption>
            <div class="stage-art" data-logo-preview="${id}">
              <img src="/public/logos/${file}.svg" alt="">
            </div>
          </figure>
          <figure class="stage stage-dark">
            <figcaption>On wine</figcaption>
            <div class="stage-art" data-logo-preview="${id}"></div>
          </figure>
        </div>
      </section>`).join("\n");

page({
  file: "logos/index.html",
  title: "Logo ideas — Wine & Vinyl",
  description: "Six original hand-drawn logo proposals for Wine & Vinyl. No existing shop logo was found.",
  current: "logos",
  scripts: ["/js/logos-page.js"],
  main: `
    <div class="wrap page-head">
      <p class="kicker">For the header</p>
      <h1>Logo ideas</h1>
      <p class="prose">No existing logo was found for this Somerset shop. wineandvinyl.co.uk currently shows a host holding page, not a shop site, and similar names elsewhere belong to other businesses. These six marks are original proposals for this preview. Pick one and the header keeps it in this browser.</p>
      <div class="picker" role="group" aria-label="Header logo">
            ${picker}
      </div>
      <p id="logo-status" role="status"></p>
      ${options}
    </div>`,
});

page({
  file: "404.html",
  title: "Page not found — Wine & Vinyl",
  description: "That page is not part of the Wine & Vinyl preview.",
  current: "",
  main: `
    <div class="wrap page-head prose">
      <h1>Page not found</h1>
      <p>That address is not part of this preview.</p>
      <p><a class="button" href="/">Back to Wine &amp; Vinyl</a></p>
    </div>`,
});
