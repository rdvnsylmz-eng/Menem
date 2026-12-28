document.addEventListener("DOMContentLoaded", function () {
  // Clean address bar: /index.html → /  and  /page/index.html → /page/
  (function cleanPrettyUrl() {
    var path = window.location.pathname;
    var search = window.location.search;
    var hash = window.location.hash;
    if (/\/index\.html$/i.test(path)) {
      var pretty = path.replace(/\/index\.html$/i, "/") || "/";
      history.replaceState(null, "", pretty + search + hash);
    } else if (/^\/index\.html$/i.test(path)) {
      history.replaceState(null, "", "/" + search + hash);
    }
  })();

  const navWrapper = document.querySelector(".nav-wrapper");
  if (!navWrapper) {
    console.error("HATA: '.nav-wrapper' elemanı bulunamadı.");
    return;
  }

  const registerUrl = "/kayit/";
  const trialUrl = "/kayit/#spor-okulu";

  // Menü yapısı: masaüstü çubuğu ve mobil menü aynı listeden üretilir.
  const NAV = [
    { label: "Ana Sayfa", href: "/", mobileOnly: true },
    {
      label: "Hakkımızda",
      href: "/vizyon/",
      items: [
        { label: "Vizyon &amp; Misyon", href: "/vizyon/" },
        { label: "Çocuk Güvenliği", href: "/cocuk-guvenligi/" },
        { label: "Tanıtım Videosu", href: "/#tanitim" },
        { label: "Galeri", href: "/gallery/" }
      ]
    },
    {
      label: "Futbol Akademisi",
      href: "/egitim-modelimiz/",
      items: [
        { label: "Eğitim Modelimiz", href: "/egitim-modelimiz/" },
        { label: "Antrenman Programı", href: "/program/" }
      ]
    },
    { label: "Takımlarımız", href: "/#yas-gruplari" },
    { label: "Antrenörlerimiz", href: "/antrenor/" },
    { label: "Performans Merkezi", href: "/#performans" },
    { label: "Haberler", href: "/duyurular/" },
    { label: "İletişim", href: "/iletisim/" }
  ];

  function normalizePath(pathname) {
    var p = pathname || "/";
    p = p.replace(/\/index\.html$/i, "/");
    p = p.replace(/\.html$/i, "/");
    if (p.length > 1 && !p.endsWith("/")) p += "/";
    if (p === "") p = "/";
    return p;
  }

  const current = normalizePath(window.location.pathname);

  function isCurrent(href) {
    if (href.indexOf("#") !== -1) return false;
    if (href === "/duyurular/") return current.indexOf(href) === 0;
    return normalizePath(href) === current;
  }

  function isCurrentGroup(entry) {
    return isCurrent(entry.href) || (entry.items || []).some(function (item) { return isCurrent(item.href); });
  }

  function desktopItem(entry) {
    const active = isCurrentGroup(entry) ? " active" : "";
    if (!entry.items) {
      return `<li class="link${active}"><a href="${entry.href}">${entry.label}</a></li>`;
    }
    return `
        <li class="link has-dropdown${active}">
          <a href="${entry.href}" aria-haspopup="true">${entry.label} <i class="ri-arrow-down-s-line" aria-hidden="true"></i></a>
          <div class="dropdown" role="menu">
            ${entry.items.map(function (item) { return `<a href="${item.href}" role="menuitem">${item.label}</a>`; }).join("")}
          </div>
        </li>`;
  }

  function mobileLink(item, className) {
    const here = isCurrent(item.href) ? ' aria-current="page"' : "";
    return `<a class="${className}" href="${item.href}"${here}>${item.label}</a>`;
  }

  function mobileItem(entry, index) {
    const active = isCurrentGroup(entry) ? " is-current" : "";
    if (!entry.items) {
      return `<li class="m-nav__item${active}">${mobileLink(entry, "m-nav__row")}</li>`;
    }
    const panelId = "m-nav-panel-" + index;
    return `
          <li class="m-nav__item m-nav__item--group${active}">
            <button class="m-nav__row" type="button" aria-expanded="false" aria-controls="${panelId}">
              <span>${entry.label}</span><span class="m-nav__chevron" aria-hidden="true"></span>
            </button>
            <div class="m-nav__panel" id="${panelId}">
              <ul class="m-nav__sub">
                ${entry.items.map(function (item) { return `<li>${mobileLink(item, "m-nav__sublink")}</li>`; }).join("")}
              </ul>
            </div>
          </li>`;
  }

  navWrapper.classList.add("site-header");
  navWrapper.innerHTML = `
    <nav class="main-nav" aria-label="Ana menü">
      <div class="nav__logo">
        <a href="/" aria-label="Menemen Gelişim Spor Kulübü — Ana sayfa"><img src="/assets/logo.png" alt="Menemen Gelişim Spor Kulübü" width="120" height="120" /></a>
      </div>
      <button class="menu-toggle" type="button" aria-label="Menüyü aç" aria-expanded="false" aria-controls="mobile-nav">
        <i class="ri-menu-line" aria-hidden="true"></i>
      </button>
      <ul class="nav__links" id="primary-nav">
        ${NAV.filter(function (entry) { return !entry.mobileOnly; }).map(desktopItem).join("")}
      </ul>
      <div class="nav__cta">
        <a href="${trialUrl}" class="btn btn--primary">Ücretsiz Deneme Antrenmanı</a>
      </div>
    </nav>
  `;

  // Mobil menü <body> altında durur: sticky başlığın içinde position:fixed
  // iOS Safari'de başlığa hapsoluyor.
  const mobileNav = document.createElement("div");
  mobileNav.className = "m-nav";
  mobileNav.id = "mobile-nav";
  mobileNav.setAttribute("role", "dialog");
  mobileNav.setAttribute("aria-modal", "true");
  mobileNav.setAttribute("aria-label", "Menü");
  mobileNav.innerHTML = `
    <div class="m-nav__head">
      <a class="m-nav__brand" href="/" aria-label="Menemen Gelişim Spor Kulübü — Ana sayfa">
        <img src="/assets/logo.png" alt="" width="54" height="54" />
        <span class="m-nav__brand-name">Menemen Gelişim SK</span>
      </a>
      <button class="m-nav__close" type="button" aria-label="Menüyü kapat">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>
      </button>
    </div>
    <div class="m-nav__body">
      <nav class="m-nav__main" aria-label="Mobil menü">
        <ul class="m-nav__list">
          ${NAV.map(mobileItem).join("")}
        </ul>
      </nav>
      <div class="m-nav__foot">
        <div class="m-nav__club">
          <div>
            <p class="m-nav__name">Menemen Gelişim SK</p>
            <p class="m-nav__tagline">Gelecek, burada gelişiyor.</p>
            <p class="m-nav__place">Caner Ok Spor Tesisleri · Menemen</p>
          </div>
          <div class="m-nav__social">
            <a href="https://www.instagram.com/menemengelisimsk/" target="_blank" rel="noopener" aria-label="Instagram">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><path d="M16.9 7.1h.01" stroke-width="2.4" stroke-linecap="round"/></svg>
            </a>
            <a href="https://www.youtube.com/@menemengsk" target="_blank" rel="noopener" aria-label="YouTube">
              <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="3.5"/><path d="M10.2 9.3v5.4l4.6-2.7z" fill="currentColor" stroke="none"/></svg>
            </a>
          </div>
        </div>
        <div class="m-nav__actions">
          <a class="m-nav__tel" href="tel:+905321641555" aria-label="Telefonla ara: 0532 164 15 55">
            <span>0532 164 15 55</span>
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M5 3.5h3.6l1.7 4.4-2.2 1.6a12 12 0 0 0 6.4 6.4l1.6-2.2 4.4 1.7V19a1.8 1.8 0 0 1-1.9 1.8C10.5 20.3 3.7 13.5 3.2 5.4A1.8 1.8 0 0 1 5 3.5z"/></svg>
          </a>
          <a class="m-nav__cta" href="${trialUrl}">Ücretsiz Deneme Antrenmanı</a>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(mobileNav);

  // Sitewide duyuru şeridi (duyurular sayfası ve alt sayfaları hariç; sayfada yoksa ekle)
  const onDuyurular = /^\/duyurular(\/.*)?$/i.test(normalizePath(window.location.pathname));
  if (!onDuyurular && !document.querySelector(".site-announce")) {
    const announce = document.createElement("aside");
    announce.className = "site-announce";
    announce.setAttribute("aria-label", "Duyuru");
    announce.innerHTML = `
      <div class="container site-announce__inner">
        <p><span class="site-announce__badge">Haber</span> Dört sporcumuz Fenerbahçe Fikirtepe Tesisleri’nde iki günlük antrenman deneyimi yaşadı.</p>
        <a href="/duyurular/fenerbahce-antrenman-deneyimi/">Detayı oku <i class="ri-arrow-right-line" aria-hidden="true"></i></a>
      </div>
    `;
    navWrapper.insertAdjacentElement("afterend", announce);
  }

  // Eski Google Form / target=_blank kayıt linklerini temizle
  document.querySelectorAll('a[href*="docs.google.com/forms"], a[href*="viewform"]').forEach(function (link) {
    const label = (link.textContent || "").toLowerCase();
    if (label.includes("kayıt") || label.includes("kayit") || link.classList.contains("btn")) {
      link.setAttribute("href", registerUrl);
      link.removeAttribute("target");
      link.removeAttribute("rel");
    }
  });
  document.querySelectorAll('a[href="/kayit/"], a[href="kayit.html"]').forEach(function (link) {
    link.setAttribute("href", registerUrl);
    link.removeAttribute("target");
    if ((link.getAttribute("rel") || "").includes("noopener")) {
      link.removeAttribute("rel");
    }
  });

  const menuToggle = navWrapper.querySelector(".menu-toggle");
  const closeButton = mobileNav.querySelector(".m-nav__close");
  const mobileList = mobileNav.querySelector(".m-nav__list");
  const groupButtons = mobileNav.querySelectorAll("button.m-nav__row");
  const desktopMq = window.matchMedia("(min-width: 901px)");
  let inertElements = [];

  function isMobileNavOpen() {
    return mobileNav.classList.contains("is-open");
  }

  // Liste ekrana sığmadığında alttaki solma, devamı olduğunu gösterir.
  function updateScrollHint() {
    const rest = mobileList.scrollHeight - mobileList.clientHeight - mobileList.scrollTop;
    mobileNav.classList.toggle("has-more", rest > 4);
  }

  function setOpenGroup(button) {
    groupButtons.forEach(function (other) {
      const open = other === button;
      other.setAttribute("aria-expanded", open ? "true" : "false");
      other.parentElement.classList.toggle("is-open", open);
    });
    mobileNav.classList.toggle("has-open-group", !!button);
  }

  function dismissPromoPopup() {
    const popup = document.getElementById("popupOverlay");
    if (popup && popup.style.display !== "none") {
      popup.style.display = "none";
    }
  }

  function openMobileNav() {
    dismissPromoPopup();
    setOpenGroup(null);
    mobileList.scrollTop = 0;
    mobileNav.classList.add("is-open");
    menuToggle.setAttribute("aria-expanded", "true");
    document.documentElement.classList.add("nav-open");
    document.body.classList.add("nav-open");
    inertElements = Array.from(document.body.children).filter(function (el) {
      return el !== mobileNav && !el.inert;
    });
    inertElements.forEach(function (el) { el.inert = true; });
    updateScrollHint();
    closeButton.focus({ preventScroll: true });
  }

  function closeMobileNav(returnFocus) {
    if (!isMobileNavOpen()) return;
    mobileNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    document.documentElement.classList.remove("nav-open");
    document.body.classList.remove("nav-open");
    inertElements.forEach(function (el) { el.inert = false; });
    inertElements = [];
    if (returnFocus) menuToggle.focus({ preventScroll: true });
  }

  menuToggle.addEventListener("click", openMobileNav);
  closeButton.addEventListener("click", function () { closeMobileNav(true); });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMobileNav(true);
  });

  groupButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setOpenGroup(button.getAttribute("aria-expanded") === "true" ? null : button);
    });
  });

  mobileNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () { closeMobileNav(false); });
  });

  mobileList.addEventListener("scroll", updateScrollHint, { passive: true });
  mobileList.addEventListener("transitionend", updateScrollHint);

  window.addEventListener("resize", function () {
    if (desktopMq.matches) closeMobileNav(false);
    else updateScrollHint();
  });
});
