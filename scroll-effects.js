document.addEventListener("DOMContentLoaded", function () {
  const revealEls = document.querySelectorAll(".reveal");
  const Motion = window.Motion;
  const reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function showAll() {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  if (!revealEls.length) {
    // nothing to reveal
  } else if (reduceMotion) {
    showAll();
  } else if (Motion && Motion.animate && Motion.inView) {
    // Motion (motion.dev) powered reveal: fade + slide up, staggered per group
    document.documentElement.classList.add("has-motion");
    const ease = [0.22, 1, 0.36, 1];

    function reveal(el) {
      if (el.dataset.revealed) return;
      el.dataset.revealed = "1";
      const siblings = el.parentElement
        ? Array.prototype.filter.call(el.parentElement.children, function (c) {
            return c.classList.contains("reveal");
          })
        : [el];
      const index = Math.max(0, siblings.indexOf(el));
      Motion.animate(
        el,
        { opacity: [0, 1], transform: ["translateY(28px)", "translateY(0px)"] },
        { duration: 0.7, ease: ease, delay: Math.min(index, 5) * 0.08 }
      ).finished.then(function () {
        el.classList.add("is-visible");
        // Drop inline transform so it cannot extend scroll overflow
        el.style.transform = "";
        el.style.opacity = "";
      });
    }

    revealEls.forEach(function (el) {
      Motion.inView(
        el,
        function () {
          reveal(el);
        },
        { amount: 0.12 }
      );
    });

    // Failsafe: anything already on/above screen that hasn't animated yet
    setTimeout(function () {
      revealEls.forEach(function (el) {
        if (!el.dataset.revealed && el.getBoundingClientRect().top < window.innerHeight) {
          reveal(el);
        }
      });
    }, 2500);
  } else if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
    setTimeout(showAll, 2500);
  } else {
    showAll();
  }

  const backToTop = document.createElement("button");
  backToTop.type = "button";
  backToTop.className = "back-to-top";
  backToTop.setAttribute("aria-label", "Sayfa başına dön");
  backToTop.innerHTML = '<i class="ri-arrow-up-line" aria-hidden="true"></i>';
  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.body.appendChild(backToTop);

  const siteHeader =
    document.querySelector(".site-header") ||
    document.querySelector(".nav-wrapper");

  function handleScroll() {
    const scrolled = window.scrollY > 10;
    if (siteHeader) siteHeader.classList.toggle("scrolled", scrolled);
    backToTop.classList.toggle("visible", window.scrollY > 400);
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();
});
