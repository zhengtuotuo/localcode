(function () {
  var SITES = {
    localdoc: {
      brand: "LocalDoc",
      tld: ".cc",
      homeUrl: "/",
      badge: "100% Client-Side"
    },
    localpix: {
      brand: "LocalPix",
      tld: ".cc",
      homeUrl: "/",
      badge: "100% Client-Side"
    },
    localcode: {
      brand: "LocalCode",
      tld: ".cc",
      homeUrl: "/",
      badge: "100% Client-Side"
    },
    localgame: {
      brand: "LocalGame",
      tld: ".cc",
      homeUrl: "/",
      badge: "100% Client-Side"
    }
  };

  var host = (window.location.hostname || "").toLowerCase();
  var attrSite = (document.documentElement.getAttribute("data-site") || "").toLowerCase();

  var matchedKey = Object.keys(SITES).find(function (key) {
    return host.indexOf(key) !== -1;
  }) || (SITES[attrSite] ? attrSite : "localdoc");

  if (!attrSite && matchedKey !== "localdoc") {
    document.documentElement.setAttribute("data-site", matchedKey);
  }

  var site = SITES[matchedKey];

  var html =
    '<header class="site-header">' +
      '<div class="site-header-inner">' +
        '<a class="brand-link" href="' + site.homeUrl + '">' +
          '<span>' + site.brand + '<span class="tld">' + site.tld + '</span></span>' +
        '</a>' +
        '<span class="header-badge">' + site.badge + '</span>' +
      '</div>' +
    '</header>';

  var mount = document.getElementById("site-header");
  if (mount) {
    mount.outerHTML = html;
  } else {
    document.body.insertAdjacentHTML("afterbegin", html);
  }
})();