/* Header mark. The Pour lockup is inlined. Other choices load on demand. */
(function () {
  var KEY = "wv-mark";
  var BASE = "/wineandvinyl-preview";
  var ORDER = ["pour", "bowl", "seal", "glass", "vine", "tonearm", "needle", "stamp", "cork"];
  var FILES = {
    pour: "new/01-pour-lockup",
    bowl: "new/02-bowl-lockup",
    seal: "new/03-seal-lockup",
    glass: "01-glass-and-groove",
    vine: "02-vine-label",
    tonearm: "03-bottle-tonearm",
    needle: "04-needle-ampersand",
    stamp: "05-cellar-stamp",
    cork: "06-cork-and-groove"
  };
  var KIND = {
    pour: "mark",
    bowl: "mark",
    seal: "mark"
  };
  var META = {
    pour: { id: "pour", file: FILES.pour, name: "Pour", description: "A record seen from above. The label is a glass of wine, and the groove is a pour." },
    bowl: { id: "bowl", file: FILES.bowl, name: "Bowl", description: "A wine glass whose bowl is a record." },
    seal: { id: "seal", file: FILES.seal, name: "Seal", description: "A W and V monogram in a brass groove ring." },
    glass: { id: "glass", file: FILES.glass, name: "Glass & Groove", description: "A wine glass whose bowl is a spinning record." },
    vine: { id: "vine", file: FILES.vine, name: "Vine Label", description: "A grapevine growing across the label of a record." },
    tonearm: { id: "tonearm", file: FILES.tonearm, name: "Bottle Tonearm", description: "A wine bottle shaped into the tonearm, needle on the disc." },
    needle: { id: "needle", file: FILES.needle, name: "Needle Ampersand", description: "A hand-lettered wordmark whose ampersand drops like a needle." },
    stamp: { id: "stamp", file: FILES.stamp, name: "Cellar Stamp", description: "An imperfect ink stamp with a record pressed in the centre." },
    cork: { id: "cork", file: FILES.cork, name: "Cork & Groove", description: "A wine cork seen end-on, the face cut as a record." }
  };
  function kindOf(id) {
    return KIND[id] || "sketch";
  }
  function current() {
    try {
      var id = localStorage.getItem(KEY);
      if (id && FILES[id]) return id;
    } catch (e) {}
    return "pour";
  }
  function src(id) {
    return BASE + "/public/logos/" + FILES[id] + ".svg";
  }
  function place(slot, id, txt) {
    slot.innerHTML = txt.replace(/<\?xml[^>]*>\s*/, "").trim();
    var el = slot.querySelector("svg");
    if (el) {
      el.setAttribute("aria-hidden", "true");
      el.setAttribute("focusable", "false");
      el.removeAttribute("role");
      el.removeAttribute("aria-labelledby");
      var vb = (el.getAttribute("viewBox") || "").split(/[\s,]+/);
      if (vb.length === 4) {
        el.setAttribute("width", String(Math.round(Number(vb[2]))));
        el.setAttribute("height", String(Math.round(Number(vb[3]))));
      }
    }
    slot.setAttribute("data-shown", id);
  }
  function mount(scope) {
    var root = scope || document;
    var id = current();
    root.querySelectorAll(".brand").forEach(function (brand) {
      brand.setAttribute("data-kind", kindOf(id));
      var slot = brand.querySelector("[data-logo-slot]");
      if (!slot || slot.getAttribute("data-shown") === id) return;
      if (id === "pour" && slot.querySelector("svg")) {
        slot.setAttribute("data-shown", "pour");
        return;
      }
      fetch(src(id)).then(function (res) { return res.text(); }).then(function (txt) {
        if (current() !== id) return;
        place(slot, id, txt);
      });
    });
  }
  function apply(id) {
    if (!FILES[id]) return;
    try { localStorage.setItem(KEY, id); } catch (e) {}
    document.querySelectorAll("[data-logo-slot]").forEach(function (slot) {
      slot.removeAttribute("data-shown");
    });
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
