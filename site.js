(function () {
  var t = document.querySelector(".nav-toggle"), n = document.getElementById("main-nav");
  if (t && n) {
    function setOpen(open) {
      n.classList.toggle("open", open);
      t.setAttribute("aria-expanded", open ? "true" : "false");
      t.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    t.addEventListener("click", function () {
      setOpen(!n.classList.contains("open"));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && n.classList.contains("open")) {
        setOpen(false);
        t.focus();
      }
    });
  }
  var f = document.getElementById("inquiry");
  if (!f) return;
  function err(id, msg) {
    var p = f.querySelector('[data-err="' + id + '"]'); if (p) p.textContent = msg || "";
    var c = document.getElementById(id); if (c) { if (msg) c.setAttribute("aria-invalid", "true"); else c.removeAttribute("aria-invalid"); }
  }
  function check() {
    var ok = true;
    var name = f.querySelector("#f-name"), phone = f.querySelector("#f-phone"), email = f.querySelector("#f-email");
    if (!name.value.trim()) { err("f-name", "Please enter your name."); ok = false; } else err("f-name");
    if (phone.value.replace(/\D/g, "").length < 10) { err("f-phone", "Please enter a phone number we can reach you at."); ok = false; } else err("f-phone");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { err("f-email", "Please enter a valid email address."); ok = false; } else err("f-email");
    return ok;
  }
  f.addEventListener("submit", function (e) {
    if (!check()) { e.preventDefault(); var bad = f.querySelector("[aria-invalid]"); if (bad) bad.focus(); return; }
    var b = f.querySelector("button"); b.disabled = true; b.textContent = "Sending...";
  });
})();
