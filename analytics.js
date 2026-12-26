(function () {
  function track(name) {
    if (typeof gtag === "function") gtag("event", name, { transport_type: "beacon" });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="tel:"]');
    if (a) track("click_to_call");
  });
  var f = document.getElementById("inquiry");
  if (f) f.addEventListener("submit", function () {
    track("generate_lead");
  });
})();
