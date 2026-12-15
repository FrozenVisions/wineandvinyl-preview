(function () {
  var brand = window.WineVinylBrand;
  if (!brand) return;

  document.querySelectorAll("[data-logo-preview]").forEach(function (slot) {
    var id = slot.getAttribute("data-logo-preview");
    if (!brand.logos[id]) return;
    slot.innerHTML = brand.logos[id];
    var svg = slot.querySelector("svg");
    if (!svg) return;
    svg.setAttribute("aria-hidden", "true");
    svg.removeAttribute("role");
  });

  var status = document.getElementById("logo-status");

  function sync() {
    var id = brand.current();
    var meta = brand.meta[id];
    document.querySelectorAll("[data-pick]").forEach(function (button) {
      var on = button.getAttribute("data-pick") === id;
      button.setAttribute("aria-pressed", on ? "true" : "false");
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
