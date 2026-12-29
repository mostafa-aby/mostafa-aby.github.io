/* ============================================================
   The theme toggle, and a fit for the two summary sentences.

   All page content is real HTML, so the site works fully with
   JavaScript off, which is how search engines see it.

   Dark is the default (data-theme on the html tag, set in build.js).
   Clicking switches to light and the choice is remembered. The button's visible text is handled by CSS, so
   it is already correct before this file runs; this only wires up
   the click and keeps the screen-reader label in sync.
   ============================================================ */

(function () {
  var root = document.documentElement;
  var btn = document.getElementById("theme-toggle");
  if (!btn) return;

  function current() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function label() {
    btn.setAttribute(
      "aria-label",
      current() === "light" ? "Switch to dark mode" : "Switch to light mode"
    );
  }

  btn.addEventListener("click", function () {
    var next = current() === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      /* private browsing, the toggle still works for this visit */
    }
    label();
  });

  label();
})();

/* Computers: each of the two summary sentences stays on one line. The fonts of
   Macs and iPads are wider, so there both sentences get a little smaller
   together, never under 16px, until they fit. Without JavaScript they wrap. */
(function () {
  var root = document.documentElement;
  var lines = document.querySelectorAll(".statement");
  if (!lines.length || !window.matchMedia) return;

  function wraps() {
    for (var i = 0; i < lines.length; i++) {
      var oneLine = parseFloat(getComputedStyle(lines[i]).lineHeight);
      if (lines[i].clientHeight > 1.6 * oneLine) return true;
    }
    return false;
  }

  function fit() {
    root.style.removeProperty("--summary");
    if (!window.matchMedia("(min-width: 1151px)").matches) return;
    for (var px = 16.75; px >= 16 && wraps(); px -= 0.25) {
      root.style.setProperty("--summary", px + "px");
    }
    if (wraps()) root.style.removeProperty("--summary");
  }

  fit();
  window.addEventListener("resize", fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();

/* A looping demo is motion the visitor did not ask for. If their system says
   they would rather not have it, stop it and hand them the controls instead. */
(function () {
  try {
    if (!window.matchMedia) return;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var vids = document.querySelectorAll("video[autoplay]");
    for (var i = 0; i < vids.length; i++) {
      vids[i].removeAttribute("autoplay");
      vids[i].setAttribute("controls", "");
      vids[i].pause();
    }
  } catch (e) {}
})();
