(function () {
  var root = document.getElementById("basket-contents");
  var status = document.getElementById("added-status");
  if (!root || !window.WV) return;

  var base = window.WV.base;

  function render() {
    var lines = window.WV.readBasket().map(function (line) {
      var item = window.WV.find(line.id);
      if (!item) return null;
      return { item: item, qty: line.qty };
    }).filter(Boolean);

    if (!lines.length) {
      root.innerHTML = '<div class="empty-basket"><p>Your basket is empty.</p><p><a class="button" href="' + base + '/shop/">Browse example listings</a></p></div>';
      return;
    }

    var subtotal = lines.reduce(function (sum, line) { return sum + line.item.price * line.qty; }, 0);
    root.innerHTML = lines.map(function (line) {
      var item = line.item;
      var label = window.WV.esc(item.artist) + ", " + window.WV.esc(item.title);
      return '<article class="basket-item">' +
        '<a class="mini-sleeve" href="' + base + '/record/?id=' + encodeURIComponent(item.id) + '" tabindex="-1" aria-hidden="true">' +
        window.WV.sleeve(item) +
        "</a>" +
        "<div>" +
        '<p class="flag">Example listing</p>' +
        '<h2><a href="' + base + '/record/?id=' + encodeURIComponent(item.id) + '">' + label + "</a></h2>" +
        '<p class="meta">' + window.WV.esc(item.format) + " · Media " + window.WV.esc(item.media) + " · Sleeve " + window.WV.esc(item.sleeve) + "</p>" +
        '<div class="qty">' +
        '<button type="button" data-qty="' + window.WV.esc(item.id) + '" data-delta="-1" aria-label="Decrease quantity of ' + label + '">−</button>' +
        '<span>' + line.qty + "</span>" +
        '<button type="button" data-qty="' + window.WV.esc(item.id) + '" data-delta="1" aria-label="Increase quantity of ' + label + '">+</button>' +
        "</div>" +
        '<button type="button" class="text-button" data-remove="' + window.WV.esc(item.id) + '">Remove</button>' +
        "</div>" +
        '<p class="line-price"><span class="visually-hidden">Example line price </span>' + window.WV.money(item.price * line.qty) + "</p>" +
        "</article>";
    }).join("") +
      '<div class="total"><span>Example subtotal</span><strong>' + window.WV.money(subtotal) + "</strong></div>" +
      '<p class="stock-note">This basket is stored in this browser only. There is no checkout and no payment.</p>' +
      '<p><a class="button" href="' + base + '/shop/">Continue browsing</a></p>';
  }

  root.addEventListener("click", function (event) {
    var qty = event.target.closest("[data-qty]");
    if (qty) {
      var id = qty.getAttribute("data-qty");
      var items = window.WV.readBasket();
      var current = 1;
      items.forEach(function (item) { if (item.id === id) current = item.qty; });
      var next = current + Number(qty.getAttribute("data-delta"));
      if (next > 9) next = 9;
      window.WV.setQty(id, next);
      if (status) status.textContent = next > 0 ? "Quantity updated. Preview only." : "Removed from the basket.";
      render();
      return;
    }
    var remove = event.target.closest("[data-remove]");
    if (remove) {
      window.WV.setQty(remove.getAttribute("data-remove"), 0);
      if (status) status.textContent = "Removed from the basket.";
      render();
    }
  });

  render();
})();
