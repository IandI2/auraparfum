/* Aura Parfum — cart + IBAN payment (no dependencies) */
(function () {
  var IBAN = "GE48BG0000000610705641";
  var RECEIVER = "Rafi Gasanovi";
  var WA = "995571249790";
  var PRODUCTS = [
    { id: 1, name: "Armani Acqua di Gio", price: 50, oldPrice: 119, img: "assets/products/armani-acqua-di-gio.jpg", note: "100 მლ" },
    { id: 2, name: "Versace Eros", price: 50, oldPrice: 119, img: "assets/products/versace-eros.jpg", note: "100 მლ" },
    { id: 3, name: "Dior Sauvage", price: 50, oldPrice: 119, img: "assets/products/dior-sauvage.jpg", note: "100 მლ" },
    { id: 4, name: "Stronger With You Intensely", price: 79, oldPrice: 158, img: "assets/products/stronger-with-you.jpg", note: "100 მლ · 1+1 აქცია" }
  ];
  var KEY = "aura_cart_v2";
  var cart = {};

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
    '<aside class="drawer" aria-label="კალათა">' +
      '<div class="drawer-head"><h3>კალათა</h3><button class="drawer-close" data-close-cart aria-label="დახურვა">×</button></div>' +
      '<div class="drawer-items" data-items></div>' +
      '<div class="drawer-foot">' +
        '<div class="total"><span>სულ</span><b data-total>0 ₾</b></div>' +
        '<button class="btn" data-checkout>გადახდა IBAN-ით</button>' +
        '<div class="drawer-msg" data-drawer-msg></div>' +
      '</div>' +
    '</aside>';
  document.body.appendChild(overlay);
  var drawer = overlay.querySelector(".drawer");

  /* --- payment modal --- */
  var pay = document.createElement("div");
  pay.className = "pay-overlay";
  pay.innerHTML =
    '<div class="pay-modal" role="dialog" aria-modal="true" aria-label="გადახდა">' +
      '<div class="pay-head"><h3>გადახდა</h3><button class="drawer-close" data-close-pay aria-label="დახურვა">×</button></div>' +
      '<div class="pay-body">' +
        '<p class="pay-product" data-pay-product></p>' +
        '<p class="pay-amount">გადასახდელი თანხა: <b data-pay-amount></b></p>' +
        '<div class="iban-box">' +
          '<span class="iban-label">IBAN (Bank of Georgia)</span>' +
          '<div class="iban-row"><code class="iban" data-iban></code>' +
          '<button class="copy-btn" data-copy-iban>კოპირება</button></div>' +
          '<span class="iban-recv">მიმღები: <span data-recv></span></span>' +
        '</div>' +
        '<ol class="pay-steps">' +
          '<li>დააკოპირეთ IBAN.</li>' +
          '<li>გადახდით თქვენს ბანკის აპლიკაციაში (BOG / TBC / სხვა).</li>' +
          '<li>დანიშნულებაში აუცილებლად დაწერეთ: <b data-pay-purpose></b> (მიუთითეთ, რომ ეს სუნამოს გადახდაა და კონკრეტულად რომელი).</li>' +
          '<li>გადახდის შემდეგ მოგვწერეთ WhatsApp-ზე ჩეკის სქრინით.</li>' +
        '</ol>' +
        '<div class="pay-actions">' +
          '<a class="btn" data-wa href="#" target="_blank" rel="noopener">WhatsApp-ით დაწერა</a>' +
          '<a class="btn ghost" data-tel href="tel:+995571249790">დარეკვა</a>' +
        '</div>' +
        '<p class="pay-note" data-pay-note></p>' +
      '</div>' +
    '</div>';
  document.body.appendChild(pay);
  pay.querySelector("[data-iban]").textContent = IBAN;
  pay.querySelector("[data-recv]").textContent = RECEIVER;
  var tel = pay.querySelector("[data-tel]"); if (tel) tel.href = "tel:+" + WA;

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
          '<div class="line-left"><img class="line-thumb" src="' + esc(p.img) + '" alt="">' +
          '<div>' + esc(p.name) + '<small>' + q + ' × ' + money(p.price) + '</small></div></div>' +
          '<div class="right">' + money(p.price * q) + '<br><button class="rm" data-rm="' + p.id + '">წაშლა</button></div></div>';
      }).join("");
    }
    overlay.querySelector("[data-total]").textContent = money(totalSum());
  }

  function openDrawer() { overlay.classList.add("on"); drawer.classList.add("on"); overlay.querySelector("[data-drawer-msg]").textContent = ""; }
  function closeDrawer() { overlay.classList.remove("on"); drawer.classList.remove("on"); }

  function openPay(title, amount, purpose) {
    var fullPurpose = "პარფიუმის გადახდა: " + purpose;
    pay.classList.add("on");
    pay.querySelector("[data-pay-product]").textContent = title;
    pay.querySelector("[data-pay-amount]").textContent = money(amount);
    pay.querySelector("[data-pay-purpose]").textContent = fullPurpose;
    var text = encodeURIComponent("გამარჯობა, მინდა შევუკვეთო: " + purpose + " — " + amount + " GEL. IBAN-ზე გადახდას ვაპირებ. დანიშნულებაში მივუთითებ: " + fullPurpose);
    pay.querySelector("[data-wa]").href = "https://wa.me/" + WA + "?text=" + text;
    pay.querySelector("[data-pay-note]").textContent = "დანიშნულებაში მიუთითეთ კონკრეტული სუნამოს სახელი.";
  }
  function closePay() { pay.classList.remove("on"); }

  function copyIban(btn) {
    var done = function () { btn.textContent = "დაკოპირდა ✓"; setTimeout(function () { btn.textContent = "კოპირება"; }, 1600); };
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
      var orig = addBtn.textContent; addBtn.classList.add("done"); addBtn.textContent = "დამატებულია ✓";
      setTimeout(function () { addBtn.classList.remove("done"); addBtn.textContent = orig; }, 1100);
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
    var rm = e.target.closest("[data-rm]");
    if (rm) { delete cart[rm.getAttribute("data-rm")]; save(); render(); return; }
    if (e.target.closest("[data-copy-iban]")) { copyIban(e.target.closest("[data-copy-iban]")); return; }
    if (e.target.closest("[data-checkout]")) {
      var msg = overlay.querySelector("[data-drawer-msg]");
      if (!totalQty()) { msg.textContent = "ჯერ აირჩიეთ სუნამო."; return; }
      var names = Object.keys(cart).map(function (k) { var p = find(+k); return p ? p.name + " x" + cart[k] : ""; }).filter(Boolean).join(", ");
      var sum = totalSum();
      closeDrawer();
      openPay("თქვენი შეკვეთა", sum, names);
      return;
    }
  });

  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closePay(); closeDrawer(); } });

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
