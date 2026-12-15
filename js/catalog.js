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
    { id: "oasis-morning-glory", artist: "Oasis", title: "(What's the Story) Morning Glory?", year: 1995, genre: "Britpop", format: "LP", media: "NM", sleeve: "VG+", price: 32, art: { jacket: "#6E2230", ink: "#F6F1E8", accent: "#E4C98A", label: "#F4EBDD", hole: "#7A2432", motif: "bands" } },
    { id: "blur-parklife", artist: "Blur", title: "Parklife", year: 1994, genre: "Britpop", format: "LP", media: "NM", sleeve: "NM", price: 26, art: { jacket: "#3C1219", ink: "#F6F1E8", accent: "#C46A55", label: "#F4EBDD", hole: "#7A2432", motif: "circle" } },
    { id: "pulp-different-class", artist: "Pulp", title: "Different Class", year: 1995, genre: "Britpop", format: "LP", media: "VG+", sleeve: "VG+", price: 24, art: { jacket: "#F3E6D4", ink: "#6E2230", accent: "#1C1214", label: "#F4EBDD", hole: "#7A2432", motif: "split" } },
    { id: "smiths-queen-is-dead", artist: "The Smiths", title: "The Queen Is Dead", year: 1986, genre: "Indie", format: "LP", media: "NM", sleeve: "VG+", price: 36, art: { jacket: "#1C1214", ink: "#F6F1E8", accent: "#7A2432", label: "#F4EBDD", hole: "#7A2432", motif: "blocks" } },
    { id: "stone-roses", artist: "The Stone Roses", title: "The Stone Roses", year: 1989, genre: "Indie", format: "LP", media: "VG+", sleeve: "VG+", price: 40, art: { jacket: "#8C4A38", ink: "#F6F1E8", accent: "#1C1214", label: "#F4EBDD", hole: "#7A2432", motif: "window" } },
    { id: "smiths-this-charming-man", artist: "The Smiths", title: "This Charming Man", year: 1983, genre: "Indie", format: "12\"", media: "NM", sleeve: "VG+", price: 22, art: { jacket: "#F7F1E6", ink: "#1C1214", accent: "#6E2230", label: "#F4EBDD", hole: "#7A2432", motif: "arc" } },
    { id: "radiohead-ok-computer", artist: "Radiohead", title: "OK Computer", year: 1997, genre: "Alternative", format: "LP", media: "NM", sleeve: "NM", price: 45, art: { jacket: "#24312E", ink: "#F6F1E8", accent: "#E4C98A", label: "#F4EBDD", hole: "#7A2432", motif: "dots" } },
    { id: "pixies-doolittle", artist: "Pixies", title: "Doolittle", year: 1989, genre: "Alternative", format: "LP", media: "VG+", sleeve: "VG+", price: 30, art: { jacket: "#6E2230", ink: "#F6F1E8", accent: "#1C1214", label: "#F4EBDD", hole: "#7A2432", motif: "steps" } },
    { id: "cure-just-like-heaven", artist: "The Cure", title: "Just Like Heaven", year: 1987, genre: "Alternative", format: "12\"", media: "NM", sleeve: "VG+", price: 18, art: { jacket: "#141414", ink: "#E4C98A", accent: "#7A2432", label: "#F4EBDD", hole: "#7A2432", motif: "circle" } },
    { id: "stones-paint-it-black", artist: "The Rolling Stones", title: "Paint It, Black", year: 1966, genre: "Rock", format: "7\"", media: "NM", sleeve: "VG+", price: 14, art: { jacket: "#F4EBDD", ink: "#1C1214", accent: "#6E2230", label: "#F4EBDD", hole: "#7A2432", motif: "bands" } },
    { id: "marvin-whats-going-on", artist: "Marvin Gaye", title: "What's Going On", year: 1971, genre: "Soul", format: "LP", media: "NM", sleeve: "VG+", price: 38, art: { jacket: "#4A1520", ink: "#E4C98A", accent: "#F6F1E8", label: "#F4EBDD", hole: "#7A2432", motif: "split" } },
    { id: "aretha-never-loved", artist: "Aretha Franklin", title: "I Never Loved a Man the Way I Love You", year: 1967, genre: "Soul", format: "LP", media: "VG+", sleeve: "VG+", price: 27, art: { jacket: "#8C4A38", ink: "#F6F1E8", accent: "#1C1214", label: "#F4EBDD", hole: "#7A2432", motif: "dots" } },
    { id: "al-green-lets-stay", artist: "Al Green", title: "Let's Stay Together", year: 1971, genre: "Soul", format: "7\"", media: "M", sleeve: "NM", price: 18, art: { jacket: "#F7F1E6", ink: "#6E2230", accent: "#C4A574", label: "#F4EBDD", hole: "#7A2432", motif: "window" } },
    { id: "fleetwood-rumours", artist: "Fleetwood Mac", title: "Rumours", year: 1977, genre: "Classic pop", format: "LP", media: "NM", sleeve: "VG+", price: 34, art: { jacket: "#3C1219", ink: "#F6F1E8", accent: "#E4C98A", label: "#F4EBDD", hole: "#7A2432", motif: "arc" } },
    { id: "beatles-abbey-road", artist: "The Beatles", title: "Abbey Road", year: 1969, genre: "Classic pop", format: "LP", media: "VG+", sleeve: "NM", price: 30, art: { jacket: "#F3E6D4", ink: "#1C1214", accent: "#6E2230", label: "#F4EBDD", hole: "#7A2432", motif: "steps" } },
    { id: "floyd-dark-side", artist: "Pink Floyd", title: "The Dark Side of the Moon", year: 1973, genre: "Rock", format: "LP", media: "VG+", sleeve: "NM", price: 42, art: { jacket: "#1A1214", ink: "#F6F1E8", accent: "#7A2432", label: "#F4EBDD", hole: "#7A2432", motif: "blocks" } }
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

  function motif(art) {
    var ink = art.ink;
    var accent = art.accent;
    if (art.motif === "bands") {
      return '<rect x="20" y="46" width="108" height="14" fill="' + ink + '"/><rect x="20" y="74" width="86" height="8" fill="' + accent + '"/><rect x="20" y="98" width="116" height="14" fill="' + ink + '"/><rect x="20" y="128" width="64" height="8" fill="' + accent + '"/>';
    }
    if (art.motif === "circle") {
      return '<circle cx="74" cy="98" r="40" fill="none" stroke="' + ink + '" stroke-width="11"/><circle cx="74" cy="98" r="11" fill="' + accent + '"/>';
    }
    if (art.motif === "split") {
      return '<path d="M20 16 L118 16 L20 184 Z" fill="' + ink + '"/><circle cx="86" cy="64" r="14" fill="' + accent + '"/>';
    }
    if (art.motif === "blocks") {
      return '<rect x="32" y="40" width="44" height="62" fill="' + ink + '"/><rect x="84" y="78" width="38" height="70" fill="' + accent + '"/>';
    }
    if (art.motif === "window") {
      return '<rect x="40" y="42" width="70" height="92" fill="none" stroke="' + ink + '" stroke-width="8"/><rect x="52" y="54" width="46" height="26" fill="' + accent + '"/>';
    }
    if (art.motif === "arc") {
      return '<path d="M30 150 C 48 96, 96 92, 132 146" fill="none" stroke="' + ink + '" stroke-width="12" stroke-linecap="round"/><circle cx="78" cy="72" r="14" fill="' + accent + '"/>';
    }
    if (art.motif === "dots") {
      return '<circle cx="50" cy="58" r="14" fill="' + ink + '"/><circle cx="90" cy="96" r="18" fill="' + accent + '"/><circle cx="58" cy="128" r="9" fill="' + ink + '"/>';
    }
    return '<rect x="30" y="118" width="26" height="48" fill="' + ink + '"/><rect x="62" y="90" width="26" height="76" fill="' + accent + '"/><rect x="94" y="62" width="26" height="104" fill="' + ink + '"/>';
  }

  function sleeve(item) {
    var art = item.art;
    return '<svg class="sleeve-svg" viewBox="0 0 220 200" aria-hidden="true" focusable="false">' +
      '<rect x="18" y="16" width="136" height="168" fill="' + art.jacket + '"/>' +
      motif(art) +
      '<circle cx="158" cy="100" r="66" fill="#141414"/>' +
      '<circle cx="158" cy="100" r="66.5" fill="none" stroke="#1C1214" stroke-width="1.6"/>' +
      '<circle cx="158" cy="100" r="50" fill="none" stroke="#C4BDB4" stroke-width="1.2"/>' +
      '<circle cx="158" cy="100" r="36" fill="none" stroke="#C4BDB4" stroke-width="1"/>' +
      '<circle cx="158" cy="100" r="20" fill="' + art.label + '"/>' +
      '<circle cx="158" cy="100" r="5" fill="' + art.hole + '"/>' +
      "</svg>";
  }

  function grades(item) {
    return "Media <abbr title=\"" + esc(GRADES[item.media].name) + "\">" + esc(item.media) + "</abbr> · Sleeve <abbr title=\"" + esc(GRADES[item.sleeve].name) + "\">" + esc(item.sleeve) + "</abbr>";
  }

  var BASE = "/wineandvinyl-preview";

  function cardHTML(item) {
    return '<article class="listing">' +
      '<a class="listing-link" href="' + BASE + '/record/?id=' + encodeURIComponent(item.id) + '">' +
      '<div class="sleeve">' + sleeve(item) + "</div>" +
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
      '<div class="sleeve sleeve-large">' + sleeve(item) + "</div>" +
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
