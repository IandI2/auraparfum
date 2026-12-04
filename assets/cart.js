/* Aura Parfum — cart + small interactions (no dependencies) */
(function () {
  var PRODUCTS = [
    { id: 1, name: "ვარდის ნისკარტი", price: 89 },
    { id: 2, name: "ციტრუსის ნათება", price: 79 },
    { id: 3, name: "ღამის ორი", price: 119 },
    { id: 4, name: "ზღვის სიო", price: 95 },
    { id: 5, name: "თბილი ქარვა", price: 129 },
    { id: 6, name: "მწვანე ჩაი", price: 85 }
  ];
  var KEY = "aura_cart_v1";
  var cart = {};

  try { cart = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { cart = {}; }
  Object.keys(cart).forEach(function (k) {
    if (!find(+k) || !(cart[k] > 0)) delete cart[k];
  });

  function find(id) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
    return null;
  }
  function money(n) { return n + " ₾"; }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
  }
  function totalQty() {
    return Object.keys(cart).reduce(function (s, k) { return s + cart[k]; }, 0);
  }
  function totalSum() {
    return Object.keys(cart).reduce(function (s, k) { return s + find(+k).price * cart[k]; }, 0);
  }

  /* --- drawer markup --- */
  var overlay = document.createElement("div");
  overlay.className = "overlay";
  overlay.setAttribute("data-close-cart", "");
  overlay.innerHTML =
    '<aside class="drawer" aria-label="კალათა">' +
      '<div class="drawer-head"><h3>კალათა</h3>' +
        '<button class="drawer-close" data-close-cart aria-label="დახურვა">×</button></div>' +
      '<div class="drawer-items" data-items></div>' +
      '<div class="drawer-foot">' +
        '<div class="total"><span>სულ</span><b data-total>0 ₾</b></div>' +
        '<button class="btn" data-checkout>შეკვეთა</button>' +
        '<div class="drawer-msg" data-drawer-msg></div>' +
      '</div>' +
    '</aside>';
  document.body.appendChild(overlay);
  var drawer = overlay.querySelector(".drawer");

  function render() {
    var qty = totalQty();
    document.querySelectorAll("[data-count]").forEach(function (el) { el.textContent = qty; });

    var box = overlay.querySelector("[data-items]");
    var ids = Object.keys(cart);
    if (!ids.length) {
      box.innerHTML = '<p class="drawer-empty">კალათა ცარიელია. აირჩიეთ არომატი კოლექციიდან.</p>';
    } else {
      box.innerHTML = ids.map(function (k) {
        var p = find(+k), q = cart[k];
        return '<div class="line-item">' +
          '<div>' + p.name + '<small>' + q + ' × ' + money(p.price) + '</small></div>' +
          '<div class="right">' + money(p.price * q) +
            '<br><button class="rm" data-rm="' + p.id + '">წაშლა</button></div>' +
        '</div>';
      }).join("");
    }
    overlay.querySelector("[data-total]").textContent = money(totalSum());
  }

  function openDrawer() {
    overlay.classList.add("on");
    drawer.classList.add("on");
    overlay.querySelector("[data-drawer-msg]").textContent = "";
  }
  function closeDrawer() {
    overlay.classList.remove("on");
    drawer.classList.remove("on");
  }

  function add(id, btn) {
    cart[id] = (cart[id] || 0) + 1;
    save();
    render();
    if (btn) {
      var original = btn.textContent;
      btn.classList.add("done");
      btn.textContent = "დამატებულია ✓";
      setTimeout(function () {
        btn.classList.remove("done");
        btn.textContent = original;
      }, 1100);
    }
  }

  document.addEventListener("click", function (e) {
    var addBtn = e.target.closest("[data-add]");
    if (addBtn) { add(+addBtn.getAttribute("data-add"), addBtn); return; }

    if (e.target.closest("[data-open-cart]")) { openDrawer(); return; }
    if (e.target.closest("[data-close-cart]")) { closeDrawer(); return; }

    var rm = e.target.closest("[data-rm]");
    if (rm) {
      delete cart[rm.getAttribute("data-rm")];
      save(); render();
      return;
    }

    if (e.target.closest("[data-checkout]")) {
      var msg = overlay.querySelector("[data-drawer-msg]");
      if (!totalQty()) { msg.textContent = "ჯერ აირჩიეთ სუნამო."; return; }
      cart = {};
      save(); render();
      msg.textContent = "შეკვეთა მიღებულია! დაგიკავშირდებით.";
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeDrawer();
  });

  var form = document.querySelector("form[data-contact]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = form.querySelector("[data-form-msg]");
      msg.textContent = "მადლობა! შევეხმიანებით უმოკლეს დროში.";
      form.reset();
    });
  }

  render();
})();
