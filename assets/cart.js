/* Aura Parfum — cart + IBAN payment (no dependencies) */
(function () {
  var IBAN = "GE48BG0000000610705641";
  var RECEIVER = "Rafi Gasanovi";
  var WA = "995571249790";
  var PRODUCTS = [
    { id: 1, name: "Armani Acqua di Gio", price: 50, oldPrice: 119, img: "assets/products/armani-acqua-di-gio.jpg?v=4", noteKey: "p1.note", badgeKey: "badge.sale58" },
    { id: 2, name: "Versace Eros", price: 50, oldPrice: 119, img: "assets/products/versace-eros.jpg?v=4", noteKey: "p2.note", badgeKey: "badge.sale58" },
    { id: 3, name: "Dior Sauvage", price: 50, oldPrice: 119, img: "assets/products/dior-sauvage.jpg?v=4", noteKey: "p3.note", badgeKey: "badge.sale58" },
    { id: 4, name: "Stronger With You Intensely", price: 79, oldPrice: 158, img: "assets/products/stronger-with-you.jpg?v=4", noteKey: "p4.note", badgeKey: "badge.bogo" }
  ];
  var KEY = "aura_cart_v2";
  var cart = {};

  function tr(key, fallback) {
    if (window.AURA_I18N && window.AURA_I18N.t) {
      var v = window.AURA_I18N.t(key);
      if (v && v !== key) return v;
    }
    return fallback || key;
  }

  try { cart = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { cart = {}; }
  Object.keys(cart).forEach(function (k) { if (!find(+k) || !(cart[k] > 0)) delete cart[k]; });

  function find(id) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i]; return null; }
  function money(n) { return n + " ₾"; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }
  function totalQty() { return Object.keys(cart).reduce(function (s, k) { return s + cart[k]; }, 0); }
  function totalSum() { return Object.keys(cart).reduce(function (s, k) { return s + (find(+k) ? find(+k).price * cart[k] : 0); }, 0); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); }

  /* --- cart drawer --- */
  var overlay = document.createElement("div");
  overlay.className = "overlay";
  overlay.innerHTML =
    '<aside class="drawer" aria-label="Cart">' +
      '<div class="drawer-head"><h3 data-cart-title></h3><button class="drawer-close" data-close-cart aria-label="Close">×</button></div>' +
      '<div class="drawer-items" data-items></div>' +
      '<div class="drawer-foot">' +
        '<div class="total"><span data-cart-total-label></span><b data-total>0 ₾</b></div>' +
        '<button class="btn" data-checkout></button>' +
        '<div class="drawer-msg" data-drawer-msg></div>' +
      '</div>' +
    '</aside>';
  document.body.appendChild(overlay);
  var drawer = overlay.querySelector(".drawer");

  /* --- payment modal --- */
  var pay = document.createElement("div");
  pay.className = "pay-overlay";
  pay.innerHTML =
    '<div class="pay-modal" role="dialog" aria-modal="true" aria-label="Payment">' +
      '<div class="pay-head"><h3 data-pay-title></h3><button class="drawer-close" data-close-pay aria-label="Close">×</button></div>' +
      '<div class="pay-body">' +
        '<p class="pay-product" data-pay-product></p>' +
        '<p class="pay-amount"><span data-pay-amount-label></span><b data-pay-amount></b></p>' +
        '<div class="iban-box">' +
          '<span class="iban-label" data-pay-iban-label></span>' +
          '<div class="iban-row"><code class="iban" data-iban></code>' +
          '<button class="copy-btn" data-copy-iban></button></div>' +
          '<span class="iban-recv"><span data-pay-recv-label></span><span data-recv></span></span>' +
        '</div>' +
        '<ol class="pay-steps">' +
          '<li data-step1></li>' +
          '<li data-step2></li>' +
          '<li><span data-step3></span><b data-pay-purpose></b><span data-step3b></span></li>' +
          '<li data-step4></li>' +
        '</ol>' +
        '<div class="pay-actions">' +
          '<a class="btn" data-wa href="#" target="_blank" rel="noopener"></a>' +
          '<a class="btn ghost" data-tel href="tel:+995571249790"></a>' +
        '</div>' +
        '<p class="pay-note" data-pay-note></p>' +
      '</div>' +
    '</div>';
  document.body.appendChild(pay);
  pay.querySelector("[data-iban]").textContent = IBAN;
  pay.querySelector("[data-recv]").textContent = RECEIVER;
  var tel = pay.querySelector("[data-tel]"); if (tel) tel.href = "tel:+" + WA;

  /* --- product modal --- */
  var pmodal = document.createElement("div");
  pmodal.className = "pmodal";
  pmodal.innerHTML =
    '<div class="pmodal-card" role="dialog" aria-modal="true" aria-label="Product">' +
      '<button class="pmodal-close" data-close-pmodal aria-label="Close">×</button>' +
      '<div class="pmodal-media"><img class="pmodal-img" data-pmodal-img src="" alt=""></div>' +
      '<div class="pmodal-body">' +
        '<p class="eyebrow">Aura Parfum</p>' +
        '<h2 class="pmodal-title" data-pmodal-title></h2>' +
        '<p class="pmodal-note" data-pmodal-note></p>' +
        '<div class="pmodal-price"><span class="old" data-pmodal-old></span><span class="new" data-pmodal-new></span></div>' +
        '<div class="pmodal-badge" data-pmodal-badge></div>' +
        '<div class="pmodal-actions">' +
          '<button class="btn" data-pmodal-buy></button>' +
          '<button class="btn ghost" data-pmodal-add></button>' +
        '</div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(pmodal);
  var currentProductId = null;

  function openProduct(id) {
    var p = find(id);
    if (!p) return;
    currentProductId = id;
    pmodal.querySelector("[data-pmodal-img]").src = p.img;
    pmodal.querySelector("[data-pmodal-img]").alt = p.name;
    pmodal.querySelector("[data-pmodal-title]").textContent = p.name;
    pmodal.querySelector("[data-pmodal-note]").textContent = tr(p.noteKey, "100 ml");
    pmodal.querySelector("[data-pmodal-old]").textContent = p.oldPrice + " ₾";
    pmodal.querySelector("[data-pmodal-new]").textContent = p.price + " ₾";
    var badge = pmodal.querySelector("[data-pmodal-badge]");
    badge.textContent = tr(p.badgeKey, "");
    badge.className = "pmodal-badge" + (p.badgeKey === "badge.bogo" ? " gold" : "");
    var buyBtn = pmodal.querySelector("[data-pmodal-buy]");
    var addBtn = pmodal.querySelector("[data-pmodal-add]");
    buyBtn.setAttribute("data-buy", p.id);
    addBtn.setAttribute("data-add", p.id);
    buyBtn.textContent = tr("product.buy", "Buy");
    addBtn.textContent = tr("product.add", "Add to cart");
    pmodal.classList.add("on");
    document.body.style.overflow = "hidden";
  }
  function closeProduct() {
    pmodal.classList.remove("on");
    document.body.style.overflow = "";
    currentProductId = null;
  }
  function refreshProduct() {
    if (currentProductId && pmodal.classList.contains("on")) openProduct(currentProductId);
  }

  function applyI18n() {
    overlay.querySelector("[data-cart-title]").textContent = tr("cart.title", "Cart");
    overlay.querySelector("[data-cart-total-label]").textContent = tr("cart.total", "Total");
    overlay.querySelector("[data-checkout]").textContent = tr("cart.checkout", "Checkout");
    pay.querySelector("[data-pay-title]").textContent = tr("pay.title", "Payment");
    pay.querySelector("[data-pay-amount-label]").textContent = tr("pay.amount", "Amount: ");
    pay.querySelector("[data-pay-iban-label]").textContent = tr("pay.ibanLabel", "IBAN");
    var copyBtn = pay.querySelector("[data-copy-iban]");
    if (!copyBtn.dataset.copied) copyBtn.textContent = tr("pay.copy", "Copy");
    pay.querySelector("[data-pay-recv-label]").textContent = tr("pay.receiver", "Recipient: ");
    pay.querySelector("[data-recv]").textContent = RECEIVER;
    pay.querySelector("[data-step1]").textContent = tr("pay.step1", "");
    pay.querySelector("[data-step2]").textContent = tr("pay.step2", "");
    pay.querySelector("[data-step3]").textContent = tr("pay.step3", "");
    pay.querySelector("[data-step3b]").textContent = tr("pay.step3b", "");
    pay.querySelector("[data-step4]").textContent = tr("pay.step4", "");
    pay.querySelector("[data-wa]").textContent = tr("pay.wa", "WhatsApp");
    pay.querySelector("[data-tel]").textContent = tr("pay.call", "Call");
    pay.querySelector("[data-pay-note]").textContent = tr("pay.note", "");
    render();
    document.querySelectorAll("[data-add]").forEach(function (btn) {
      if (!btn.classList.contains("done")) btn.textContent = tr("product.add", "Add to cart");
    });
    document.querySelectorAll("[data-buy]").forEach(function (btn) {
      btn.textContent = tr("product.buy", "Buy");
    });
    refreshProduct();
  }

  function render() {
    var qty = totalQty();
    document.querySelectorAll("[data-count]").forEach(function (el) { el.textContent = qty; });
    var box = overlay.querySelector("[data-items]");
    var ids = Object.keys(cart);
    if (!ids.length) {
      box.innerHTML = '<p class="drawer-empty">' + esc(tr("cart.empty", "Cart is empty.")) + '</p>';
    } else {
      box.innerHTML = ids.map(function (k) {
        var p = find(+k), q = cart[k];
        return '<div class="line-item">' +
          '<div class="line-left"><img class="line-thumb" src="' + esc(p.img) + '" alt="">' +
          '<div>' + esc(p.name) + '<small>' + q + ' × ' + money(p.price) + '</small></div></div>' +
          '<div class="right">' + money(p.price * q) + '<br><button class="rm" data-rm="' + p.id + '">' + esc(tr("cart.remove","Remove")) + '</button></div></div>';
      }).join("");
    }
    overlay.querySelector("[data-total]").textContent = money(totalSum());
  }

  function openDrawer() { overlay.classList.add("on"); drawer.classList.add("on"); overlay.querySelector("[data-drawer-msg]").textContent = ""; }
  function closeDrawer() { overlay.classList.remove("on"); drawer.classList.remove("on"); }

  var lastPay = null;
  function openPay(title, amount, purpose) {
    lastPay = { title: title, amount: amount, purpose: purpose };
    var fullPurpose = tr("pay.purposePrefix", "Perfume payment: ") + purpose;
    pay.classList.add("on");
    pay.querySelector("[data-pay-product]").textContent = title;
    pay.querySelector("[data-pay-amount]").textContent = money(amount);
    pay.querySelector("[data-pay-purpose]").textContent = fullPurpose;
    var waMsg = tr("pay.waMsg", "Hello, I'd like to order: {purpose} — {amount} GEL.");
    waMsg = waMsg.replace("{purpose}", purpose).replace("{amount}", amount).replace("{fullPurpose}", fullPurpose);
    pay.querySelector("[data-wa]").href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(waMsg);
    pay.querySelector("[data-pay-note]").textContent = tr("pay.note", "");
  }
  function closePay() { pay.classList.remove("on"); }

  function copyIban(btn) {
    var done = function () { btn.textContent = tr("pay.copied","Copied"); btn.dataset.copied = "1"; setTimeout(function () { btn.dataset.copied = ""; btn.textContent = tr("pay.copy","Copy"); }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(IBAN).then(done).catch(function () { fallbackCopy(done); });
    } else { fallbackCopy(done); }
  }
  function fallbackCopy(done) {
    var t = document.createElement("textarea"); t.value = IBAN; t.style.position = "fixed"; t.style.opacity = "0";
    document.body.appendChild(t); t.select(); try { document.execCommand("copy"); done(); } catch(e) {}
    document.body.removeChild(t);
  }

  document.addEventListener("click", function (e) {
    var addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      var id = +addBtn.getAttribute("data-add");
      cart[id] = (cart[id] || 0) + 1; save(); render();
      addBtn.classList.add("done"); addBtn.textContent = tr("product.added","Added");
      setTimeout(function () { addBtn.classList.remove("done"); addBtn.textContent = tr("product.add","Add to cart"); }, 1100);
      return;
    }
    var buy = e.target.closest("[data-buy]");
    if (buy) {
      var pid = +buy.getAttribute("data-buy");
      var p = find(pid);
      if (p) openPay(p.name, p.price, p.name);
      return;
    }
    if (e.target.closest("[data-open-cart]")) { openDrawer(); return; }
    if (e.target.closest("[data-close-cart]")) { closeDrawer(); return; }
    if (e.target.closest("[data-close-pay]") || e.target === pay) { closePay(); return; }
    if (e.target.closest("[data-close-pmodal]") || e.target === pmodal) { closeProduct(); return; }
    var rm = e.target.closest("[data-rm]");
    if (rm) { delete cart[rm.getAttribute("data-rm")]; save(); render(); return; }
    if (e.target.closest("[data-copy-iban]")) { copyIban(e.target.closest("[data-copy-iban]")); return; }
    if (e.target.closest("[data-checkout]")) {
      var msg = overlay.querySelector("[data-drawer-msg]");
      if (!totalQty()) { msg.textContent = tr("cart.pick","Select a product first."); return; }
      var names = Object.keys(cart).map(function (k) { var p = find(+k); return p ? p.name + " x" + cart[k] : ""; }).filter(Boolean).join(", ");
      var sum = totalSum();
      closeDrawer();
      openPay(tr("pay.order","Your order"), sum, names);
      return;
    }

    // open product modal when clicking a card (image or body), but not buttons
    var card = e.target.closest(".card");
    if (card) {
      var btn = card.querySelector("[data-buy]");
      if (btn) {
        var cid = +btn.getAttribute("data-buy");
        if (cid) openProduct(cid);
      }
      return;
    }
  });

  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeProduct(); closePay(); closeDrawer(); } });

  var form = document.querySelector("form[data-contact]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = form.querySelector("[data-form-msg]");
      msg.textContent = tr("contact.sent", "Thank you!");
      form.reset();
    });
  }

  document.addEventListener("aura:lang", function () {
    applyI18n();
    if (lastPay && pay.classList.contains("on")) openPay(lastPay.title, lastPay.amount, lastPay.purpose);
  });

  // initial
  if (window.AURA_I18N) applyI18n();
  else document.addEventListener("DOMContentLoaded", applyI18n);
  render();
})();
