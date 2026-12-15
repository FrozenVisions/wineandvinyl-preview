/* Header logo picker. SVGs stay in public/logos so the home page does not inline all six. */
(function () {
  var KEY = "wv-logo";
  var BASE = "/wineandvinyl-preview";
  var ORDER = ["glass", "vine", "tonearm", "needle", "stamp", "cork"];
  var FILES = {
    glass: "01-glass-and-groove",
    vine: "02-vine-label",
    tonearm: "03-bottle-tonearm",
    needle: "04-needle-ampersand",
    stamp: "05-cellar-stamp",
    cork: "06-cork-and-groove"
  };
  var META = {
    glass: { id: "glass", file: "01-glass-and-groove", name: "Glass & Groove", description: "A wine glass whose bowl is a spinning record." },
    vine: { id: "vine", file: "02-vine-label", name: "Vine Label", description: "A grapevine growing across the label of a record." },
    tonearm: { id: "tonearm", file: "03-bottle-tonearm", name: "Bottle Tonearm", description: "A wine bottle shaped into the tonearm, needle on the disc." },
    needle: { id: "needle", file: "04-needle-ampersand", name: "Needle Ampersand", description: "A hand-lettered wordmark whose ampersand drops like a needle." },
    stamp: { id: "stamp", file: "05-cellar-stamp", name: "Cellar Stamp", description: "An imperfect ink stamp with a record pressed in the centre." },
    cork: { id: "cork", file: "06-cork-and-groove", name: "Cork & Groove", description: "A wine cork seen end-on, the face cut as a record." }
  };
  function current() {
    try {
      var id = localStorage.getItem(KEY);
      if (id && FILES[id]) return id;
    } catch (e) {}
    return "glass";
  }
  function src(id) {
    return BASE + "/public/logos/" + FILES[id] + ".svg";
  }
  function mount(scope) {
    var root = scope || document;
    var url = src(current());
    root.querySelectorAll("[data-logo-img]").forEach(function (img) {
      if (img.getAttribute("src") !== url) img.setAttribute("src", url);
    });
  }
  function apply(id) {
    if (!FILES[id]) return;
    try { localStorage.setItem(KEY, id); } catch (e) {}
    mount(document);
    document.dispatchEvent(new CustomEvent("wv-logo", { detail: { id: id } }));
  }
  window.WineVinylBrand = {
    order: ORDER,
    meta: META,
    files: FILES,
    base: BASE,
    current: current,
    mount: mount,
    apply: apply
  };
})();
