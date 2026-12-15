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
  <meta name="theme-color" content="#6B1D2A">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/css/site.css">
</head>
<body>
  <a class="skip" href="#content">Skip to content</a>
  <div class="preview-bar">
    <div class="wrap"><p>Sales preview. Example listings only. Nothing here is for sale.</p></div>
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
  const published = html.replaceAll('href="/', `href="${SITE}/`).replaceAll('src="/', `src="${SITE}/`);
  fs.writeFileSync(dest, published);
  console.log("wrote", file);
}

const RULE = `<svg class="rule" viewBox="0 0 220 14" width="180" height="12" aria-hidden="true"><path d="M2 8 C 28 3, 46 12, 78 7 S 130 2, 168 9 S 200 12, 218 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;

const hero = `
    <section class="window wrap">
      <div class="sign">
        <p class="stamp">Example shop</p>
        <h1>We're a small shop in Somerset.</h1>
        ${RULE}
        <p>Just the two of us. Second-hand vinyl, from the shop and online.</p>
        <p>We only put out records at VG+ and above.</p>
        <p class="sign-links">
          <a class="button" href="/shop/">See the racks</a>
          <a class="button button-ghost" href="/sell/">Sell us records</a>
        </p>
      </div>
      <div class="sleeve-stack" aria-hidden="true">
        <div class="fake-sleeve wine"><span>Staff copy</span><strong>blank</strong></div>
        <div class="fake-sleeve ink"><span>New in</span><strong>empty</strong></div>
        <div class="fake-sleeve cream"><span>Example</span><strong>not stock</strong></div>
      </div>
    </section>
    <section class="wrap shelves" aria-labelledby="genres-heading">
      <h2 id="genres-heading">What we'll stock</h2>
      ${RULE}
      <ul class="genre-scatter">
        <li><a href="/shop/?genre=Rock">Rock</a></li>
        <li><a href="/shop/?genre=Indie">Indie</a></li>
        <li><a href="/shop/?genre=Alternative">Alternative</a></li>
        <li><a href="/shop/?genre=Britpop">Britpop</a></li>
        <li><a href="/shop/?genre=Soul">Soul</a></li>
        <li><a href="/shop/?genre=Classic%20pop">Classic pop</a></li>
      </ul>
    </section>
    <section class="pinboard wrap" aria-label="Notes from the shop">
      <article class="note note-pick">
        <p class="tape" aria-hidden="true"></p>
        <h2>Staff picks this week</h2>
        <p>Nothing on the shelf yet. When we open, this card will be a record one of us actually likes. For now it's blank.</p>
      </article>
      <article class="chalk">
        <h2>New in the racks</h2>
        <p>Crates are still empty. Example records are on the shop page so you can see the layout.</p>
        <p><a href="/shop/">Shop page</a></p>
      </article>
      <article class="note note-grade">
        <h2>How we grade</h2>
        <p>We only put out records at VG+ and above. We use a Goldmine-style scale, in our own words.</p>
        <p>Mint means unplayed. Near Mint has barely been handled and plays cleanly. Very Good Plus has been played and looked after. Light scuffs are fine. Ticks stay in the background and the record does not skip. The sleeve can have a bit of ring-wear or a small crease, and it should still be complete.</p>
        <p>Anything below that, we don't sell.</p>
      </article>
      <article class="note note-visit">
        <p class="tape" aria-hidden="true"></p>
        <h2>The shop</h2>
        <p>We're in Somerset. The address isn't up yet.</p>
        <dl class="facts">
          <div><dt>Address</dt><dd>Shop address coming soon</dd></div>
          <div><dt>Opening hours</dt><dd>Opening hours coming soon</dd></div>
          <div><dt>Phone</dt><dd>Phone coming soon</dd></div>
        </dl>
        <p><a href="/about/">A bit more about us</a></p>
      </article>
    </section>
    <section class="wrap list-note" aria-labelledby="list-heading">
      <h2 id="list-heading">Want a note when we've actually got records?</h2>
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
      <p class="stamp">Examples</p>
      <h1>The racks</h1>
      <p>These are example listings of well-known records in the styles we'll stock. They are not our copies. The prices are examples. The sleeves are stock cards we drew, not the real covers.</p>
      ${filters}
      <p id="result-count" class="result-count" aria-live="polite"></p>
      <p id="added-status" class="visually-hidden" role="status"></p>
      <div id="shop-grid" class="listing-grid"></div>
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
      <p class="stamp">Preview</p>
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
      <p class="stamp">Not sent</p>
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
      <p class="stamp">Somerset</p>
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
      <p>The listings are examples, not our stock. Prices, grades and the drawn sleeves are placeholders. Logo sketches are on the <a href="/logos/">logos page</a>.</p>
    </div>`,
});

const logos = [
  ["glass", "01", "01-glass-and-groove", "Glass &amp; Groove", "A wine glass whose bowl is a spinning record."],
  ["vine", "02", "02-vine-label", "Vine Label", "A grapevine growing across the label of a record."],
  ["tonearm", "03", "03-bottle-tonearm", "Bottle Tonearm", "A wine bottle shaped into the tonearm, needle on the disc."],
  ["needle", "04", "04-needle-ampersand", "Needle Ampersand", "A hand-lettered wordmark whose ampersand drops like a needle."],
  ["stamp", "05", "05-cellar-stamp", "Cellar Stamp", "An imperfect ink stamp with a record pressed in the centre."],
  ["cork", "06", "06-cork-and-groove", "Cork &amp; Groove", "A wine cork seen end-on, the face cut as a record."],
];

const picker = logos.map(([id, , , name]) =>
  `<button type="button" data-pick="${id}" aria-pressed="false">${name}</button>`).join("\n            ");

const options = logos.map(([id, num, file, name, description]) => `
      <section class="logo-option" id="${id}" aria-labelledby="${id}-title">
        <p class="stamp">${num}</p>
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
  title: "Logo ideas, Wine & Vinyl",
  description: "Six original hand-drawn logo proposals for Wine & Vinyl. No existing shop logo was found.",
  current: "logos",
  scripts: ["/js/logos-page.js"],
  main: `
    <div class="wrap page-head">
      <p class="stamp">Sketches</p>
      <h1>Six tries at a logo</h1>
      <p class="prose">We looked for a logo for this Somerset shop and didn't find one. wineandvinyl.co.uk is a holding page, not a shop site. Other businesses use similar names. These six are sketches for this preview. Pick one and the header keeps it in this browser.</p>
      <div class="picker" role="group" aria-label="Header logo">
            ${picker}
      </div>
      <p id="logo-status" role="status"></p>
      ${options}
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
