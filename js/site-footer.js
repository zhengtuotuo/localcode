(function () {
  const KOFI_URL = "https://ko-fi.com/localstudio"; // KYC 通过后可按需调整

  const MATRIX = [
    {
      key: "localdoc",
      name: "LocalDoc",
      url: "https://localdoc.cc",
      toolsLabel: "All Tools",
      toolsUrl: "./index.html",
      privacyUrl: "./privacy.html",
      aboutUrl: "./about.html",
      email: "support@localdoc.cc",
      suggestLabel: "Suggest a Tool",
      techNote: "HTML5 Canvas & WebAssembly"
    },
    {
      key: "localpix",
      name: "LocalPix",
      url: "https://localpix.cc",
      toolsLabel: "All Tools",
      toolsUrl: "./index.html",
      privacyUrl: "./privacy.html",
      aboutUrl: "./about.html",
      email: "support@localpix.cc",
      suggestLabel: "Suggest a Tool",
      techNote: "HTML5 Canvas & WebAssembly"
    },
    {
      key: "localcode",
      name: "LocalCode",
      url: "https://localcode.cc",
      toolsLabel: "All Tools",
      toolsUrl: "./index.html",
      privacyUrl: "./privacy.html",
      aboutUrl: "./about.html",
      email: "support@localcode.cc",
      suggestLabel: "Suggest a Tool",
      techNote: "HTML5 Canvas & WebAssembly"
    },
    {
      key: "localgame",
      name: "LocalGame",
      url: "https://localgame.cc",
      toolsLabel: "All Games",
      toolsUrl: "./index.html",
      privacyUrl: "./privacy.html",
      aboutUrl: "./about.html",
      email: "support@localgame.cc",
      suggestLabel: "Suggest a Game",
      techNote: "HTML5 Canvas & Web Audio"
    }
  ];

  const host = (window.location.hostname || "").toLowerCase();
  const attrSite = (document.documentElement.getAttribute("data-site") || "").toLowerCase();

  const currentSite =
    MATRIX.find(function (s) {
      return host.indexOf(s.key) !== -1;
    }) ||
    MATRIX.find(function (s) {
      return s.key === attrSite;
    }) ||
    MATRIX[0];

  const siblingSites = MATRIX.filter(function (s) {
    return s.key !== currentSite.key;
  });

  const siblingHtml = siblingSites
    .map(function (s) {
      return '<a class="lt-footer-link" href="' + s.url + '" target="_blank" rel="noopener">' + s.name + '</a>';
    })
    .join('<span class="lt-footer-dot">·</span>');

  const kofiHtml =
    '<div class="lt-footer-kofi-wrap" style="text-align:center;margin:20px 0;">' +
      '<a class="lt-footer-kofi" href="' + KOFI_URL + '" target="_blank" rel="noopener noreferrer">' +
        '<span class="lt-footer-kofi-icon">☕</span>' +
        '<span>Buy me a coffee</span>' +
      '</a>' +
    '</div>';

  const footerHtml =
    '<footer class="lt-footer">' +
      '<div class="lt-footer-nav">' +
        '<a class="lt-footer-link" href="' + currentSite.toolsUrl + '">' + currentSite.toolsLabel + '</a>' +
        '<span class="lt-footer-dot">·</span>' +
        '<a class="lt-footer-link" href="' + currentSite.privacyUrl + '">Privacy Policy</a>' +
        '<span class="lt-footer-dot">·</span>' +
        '<a class="lt-footer-link" href="' + currentSite.aboutUrl + '">About &amp; Terms</a>' +
        '<span class="lt-footer-dot">·</span>' +
        '<a class="lt-footer-email" href="mailto:' + currentSite.email + '">' + currentSite.suggestLabel + ' (' + currentSite.email + ')</a>' +
      '</div>' +
      '<div class="lt-footer-matrix">' +
        '<span class="lt-footer-matrix-label">More from LocalTools Studio:</span>' +
        siblingHtml +
      '</div>' +
      '<div class="lt-footer-copy">' +
        '© 2026 ' + currentSite.name + ' Studio · 100% Client-Side & Privacy-First (' + currentSite.techNote + ')' +
      '</div>' +
    '</footer>';

  const mount = document.getElementById("site-footer");
  if (mount) {
    mount.innerHTML = htmlWithSafety(footerHtml);
  } else {
    document.body.insertAdjacentHTML("beforeend", footerHtml);
  }

  function htmlWithSafety(str) {
    return str;
  }

  // 统一探测所有站点的“主功能区下方 / 说明区上方”位置
  const beforeTarget = document.querySelector(
    ".lt-grid-3.lt-info-section, .lt-info-section, .lt-grid-3, .lt-guide"
  );
  const afterTarget = document.querySelector(
    ".lg-game-card, #workspacePanel, .lt-workspace, #dropzone, .lt-dropzone"
  );

  if (!document.querySelector(".lt-footer-kofi-wrap")) {
    if (beforeTarget && beforeTarget.parentNode) {
      beforeTarget.insertAdjacentHTML("beforebegin", kofiHtml);
    } else if (afterTarget && afterTarget.parentNode) {
      afterTarget.insertAdjacentHTML("afterend", kofiHtml);
    }
  }
})();