(function () {
  var grid = document.getElementById("shop-grid");
  var count = document.getElementById("result-count");
  var status = document.getElementById("added-status");
  if (!grid || !window.WV) return;

  function current(name) {
    var pressed = document.querySelector('[data-filter="' + name + '"][aria-pressed="true"]');
    return pressed ? pressed.getAttribute("data-value") : "all";
  }

  function setPressed(name, value) {
    document.querySelectorAll('[data-filter="' + name + '"]').forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-value") === value ? "true" : "false");
    });
  }

  function render() {
    var genre = current("genre");
    var format = current("format");
    var grade = current("grade");
    var items = window.WV.LISTINGS.filter(function (item) {
      if (genre !== "all" && item.genre !== genre) return false;
      if (format !== "all" && item.format !== format) return false;
      if (grade !== "all" && item.media !== grade) return false;
      return true;
    });
    if (!items.length) {
      grid.innerHTML = '<p class="empty">No example listings match those filters. <button type="button" id="clear-filters">Clear filters</button></p>';
    } else {
      grid.innerHTML = items.map(window.WV.cardHTML).join("");
    }
    var label = "Showing " + items.length + " example listing" + (items.length === 1 ? "" : "s");
    if (genre !== "all") label += " in " + genre;
    label += ".";
    if (count) count.textContent = label;

    var params = new URLSearchParams();
    if (genre !== "all") params.set("genre", genre);
    if (format !== "all") params.set("format", format);
    if (grade !== "all") params.set("grade", grade);
    var next = params.toString() ? "?" + params.toString() : window.location.pathname;
    if (window.location.search !== (params.toString() ? "?" + params.toString() : "")) {
      history.replaceState(null, "", next);
    }
  }

  document.querySelectorAll("[data-filter]").forEach(function (button) {
    button.addEventListener("click", function () {
      setPressed(button.getAttribute("data-filter"), button.getAttribute("data-value"));
      render();
    });
  });

  grid.addEventListener("click", function (event) {
    var clear = event.target.closest("#clear-filters");
    if (clear) {
      setPressed("genre", "all");
      setPressed("format", "all");
      setPressed("grade", "all");
      render();
      return;
    }
    var add = event.target.closest("[data-add]");
    if (!add) return;
    var item = window.WV.find(add.getAttribute("data-add"));
    if (!item) return;
    window.WV.addToBasket(item.id);
    add.textContent = "Added";
    if (status) status.textContent = "Added " + item.artist + ", " + item.title + ", to the basket. Preview only.";
    window.setTimeout(function () {
      if (add.isConnected) add.textContent = "Add to basket";
    }, 1400);
  });

  var params = new URLSearchParams(window.location.search);
  var filtered = false;
  ["genre", "format", "grade"].forEach(function (name) {
    var value = params.get(name);
    if (!value) return;
    var match = false;
    document.querySelectorAll('[data-filter="' + name + '"]').forEach(function (button) {
      if (button.getAttribute("data-value") === value) match = true;
    });
    if (match) {
      setPressed(name, value);
      filtered = true;
    }
  });
  if (filtered || !grid.querySelector(".listing")) render();
})();
