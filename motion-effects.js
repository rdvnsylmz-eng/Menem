/* Home page motion: hero intro, count-up stats, spotlight cards (Motion / motion.dev) */
(function () {
  var root = document.documentElement;
  var M = window.Motion;
  var reduce =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ease = [0.22, 1, 0.36, 1];

  function endIntro() {
    root.classList.remove("js-intro");
  }

  if (!M || !M.animate || reduce) {
    endIntro();
  } else {
    // Hero intro: content rises in, photo slowly settles
    var heroItems = document.querySelectorAll(".hero__content > *");
    var heroImg = document.querySelector(".hero__media img");
    if (heroImg) {
      M.animate(heroImg, { transform: ["scale(1.12)", "scale(1)"] }, { duration: 2.4, ease: ease });
    }
    if (heroItems.length) {
      M.animate(
        heroItems,
        { opacity: [0, 1], transform: ["translateY(36px)", "translateY(0px)"] },
        { duration: 0.8, ease: ease, delay: M.stagger(0.12, { startDelay: 0.15 }) }
      );
    }
    endIntro();

    // Count-up numbers when the stats band enters the screen
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      if (!target) return;
      M.inView(
        el,
        function () {
          M.animate(0, target, {
            duration: 1.4,
            ease: ease,
            onUpdate: function (v) {
              el.textContent = Math.round(v);
            }
          });
        },
        { amount: 0.6 }
      );
    });

    // Stats: stagger each block in
    var stats = document.querySelectorAll(".stat");
    if (stats.length) {
      M.inView(
        ".stats-band",
        function () {
          M.animate(
            stats,
            { opacity: [0, 1], transform: ["translateY(20px)", "translateY(0px)"] },
            { duration: 0.6, ease: ease, delay: M.stagger(0.1) }
          );
        },
        { amount: 0.4 }
      );
    }
  }

  // Spotlight: glow follows the pointer on cards (CSS reads --mx / --my)
  if (window.matchMedia && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".age-card, .coach-card").forEach(function (card) {
      card.classList.add("spotlight");
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
      });
    });
  }
})();
