/* Home page motion (Motion / motion.dev): hero intro */
(function () {
  var root = document.documentElement;
  var M = window.Motion;
  var reduce =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ease = [0.22, 1, 0.36, 1];

  function intro() {
  if (M && M.animate && !reduce) {
    var heroItems = document.querySelectorAll(".g-hero .g-wrap > *");
    var heroImg = document.querySelector(".g-hero > img");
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
  }
  if (root.classList.contains("splash-on")) {
    document.addEventListener("splash:done", intro, { once: true });
  } else {
    intro();
  }
})();
