// Self-hosted, cookieless visit statistics. Added after the page has loaded; the page never depends on it.
// Private pages (quotes with access links, admin, client concepts and demos) are never counted.
(function () {
  var PRIVATE = /^\/(admin|offerte|concept|demo|preview)(\/|$)/;
  function ownPath(url) {
    try {
      var u = new URL(url, location.origin);
      return u.origin === location.origin ? u.pathname : "";
    } catch (e) {
      return "";
    }
  }
  window.mdAnalyticsFilter = function (type, payload) {
    if (PRIVATE.test(location.pathname) || PRIVATE.test(ownPath(payload.url || ""))) return false;
    if (payload.referrer && PRIVATE.test(ownPath(payload.referrer))) payload.referrer = "";
    return payload;
  };
  function add() {
    if (PRIVATE.test(location.pathname)) return;
    var s = document.createElement("script");
    s.src = "https://stats.mariohodzelmans.nl/script.js";
    s.async = true;
    s.setAttribute("data-website-id", "66adfa19-45fe-469c-ae9c-cc3d9785e406");
    s.setAttribute("data-domains", "mediadustry.com,www.mediadustry.com");
    s.setAttribute("data-exclude-search", "true");
    s.setAttribute("data-exclude-hash", "true");
    s.setAttribute("data-before-send", "mdAnalyticsFilter");
    document.head.appendChild(s);
  }
  if (document.readyState === "complete") add();
  else addEventListener("load", add);
})();
