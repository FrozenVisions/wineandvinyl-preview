(function () {
  var root = document.getElementById("product");
  var status = document.getElementById("added-status");
  if (!root || !window.WV) return;
  var params = new URLSearchParams(window.location.search);
  var requested = params.get("id");
  var item = requested ? window.WV.find(requested) : window.WV.find("oasis-morning-glory");
  var missing = Boolean(requested) && !item;
  if (!item) item = window.WV.find("oasis-morning-glory");
  root.innerHTML = window.WV.productHTML(item, missing);
  document.title = item.title + " — Wine & Vinyl";

  root.addEventListener("click", function (event) {
    var add = event.target.closest("[data-add]");
    if (!add) return;
    var chosen = window.WV.find(add.getAttribute("data-add"));
    if (!chosen) return;
    window.WV.addToBasket(chosen.id);
    add.textContent = "Added";
    if (status) status.textContent = "Added " + chosen.artist + ", " + chosen.title + ", to the basket. Preview only.";
    window.setTimeout(function () {
      if (add.isConnected) add.textContent = "Add to basket";
    }, 1400);
  });
})();
