/* Accessible lightbox for links with [data-lightbox="group"] */
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll("a[data-lightbox]"));
  if (!links.length) return;

  var box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Fotoğraf görüntüleyici");
  box.hidden = true;
  box.innerHTML =
    '<figure class="lightbox__figure"><img class="lightbox__img" alt=""><figcaption class="lightbox__caption"></figcaption></figure>' +
    '<button type="button" class="lightbox__btn lightbox__close" aria-label="Kapat"><i class="ri-close-line" aria-hidden="true"></i></button>' +
    '<button type="button" class="lightbox__btn lightbox__prev" aria-label="Önceki fotoğraf"><i class="ri-arrow-left-line" aria-hidden="true"></i></button>' +
    '<button type="button" class="lightbox__btn lightbox__next" aria-label="Sonraki fotoğraf"><i class="ri-arrow-right-line" aria-hidden="true"></i></button>';
  document.body.appendChild(box);

  var img = box.querySelector(".lightbox__img");
  var cap = box.querySelector(".lightbox__caption");
  var closeBtn = box.querySelector(".lightbox__close");
  var group = [];
  var index = 0;
  var lastFocus = null;
  var M = window.Motion;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function show(i, dir) {
    index = (i + group.length) % group.length;
    var link = group[index];
    var thumb = link.querySelector("img");
    img.src = link.getAttribute("href");
    img.alt = (thumb && thumb.alt) || "";
    cap.textContent = link.getAttribute("data-caption") || img.alt;
    if (M && M.animate && !reduce) {
      M.animate(
        img,
        { opacity: [0, 1], transform: ["translateX(" + (dir || 0) * 30 + "px) scale(0.98)", "translateX(0px) scale(1)"] },
        { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
      );
    }
  }

  function open(link) {
    var name = link.getAttribute("data-lightbox");
    group = links.filter(function (l) { return l.getAttribute("data-lightbox") === name; });
    lastFocus = document.activeElement;
    box.hidden = false;
    // force reflow so the fade-in transition runs
    void box.offsetWidth;
    box.classList.add("is-open");
    document.body.classList.add("lightbox-open");
    show(group.indexOf(link), 0);
    closeBtn.focus();
  }

  function close() {
    box.classList.remove("is-open");
    document.body.classList.remove("lightbox-open");
    setTimeout(function () { box.hidden = true; img.removeAttribute("src"); }, 300);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  links.forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      open(link);
    });
  });
  closeBtn.addEventListener("click", close);
  box.querySelector(".lightbox__prev").addEventListener("click", function () { show(index - 1, -1); });
  box.querySelector(".lightbox__next").addEventListener("click", function () { show(index + 1, 1); });
  box.addEventListener("click", function (e) {
    if (e.target === box || e.target.classList.contains("lightbox__figure")) close();
  });
  document.addEventListener("keydown", function (e) {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(index - 1, -1);
    else if (e.key === "ArrowRight") show(index + 1, 1);
    else if (e.key === "Tab") {
      var f = box.querySelectorAll("button");
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Swipe on touch screens
  var x0 = null;
  box.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    x0 = null;
  });
})();
