(function () {
  var brand = window.WineVinylBrand;
  if (!brand) return;

  var cache = {};
  function load(id) {
    if (!cache[id]) {
      cache[id] = fetch(brand.base + "/public/logos/" + brand.files[id] + ".svg").then(function (res) {
        return res.text();
      });
    }
    return cache[id];
  }

  var ids = {};
  document.querySelectorAll("[data-logo-preview]").forEach(function (slot) {
    ids[slot.getAttribute("data-logo-preview")] = true;
  });
  Object.keys(ids).forEach(function (id) {
    load(id).then(function (txt) {
      document.querySelectorAll('[data-logo-preview="' + id + '"]').forEach(function (slot) {
        slot.innerHTML = txt;
        var svg = slot.querySelector("svg");
        if (!svg) return;
        svg.setAttribute("aria-hidden", "true");
        svg.removeAttribute("role");
      });
    });
  });

  var status = document.getElementById("logo-status");
  function sync() {
    var id = brand.current();
    var meta = brand.meta[id];
    document.querySelectorAll("[data-pick]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-pick") === id ? "true" : "false");
    });
    if (status && meta) status.textContent = meta.name + " is showing in the header.";
  }

  document.body.addEventListener("click", function (event) {
    var button = event.target.closest("[data-pick]");
    if (!button) return;
    brand.apply(button.getAttribute("data-pick"));
    sync();
  });

  sync();
})();
