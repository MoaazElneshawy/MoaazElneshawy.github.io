(function () {
  var toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  // The app shares this page, so the visitor's own store goes first. Google Play already is.
  var ua = navigator.userAgent;
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var store = ios ? "apps.apple.com" : /Huawei|HarmonyOS/i.test(ua) ? "appgallery.huawei.com" : null;
  if (store) {
    document.querySelectorAll(".store-badges, .footer-stores").forEach(function (row) {
      row.prepend(row.querySelector('a[href*="' + store + '"]'));
    });
  }

  // Contact email assembled at runtime so it is not scrapable from the HTML source.
  var el = document.getElementById("contact-email");
  if (el) {
    var addr = ["m", "elneshawy"].join(".") + "@" + "gmail" + "." + "com";
    el.textContent = addr;
    el.setAttribute("href", "mailto:" + addr);
  }
})();
