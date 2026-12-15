/* Home page motion (Motion / motion.dev): hero intro + spotlight cards */
(function () {
  var root = document.documentElement;
  var M = window.Motion;
  var reduce =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ease = [0.22, 1, 0.36, 1];

  if (M && M.animate && !reduce) {
    var heroItems = document.querySelectorAll(".hero__content > *");
    var heroImg = document.querySelector(".hero__media img");
    if (heroImg) {
      M.animate(heroImg, { transform: ["scale(1.1)", "scale(1)"] }, { duration: 2.4, ease: ease });
    }
    if (heroItems.length) {
      M.animate(
        heroItems,
        { opacity: [0, 1], transform: ["translateY(32px)", "translateY(0px)"] },
        { duration: 0.85, ease: ease, delay: M.stagger(0.11, { startDelay: 0.1 }) }
      );
    }
  }
  root.classList.remove("js-intro");

  // Spotlight glow that follows the pointer (CSS reads --mx / --my)
  if (window.matchMedia && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".age-card").forEach(function (card) {
      card.classList.add("spotlight");
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
      });
    });
  }
})();
