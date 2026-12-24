// "Back to main site" button shown on every demo page.
(function () {
  var a = document.createElement("a");
  a.href = "/";
  a.textContent = "← Back to BizBein";
  a.style.cssText =
    "position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:2147483647;" +
    "padding:12px 18px;border-radius:999px;background:#636da7;color:#fff;border:2px solid #fff;" +
    "font:600 14px/1.2 system-ui,sans-serif;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.35)";
  document.body.appendChild(a);
})();
