(function () {
  var GRADES = {
    M: {
      name: "Mint",
      text: "Unplayed, with nothing to mark it. A Mint record still looks as it did when it was pressed."
    },
    NM: {
      name: "Near Mint",
      text: "Barely handled. It plays cleanly, without crackle sitting in the way of the music, and the surface shows only the lightest signs of use."
    },
    "VG+": {
      name: "Very Good Plus",
      text: "Played, and looked after. Light scuffs are fine. Any ticks stay in the background and the record does not skip. A VG+ sleeve can have mild ring-wear or a small crease and should still be complete and solid."
    }
  };

  var LISTINGS = [
    { id: "oasis-morning-glory", artist: "Oasis", title: "(What's the Story) Morning Glory?", year: 1995, genre: "Britpop", format: "LP", media: "NM", sleeve: "VG+", price: 32 },
    { id: "blur-parklife", artist: "Blur", title: "Parklife", year: 1994, genre: "Britpop", format: "LP", media: "NM", sleeve: "NM", price: 26 },
    { id: "pulp-different-class", artist: "Pulp", title: "Different Class", year: 1995, genre: "Britpop", format: "LP", media: "VG+", sleeve: "VG+", price: 24 },
    { id: "smiths-queen-is-dead", artist: "The Smiths", title: "The Queen Is Dead", year: 1986, genre: "Indie", format: "LP", media: "NM", sleeve: "VG+", price: 36 },
    { id: "stone-roses", artist: "The Stone Roses", title: "The Stone Roses", year: 1989, genre: "Indie", format: "LP", media: "VG+", sleeve: "VG+", price: 40 },
    { id: "smiths-this-charming-man", artist: "The Smiths", title: "This Charming Man", year: 1983, genre: "Indie", format: "12\"", media: "NM", sleeve: "VG+", price: 22 },
    { id: "radiohead-ok-computer", artist: "Radiohead", title: "OK Computer", year: 1997, genre: "Alternative", format: "LP", media: "NM", sleeve: "NM", price: 45 },
    { id: "pixies-doolittle", artist: "Pixies", title: "Doolittle", year: 1989, genre: "Alternative", format: "LP", media: "VG+", sleeve: "VG+", price: 30 },
    { id: "cure-just-like-heaven", artist: "The Cure", title: "Just Like Heaven", year: 1987, genre: "Alternative", format: "12\"", media: "NM", sleeve: "VG+", price: 18 },
    { id: "stones-paint-it-black", artist: "The Rolling Stones", title: "Paint It, Black", year: 1966, genre: "Rock", format: "7\"", media: "NM", sleeve: "VG+", price: 14 },
    { id: "marvin-whats-going-on", artist: "Marvin Gaye", title: "What's Going On", year: 1971, genre: "Soul", format: "LP", media: "NM", sleeve: "VG+", price: 38 },
    { id: "aretha-never-loved", artist: "Aretha Franklin", title: "I Never Loved a Man the Way I Love You", year: 1967, genre: "Soul", format: "LP", media: "VG+", sleeve: "VG+", price: 27 },
    { id: "al-green-lets-stay", artist: "Al Green", title: "Let's Stay Together", year: 1971, genre: "Soul", format: "7\"", media: "M", sleeve: "NM", price: 18 },
    { id: "fleetwood-rumours", artist: "Fleetwood Mac", title: "Rumours", year: 1977, genre: "Classic pop", format: "LP", media: "NM", sleeve: "VG+", price: 34 },
    { id: "beatles-abbey-road", artist: "The Beatles", title: "Abbey Road", year: 1969, genre: "Classic pop", format: "LP", media: "VG+", sleeve: "NM", price: 30 },
    { id: "floyd-dark-side", artist: "Pink Floyd", title: "The Dark Side of the Moon", year: 1973, genre: "Rock", format: "LP", media: "VG+", sleeve: "NM", price: 42 }
  ];

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function money(amount) {
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "GBP",
      maximumFractionDigits: 0
    }).format(amount);
  }

  function find(id) {
    for (var i = 0; i < LISTINGS.length; i++) {
      if (LISTINGS[i].id === id) return LISTINGS[i];
    }
    return null;
  }

  var BASE = "/wineandvinyl-preview";

  function coverImg(item, opts) {
    opts = opts || {};
    var size = opts.large ? "500" : "300";
    var file = BASE + "/public/covers/" + item.id;
    var src = file + "-" + size + ".webp";
    var srcset = file + "-300.webp 300w, " + file + "-500.webp 500w";
    var sizes = opts.sizes || (opts.large ? "(min-width: 960px) 320px, 88vw" : "(min-width: 960px) 240px, 86vw");
    var alt = opts.alt == null ? "" : opts.alt;
    return '<img class="cover" src="' + src + '" srcset="' + srcset + '" sizes="' + esc(sizes) + '" width="' + size + '" height="' + size + '" alt="' + esc(alt) + '" loading="' + (opts.eager ? "eager" : "lazy") + '" decoding="async">';
  }

  function sleeve(item) {
    return coverImg(item, { sizes: "72px" });
  }

  function grades(item) {
    return "Media <abbr title=\"" + esc(GRADES[item.media].name) + "\">" + esc(item.media) + "</abbr> · Sleeve <abbr title=\"" + esc(GRADES[item.sleeve].name) + "\">" + esc(item.sleeve) + "</abbr>";
  }

  function cardHTML(item) {
    return '<article class="listing">' +
      '<a class="listing-link" href="' + BASE + '/record/?id=' + encodeURIComponent(item.id) + '">' +
      '<div class="sleeve">' + coverImg(item) + "</div>" +
      '<p class="flag">Example listing</p>' +
      '<p class="artist">' + esc(item.artist) + "</p>" +
      "<h2>" + esc(item.title) + "</h2>" +
      '<p class="meta">' + esc(item.format) + " · " + item.year + " · " + esc(item.genre) + "</p>" +
      '<p class="grades">' + grades(item) + "</p>" +
      "</a>" +
      '<p class="price"><span>Example price</span> <strong>' + money(item.price) + "</strong></p>" +
      '<button type="button" data-add="' + esc(item.id) + '">Add to basket</button>' +
      "</article>";
  }

  function productHTML(item, missing) {
    var banner = missing
      ? '<p class="callout">That example is not in this preview. Here is another example record instead.</p>'
      : "";
    return banner +
      '<div class="product">' +
      '<div class="sleeve sleeve-large">' + coverImg(item, { large: true, eager: true }) + "</div>" +
      "<div>" +
      '<p class="flag">Example listing</p>' +
      '<p class="kicker">' + esc(item.artist) + "</p>" +
      "<h1>" + esc(item.title) + "</h1>" +
      '<p class="meta">' + esc(item.format) + " · " + item.year + " · " + esc(item.genre) + "</p>" +
      '<p class="grades">' + grades(item) + "</p>" +
      '<p class="price price-large"><span>Example price</span> <strong>' + money(item.price) + "</strong></p>" +
      '<p class="stock-note">Not a real copy in stock. Prices and grades on this preview are examples.</p>' +
      '<button type="button" class="button" data-add="' + esc(item.id) + '">Add to basket</button>' +
      '<div class="notes"><p><strong>Example grading notes.</strong> This is not a description of a real copy.</p>' +
      "<p><strong>Media " + esc(item.media) + " (" + esc(GRADES[item.media].name) + ").</strong> " + esc(GRADES[item.media].text) + "</p>" +
      "<p><strong>Sleeve " + esc(item.sleeve) + " (" + esc(GRADES[item.sleeve].name) + ").</strong> " + esc(GRADES[item.sleeve].text) + "</p></div>" +
      '<p><a href="' + BASE + '/shop/">Back to the shop</a></p>' +
      "</div></div>";
  }

  function readBasket() {
    try {
      var parsed = JSON.parse(localStorage.getItem("wv-basket") || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function writeBasket(items) {
    localStorage.setItem("wv-basket", JSON.stringify(items));
    document.dispatchEvent(new CustomEvent("wv-basket"));
  }

  function addToBasket(id) {
    var items = readBasket();
    var found = null;
    for (var i = 0; i < items.length; i++) {
      if (items[i].id === id) found = items[i];
    }
    if (found) found.qty = Math.min(9, found.qty + 1);
    else items.push({ id: id, qty: 1 });
    writeBasket(items);
  }

  function setQty(id, qty) {
    var items = readBasket().map(function (item) {
      if (item.id === id) return { id: id, qty: qty };
      return item;
    }).filter(function (item) { return item.qty > 0; });
    writeBasket(items);
  }

  window.WV = {
    GRADES: GRADES,
    LISTINGS: LISTINGS,
    esc: esc,
    money: money,
    find: find,
    cardHTML: cardHTML,
    productHTML: productHTML,
    sleeve: sleeve,
    base: BASE,
    readBasket: readBasket,
    addToBasket: addToBasket,
    setQty: setQty
  };
})();
