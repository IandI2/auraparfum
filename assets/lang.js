/* Aura Parfum — language switcher (ka / ru / en) */
(function () {
  var KEY = "aura_lang";
  var DEFAULT = "ka";

  var T = {
    ka: {
      "nav.home": "მთავარი",
      "nav.collection": "კოლექცია",
      "nav.about": "ჩვენ შესახებ",
      "nav.contact": "კონტაქტი",
      "cart.btn": "კალათა",
      "cart.title": "კალათა",
      "cart.empty": "კალათა ცარიელია. აირჩიეთ არომატი კოლექციიდან.",
      "cart.total": "სულ",
      "cart.checkout": "გადახდა IBAN-ით",
      "cart.remove": "წაშლა",
      "cart.pick": "ჯერ აირჩიეთ სუნამო.",
      "pay.title": "გადახდა",
      "pay.amount": "გადასახდელი თანხა: ",
      "pay.ibanLabel": "IBAN (Bank of Georgia)",
      "pay.copy": "კოპირება",
      "pay.copied": "დაკოპირდა ✓",
      "pay.receiver": "მიმღები: ",
      "pay.step1": "დააკოპირეთ IBAN.",
      "pay.step2": "გადახდით თქვენს ბანკის აპლიკაციაში (BOG / TBC / სხვა).",
      "pay.step3": "დანიშნულებაში აუცილებლად დაწერეთ: ",
      "pay.step3b": " (მიუთითეთ, რომ ეს სუნამოს გადახდაა და კონკრეტულად რომელი).",
      "pay.step4": "გადახდის შემდეგ მოგვწერეთ WhatsApp-ზე ჩეკის სქრინით.",
      "pay.wa": "WhatsApp-ით დაწერა",
      "pay.call": "დარეკვა",
      "pay.note": "დანიშნულებაში მიუთითეთ კონკრეტული სუნამოს სახელი.",
      "pay.purposePrefix": "პარფიუმის გადახდა: ",
      "pay.waMsg": "გამარჯობა, მინდა შევუკვეთო: {purpose} — {amount} GEL. IBAN-ზე გადახდას ვაპირებ. დანიშნულებაში მივუთითებ: {fullPurpose}",
      "pay.order": "თქვენი შეკვეთა",
      "product.add": "კალათაში",
      "product.added": "დამატებულია ✓",
      "product.buy": "ყიდვა",

      "home.eyebrow": "Aura Parfum · თბილისი",
      "home.h1": "სუნი, რომელიც<br><em>თქვენთან რჩება.</em>",
      "home.lead": "ორიგინალური ბრენდული სუნამოები — Armani, Versace, Dior. შეუკვეთეთ ონლაინ და გადაიხადეთ მარტივად IBAN-ით.",
      "home.cta1": "კოლექციის ნახვა",
      "home.cta2": "კონტაქტი",
      "home.note": "აქცია · 100 მლ",
      "home.p1.title": "ორიგინალური პროდუქტი",
      "home.p1.text": "ბრენდული სუნამოები, შერჩეული ხარისხი",
      "home.p2.title": "მარტივი გადახდა",
      "home.p2.text": "დააჭირეთ „ყიდვა“-ს და გადაიხადეთ IBAN-ზე",
      "home.p3.title": "სწრაფი კავშირი",
      "home.p3.text": "WhatsApp / ტელეფონი შეკვეთის დასადასტურებლად",
      "home.collection": "კოლექცია",
      "home.seeAll": "ყველას ნახვა →",
      "home.quote": "„სუნამო არის ხელწერა, რომელსაც სხვები კითხულობენ.“",
      "home.quoteBy": "Aura Parfum",
      "home.quoteText": "აირჩიეთ თქვენი სუნამო, დააჭირეთ „ყიდვა“-ს და გადაიხადეთ უსაფრთხოდ IBAN გადმორიცხვით. შეკვეთის დასადასტურებლად მოგვწერეთ WhatsApp-ზე.",
      "home.quoteCta": "დაგვიკავშირდით",

      "badge.sale58": "-58% აქცია",
      "badge.bogo": "1+1 აქცია",
      "p1.note": "Eau de Toilette · 100 მლ · 1 ცალი",
      "p2.note": "Eau de Toilette · 100 მლ · 1 ცალი",
      "p3.note": "Eau de Parfum · 100 მლ · 1 ცალი",
      "p4.note": "Emporio Armani · 100 მლ · 1+1",

      "coll.eyebrow": "ორიგინალური სუნამოები",
      "coll.h1": "კოლექცია",
      "coll.lead": "აირჩიეთ სუნამო და დააჭირეთ „ყიდვა“-ს — გადაიხადეთ მარტივად IBAN გადმორიცხვით.",
      "coll.howTitle": "როგორ გადავიხადოთ?",
      "coll.howSub": "მარტივი ნაბიჯები",
      "coll.howText": "დააჭირეთ „ყიდვა“-ს, დააკოპირეთ IBAN და გადაიხადეთ ბანკის აპიდან. გადახდის შემდეგ მოგვწერეთ WhatsApp-ზე.",
      "coll.howCta": "კონტაქტი",

      "about.eyebrow": "Aura Parfum · თბილისი",
      "about.h1": "ჩვენ შესახებ",
      "about.lead": "Aura Parfum — ორიგინალური ბრენდული სუნამოები მარტივი ონლაინ შეკვეთით.",
      "about.h2": "ბრენდული სუნამო, მარტივი შეკვეთა",
      "about.p1": "Aura Parfum გთავაზობთ პოპულარულ ორიგინალურ სუნამოებს — Armani, Versace, Dior.",
      "about.p2": "ვირჩევთ არომატებს, რომლებსაც ნამდვილად აქვს ხასიათი: სუფთა, გამორჩეული და დასამახსოვრებელი სუნი ყოველდღისთვისაც და განსაკუთრებული საღამოსთვისაც.",
      "about.p3": "შეკვეთა შეგიძლიათ პირდაპირ საიტიდან — დააჭირეთ „ყიდვა“-ს, გადაიხადეთ IBAN-ით და მოგვწერეთ დასადასტურებლად.",
      "about.cta": "კოლექციის ნახვა",
      "about.v1t": "ორიგინალური ბრენდები",
      "about.v1p": "Armani, Versace, Dior — ცნობილი და მოთხოვნადი არომატები.",
      "about.v2t": "მარტივი გადახდა",
      "about.v2p": "დააჭირეთ „ყიდვა“-ს — IBAN ავტომატურად გამოჩნდება და ერთი დაჭერით კოპირდება.",
      "about.v3t": "სწრაფი კომუნიკაცია",
      "about.v3p": "გადახდის შემდეგ მოგვწერეთ WhatsApp-ზე (+995 571 24 97 90) — სწრაფად ვადასტურებთ შეკვეთას.",
      "about.quote": "„აირჩიეთ სუნი, რომელიც თქვენ გიხდებათ.“",
      "about.quoteBy": "Aura Parfum",
      "about.quoteText": "გაქვს შეკითხვა არომატზე? მოგვწერეთ და დაგეხმარებით არჩევანში.",
      "about.quoteCta": "დაგვიკავშირდით",

      "contact.eyebrow": "შეკვეთა და კონტაქტი",
      "contact.h1": "კონტაქტი",
      "contact.lead": "მოგვწერეთ შეკვეთისთვის ან პასუხისთვის კითხვაზე — სწრაფად გიპასუხებთ.",
      "contact.phone": "ტელ.",
      "contact.waLabel": "WA",
      "contact.waText": "WhatsApp შეტყობინება",
      "contact.emailLabel": "ელფ.",
      "contact.cityLabel": "ქალ.",
      "contact.city": "თბილისი, საქართველო",
      "contact.ibanLabel": "გადახდის IBAN (Bank of Georgia)",
      "contact.receiverLabel": "მიმღები: Rafi Gasanovi",
      "contact.note": "შეკვეთის შემდეგ გადაიხადეთ IBAN-ზე და გამოგვიგზავნეთ დადასტურება WhatsApp-ზე — სახელი, მისამართი და ჩეკის სქრინი.",
      "contact.formName": "სახელი",
      "contact.formNamePh": "თქვენი სახელი",
      "contact.formPhone": "ტელეფონი ან ელფოსტა",
      "contact.formPhonePh": "+995 ... / name@mail.com",
      "contact.formMsg": "შეტყობინება",
      "contact.formMsgPh": "რომელი სუნამო გაინტერესებთ?",
      "contact.send": "გაგზავნა",
      "contact.sent": "მადლობა! შევეხმიანებით უმოკლეს დროში.",

      "foot.tagline": "ორიგინალური ბრენდული სუნამოები თბილისში.",
      "foot.nav": "ნავიგაცია",
      "foot.contact": "დაგვიკავშირდით",
      "foot.city": "თბილისი",
      "foot.rights": "© 2026 Aura Parfum",
      "foot.pay": "გადახდა IBAN-ით"
    },

    ru: {
      "nav.home": "Главная",
      "nav.collection": "Коллекция",
      "nav.about": "О нас",
      "nav.contact": "Контакты",
      "cart.btn": "Корзина",
      "cart.title": "Корзина",
      "cart.empty": "Корзина пуста. Выберите аромат из коллекции.",
      "cart.total": "Итого",
      "cart.checkout": "Оплата по IBAN",
      "cart.remove": "Удалить",
      "cart.pick": "Сначала выберите парфюм.",
      "pay.title": "Оплата",
      "pay.amount": "Сумма к оплате: ",
      "pay.ibanLabel": "IBAN (Bank of Georgia)",
      "pay.copy": "Копировать",
      "pay.copied": "Скопировано ✓",
      "pay.receiver": "Получатель: ",
      "pay.step1": "Скопируйте IBAN.",
      "pay.step2": "Оплатите в приложении вашего банка (BOG / TBC / другой).",
      "pay.step3": "В назначении обязательно напишите: ",
      "pay.step3b": " (укажите, что это оплата за парфюм и какой именно).",
      "pay.step4": "После оплаты отправьте скрин чека в WhatsApp.",
      "pay.wa": "Написать в WhatsApp",
      "pay.call": "Позвонить",
      "pay.note": "В назначении укажите конкретное название парфюма.",
      "pay.purposePrefix": "Оплата за парфюм: ",
      "pay.waMsg": "Здравствуйте, хочу заказать: {purpose} — {amount} GEL. Собираюсь оплатить по IBAN. В назначении укажу: {fullPurpose}",
      "pay.order": "Ваш заказ",
      "product.add": "В корзину",
      "product.added": "Добавлено ✓",
      "product.buy": "Купить",

      "home.eyebrow": "Aura Parfum · Тбилиси",
      "home.h1": "Аромат, который<br><em>остаётся с вами.</em>",
      "home.lead": "Оригинальные брендовые парфюмы — Armani, Versace, Dior. Закажите онлайн и оплатите легко по IBAN.",
      "home.cta1": "Смотреть коллекцию",
      "home.cta2": "Контакты",
      "home.note": "Акция · 100 мл",
      "home.p1.title": "Оригинальный продукт",
      "home.p1.text": "Брендовые парфюмы, отборное качество",
      "home.p2.title": "Простая оплата",
      "home.p2.text": "Нажмите «Купить» и оплатите по IBAN",
      "home.p3.title": "Быстрая связь",
      "home.p3.text": "WhatsApp / телефон для подтверждения заказа",
      "home.collection": "Коллекция",
      "home.seeAll": "Смотреть все →",
      "home.quote": "«Парфюм — это почерк, который читают другие.»",
      "home.quoteBy": "Aura Parfum",
      "home.quoteText": "Выберите свой аромат, нажмите «Купить» и оплатите безопасно переводом по IBAN. Для подтверждения заказа напишите нам в WhatsApp.",
      "home.quoteCta": "Связаться с нами",

      "badge.sale58": "Акция -58%",
      "badge.bogo": "Акция 1+1",
      "p1.note": "Eau de Toilette · 100 мл · 1 шт.",
      "p2.note": "Eau de Toilette · 100 мл · 1 шт.",
      "p3.note": "Eau de Parfum · 100 мл · 1 шт.",
      "p4.note": "Emporio Armani · 100 мл · 1+1",

      "coll.eyebrow": "Оригинальные парфюмы",
      "coll.h1": "Коллекция",
      "coll.lead": "Выберите парфюм и нажмите «Купить» — оплатите легко переводом по IBAN.",
      "coll.howTitle": "Как оплатить?",
      "coll.howSub": "Простые шаги",
      "coll.howText": "Нажмите «Купить», скопируйте IBAN и оплатите из банковского приложения. После оплаты напишите нам в WhatsApp.",
      "coll.howCta": "Контакты",

      "about.eyebrow": "Aura Parfum · Тбилиси",
      "about.h1": "О нас",
      "about.lead": "Aura Parfum — оригинальные брендовые парфюмы с простым онлайн-заказом.",
      "about.h2": "Брендовый парфюм, простой заказ",
      "about.p1": "Aura Parfum предлагает популярные оригинальные ароматы — Armani, Versace, Dior.",
      "about.p2": "Мы выбираем ароматы с характером: чистые, выразительные и запоминающиеся — для повседневности и особых вечеров.",
      "about.p3": "Заказать можно прямо на сайте — нажмите «Купить», оплатите по IBAN и напишите нам для подтверждения.",
      "about.cta": "Смотреть коллекцию",
      "about.v1t": "Оригинальные бренды",
      "about.v1p": "Armani, Versace, Dior — известные и востребованные ароматы.",
      "about.v2t": "Простая оплата",
      "about.v2p": "Нажмите «Купить» — IBAN появится автоматически и копируется в один клик.",
      "about.v3t": "Быстрая связь",
      "about.v3p": "После оплаты напишите нам в WhatsApp (+995 571 24 97 90) — быстро подтвердим заказ.",
      "about.quote": "«Выберите аромат, который подходит вам.»",
      "about.quoteBy": "Aura Parfum",
      "about.quoteText": "Есть вопрос по аромату? Напишите нам — поможем с выбором.",
      "about.quoteCta": "Связаться с нами",

      "contact.eyebrow": "Заказ и контакты",
      "contact.h1": "Контакты",
      "contact.lead": "Напишите нам для заказа или вопроса — ответим быстро.",
      "contact.phone": "Тел.",
      "contact.waLabel": "WA",
      "contact.waText": "Сообщение в WhatsApp",
      "contact.emailLabel": "Email",
      "contact.cityLabel": "Город",
      "contact.city": "Тбилиси, Грузия",
      "contact.ibanLabel": "IBAN для оплаты (Bank of Georgia)",
      "contact.receiverLabel": "Получатель: Rafi Gasanovi",
      "contact.note": "После заказа оплатите по IBAN и отправьте подтверждение в WhatsApp — имя, адрес и скрин чека.",
      "contact.formName": "Имя",
      "contact.formNamePh": "Ваше имя",
      "contact.formPhone": "Телефон или email",
      "contact.formPhonePh": "+995 ... / name@mail.com",
      "contact.formMsg": "Сообщение",
      "contact.formMsgPh": "Какой парфюм вас интересует?",
      "contact.send": "Отправить",
      "contact.sent": "Спасибо! Мы свяжемся с вами в ближайшее время.",

      "foot.tagline": "Оригинальные брендовые парфюмы в Тбилиси.",
      "foot.nav": "Навигация",
      "foot.contact": "Связаться",
      "foot.city": "Тбилиси",
      "foot.rights": "© 2026 Aura Parfum",
      "foot.pay": "Оплата по IBAN"
    },

    en: {
      "nav.home": "Home",
      "nav.collection": "Collection",
      "nav.about": "About",
      "nav.contact": "Contact",
      "cart.btn": "Cart",
      "cart.title": "Cart",
      "cart.empty": "Your cart is empty. Choose a fragrance from the collection.",
      "cart.total": "Total",
      "cart.checkout": "Pay via IBAN",
      "cart.remove": "Remove",
      "cart.pick": "Please select a fragrance first.",
      "pay.title": "Payment",
      "pay.amount": "Amount due: ",
      "pay.ibanLabel": "IBAN (Bank of Georgia)",
      "pay.copy": "Copy",
      "pay.copied": "Copied ✓",
      "pay.receiver": "Recipient: ",
      "pay.step1": "Copy the IBAN.",
      "pay.step2": "Pay in your bank app (BOG / TBC / other).",
      "pay.step3": "In the payment description, be sure to write: ",
      "pay.step3b": " (specify that this is a perfume payment and which one).",
      "pay.step4": "After payment, send the receipt screenshot on WhatsApp.",
      "pay.wa": "Message on WhatsApp",
      "pay.call": "Call",
      "pay.note": "Please include the exact perfume name in the payment description.",
      "pay.purposePrefix": "Perfume payment: ",
      "pay.waMsg": "Hello, I'd like to order: {purpose} — {amount} GEL. I will pay via IBAN. I will write in the description: {fullPurpose}",
      "pay.order": "Your order",
      "product.add": "Add to cart",
      "product.added": "Added ✓",
      "product.buy": "Buy",

      "home.eyebrow": "Aura Parfum · Tbilisi",
      "home.h1": "A scent that<br><em>stays with you.</em>",
      "home.lead": "Original branded fragrances — Armani, Versace, Dior. Order online and pay easily via IBAN.",
      "home.cta1": "View collection",
      "home.cta2": "Contact",
      "home.note": "Sale · 100 ml",
      "home.p1.title": "Original products",
      "home.p1.text": "Branded fragrances, selected quality",
      "home.p2.title": "Easy payment",
      "home.p2.text": "Press “Buy” and pay via IBAN transfer",
      "home.p3.title": "Fast contact",
      "home.p3.text": "WhatsApp / phone to confirm your order",
      "home.collection": "Collection",
      "home.seeAll": "View all →",
      "home.quote": "“Perfume is a handwriting that others read.”",
      "home.quoteBy": "Aura Parfum",
      "home.quoteText": "Choose your fragrance, press “Buy”, and pay securely via IBAN transfer. Message us on WhatsApp to confirm your order.",
      "home.quoteCta": "Contact us",

      "badge.sale58": "-58% sale",
      "badge.bogo": "1+1 deal",
      "p1.note": "Eau de Toilette · 100 ml · 1 pc",
      "p2.note": "Eau de Toilette · 100 ml · 1 pc",
      "p3.note": "Eau de Parfum · 100 ml · 1 pc",
      "p4.note": "Emporio Armani · 100 ml · 1+1",

      "coll.eyebrow": "Original fragrances",
      "coll.h1": "Collection",
      "coll.lead": "Choose a fragrance and press “Buy” — pay easily via IBAN transfer.",
      "coll.howTitle": "How to pay?",
      "coll.howSub": "Simple steps",
      "coll.howText": "Press “Buy”, copy the IBAN and pay from your bank app. After payment, message us on WhatsApp.",
      "coll.howCta": "Contact",

      "about.eyebrow": "Aura Parfum · Tbilisi",
      "about.h1": "About us",
      "about.lead": "Aura Parfum — original branded fragrances with easy online ordering.",
      "about.h2": "Branded fragrance, simple ordering",
      "about.p1": "Aura Parfum offers popular original fragrances — Armani, Versace, Dior.",
      "about.p2": "We choose scents with real character: clean, distinctive, and memorable — for everyday wear and special evenings.",
      "about.p3": "You can order right from the website — press “Buy”, pay via IBAN, and message us to confirm.",
      "about.cta": "View collection",
      "about.v1t": "Original brands",
      "about.v1p": "Armani, Versace, Dior — well-known and in-demand fragrances.",
      "about.v2t": "Easy payment",
      "about.v2p": "Press “Buy” — the IBAN appears automatically and copies in one click.",
      "about.v3t": "Fast communication",
      "about.v3p": "After payment, message us on WhatsApp (+995 571 24 97 90) — we’ll confirm your order quickly.",
      "about.quote": "“Choose a scent that feels like you.”",
      "about.quoteBy": "Aura Parfum",
      "about.quoteText": "Have a question about a fragrance? Write to us and we’ll help you choose.",
      "about.quoteCta": "Contact us",

      "contact.eyebrow": "Order & contact",
      "contact.h1": "Contact",
      "contact.lead": "Message us to place an order or ask a question — we’ll reply quickly.",
      "contact.phone": "Tel.",
      "contact.waLabel": "WA",
      "contact.waText": "Message on WhatsApp",
      "contact.emailLabel": "Email",
      "contact.cityLabel": "City",
      "contact.city": "Tbilisi, Georgia",
      "contact.ibanLabel": "Payment IBAN (Bank of Georgia)",
      "contact.receiverLabel": "Recipient: Rafi Gasanovi",
      "contact.note": "After ordering, pay via IBAN and send confirmation on WhatsApp — name, address, and receipt screenshot.",
      "contact.formName": "Name",
      "contact.formNamePh": "Your name",
      "contact.formPhone": "Phone or email",
      "contact.formPhonePh": "+995 ... / name@mail.com",
      "contact.formMsg": "Message",
      "contact.formMsgPh": "Which fragrance are you interested in?",
      "contact.send": "Send",
      "contact.sent": "Thank you! We’ll get back to you soon.",

      "foot.tagline": "Original branded fragrances in Tbilisi.",
      "foot.nav": "Navigation",
      "foot.contact": "Contact us",
      "foot.city": "Tbilisi",
      "foot.rights": "© 2026 Aura Parfum",
      "foot.pay": "Payment via IBAN"
    }
  };

  function getLang() {
    try {
      var v = localStorage.getItem(KEY);
      if (v && T[v]) return v;
    } catch (e) {}
    return DEFAULT;
  }

  function setLang(lang) {
    if (!T[lang]) lang = DEFAULT;
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    applyLang(lang);
  }

  function t(key) {
    var lang = getLang();
    return (T[lang] && T[lang][key]) || (T[DEFAULT] && T[DEFAULT][key]) || key;
  }

  function applyLang(lang) {
    var dict = T[lang] || T[DEFAULT];
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k] != null) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-html");
      if (dict[k] != null) el.innerHTML = dict[k];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-placeholder");
      if (dict[k] != null) el.setAttribute("placeholder", dict[k]);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      if (dict[k] != null) el.setAttribute("aria-label", dict[k]);
    });

    // cart button keeps count span
    document.querySelectorAll("[data-cart-label]").forEach(function (el) {
      el.textContent = dict["cart.btn"] || "Cart";
    });

    document.querySelectorAll(".lang-switch button[data-lang]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    // notify other scripts (cart.js)
    document.dispatchEvent(new CustomEvent("aura:lang", { detail: { lang: lang } }));
  }

  function buildSwitcher() {
    var wrap = document.createElement("div");
    wrap.className = "lang-switch";
    wrap.innerHTML =
      '<button type="button" data-lang="ka" aria-label="ქართული">KA</button>' +
      '<button type="button" data-lang="ru" aria-label="Русский">RU</button>' +
      '<button type="button" data-lang="en" aria-label="English">EN</button>';
    wrap.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-lang]");
      if (btn) setLang(btn.getAttribute("data-lang"));
    });
    document.body.appendChild(wrap);
  }

  // expose for cart.js
  window.AURA_I18N = { t: t, getLang: getLang, setLang: setLang, dicts: T };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { buildSwitcher(); applyLang(getLang()); });
  } else {
    buildSwitcher();
    applyLang(getLang());
  }
})();
