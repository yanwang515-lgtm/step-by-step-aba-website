(function () {
  var t = document.querySelector(".nav-toggle"), n = document.getElementById("main-nav");
  if (t && n) t.addEventListener("click", function () {
    var open = n.classList.toggle("open");
    t.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("nav-open", open);
  });

  var widget = document.getElementById("text-us");
  if (widget) {
    var bubble = document.getElementById("text-us-bubble");
    var panel = document.getElementById("text-us-panel");
    var closeBtn = widget.querySelector(".text-us-close");
    var copyBtn = document.getElementById("text-us-copy");
    var statusEl = document.getElementById("text-us-status");
    var smsHref = "sms:+16262353705";
    var displayNumber = "(626) 235-3705";
    var coarse = window.matchMedia("(pointer: coarse)");
    var narrow = window.matchMedia("(max-width: 760px)");

    function prefersDirectSms() {
      return coarse.matches || narrow.matches || /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    }

    function setOpen(open) {
      if (!panel || !bubble) return;
      panel.hidden = !open;
      bubble.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        var first = panel.querySelector("a,button");
        if (first) first.focus();
      } else if (document.activeElement && panel.contains(document.activeElement)) {
        bubble.focus();
      }
    }

    function syncMode() {
      if (!bubble) return;
      if (prefersDirectSms()) {
        bubble.setAttribute("href", smsHref);
        bubble.removeAttribute("aria-haspopup");
        bubble.removeAttribute("aria-controls");
        bubble.removeAttribute("aria-expanded");
        setOpen(false);
      } else {
        bubble.setAttribute("href", smsHref);
        bubble.setAttribute("aria-haspopup", "dialog");
        bubble.setAttribute("aria-controls", "text-us-panel");
        bubble.setAttribute("aria-expanded", panel && !panel.hidden ? "true" : "false");
      }
    }

    if (bubble && panel) {
      syncMode();
      if (coarse.addEventListener) {
        coarse.addEventListener("change", syncMode);
        narrow.addEventListener("change", syncMode);
      } else if (coarse.addListener) {
        coarse.addListener(syncMode);
        narrow.addListener(syncMode);
      }

      bubble.addEventListener("click", function (e) {
        if (prefersDirectSms()) return;
        e.preventDefault();
        setOpen(panel.hidden);
      });

      if (closeBtn) closeBtn.addEventListener("click", function () { setOpen(false); });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && panel && !panel.hidden) {
          setOpen(false);
          bubble.focus();
        }
      });

      document.addEventListener("click", function (e) {
        if (!panel.hidden && !widget.contains(e.target)) setOpen(false);
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        function done(ok) {
          if (statusEl) statusEl.textContent = ok ? "Number copied." : "Copy this number: " + displayNumber;
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(displayNumber).then(function () { done(true); }).catch(function () { done(false); });
        } else {
          var ta = document.createElement("textarea");
          ta.value = displayNumber;
          ta.setAttribute("readonly", "");
          ta.style.position = "absolute";
          ta.style.left = "-9999px";
          document.body.appendChild(ta);
          ta.select();
          var ok = false;
          try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
          document.body.removeChild(ta);
          done(ok);
        }
      });
    }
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
