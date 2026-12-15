(function () {
  if (window.WineVinylBrand) WineVinylBrand.mount();

  function count() {
    try {
      var items = JSON.parse(localStorage.getItem("wv-basket") || "[]");
      if (!Array.isArray(items)) return 0;
      return items.reduce(function (sum, item) { return sum + (item.qty || 0); }, 0);
    } catch (e) {
      return 0;
    }
  }

  function paintCount() {
    var n = count();
    document.querySelectorAll("[data-basket-count]").forEach(function (el) {
      el.textContent = String(n);
    });
  }

  paintCount();
  document.addEventListener("wv-basket", paintCount);

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", open ? "false" : "true");
      nav.setAttribute("data-open", open ? "false" : "true");
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        toggle.setAttribute("aria-expanded", "false");
        nav.setAttribute("data-open", "false");
        toggle.focus();
      }
    });
  }

  document.querySelectorAll("[data-preview-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var out = form.querySelector("[data-preview-result]");
      if (!out) return;
      out.hidden = false;
      out.textContent = form.getAttribute("data-preview-message") || "Preview only. Nothing was sent.";
    });
  });

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-crate]").forEach(function (root) {
    var track = root.querySelector(".crate-track");
    if (!track) return;
    root.addEventListener("click", function (event) {
      var dir = event.target.closest("[data-crate-dir]");
      if (!dir) return;
      var card = track.querySelector(".crate-card");
      var width = card ? card.getBoundingClientRect().width + 16 : 280;
      track.scrollBy({
        left: dir.getAttribute("data-crate-dir") === "next" ? width : -width,
        behavior: reduce ? "auto" : "smooth"
      });
    });
  });

  var reveal = document.querySelectorAll("[data-reveal]");
  if (!reveal.length) return;
  if (reduce || !("IntersectionObserver" in window)) {
    reveal.forEach(function (el) { el.classList.add("is-in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.2 });
  reveal.forEach(function (el) { io.observe(el); });
})();
