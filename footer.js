document.addEventListener("DOMContentLoaded", function () {
  const year = new Date().getFullYear();

  const footerHTML = `
    <footer class="g-footer">
      <div class="g-footer__wrap">
        <div class="g-footer__cols">
          <div>
            <a class="g-footer__brand" href="/">
              <img src="/assets/logo.png" alt="" width="52" height="52" loading="lazy" />
              <span><strong>Menemen GSK</strong><small>Gelişim Spor Kulübü</small></span>
            </a>
            <p class="g-footer__about">4 yaş ve üzeri çocuk ve gençler için UEFA lisanslı antrenörler eşliğinde profesyonel futbol altyapı eğitimi.</p>
            <div class="g-footer__social">
              <a href="https://www.instagram.com/menemengelisimsk/" target="_blank" rel="noopener" aria-label="Instagram"><i class="ri-instagram-line" aria-hidden="true"></i></a>
              <a href="https://www.youtube.com/@menemengsk" target="_blank" rel="noopener" aria-label="YouTube"><i class="ri-youtube-fill" aria-hidden="true"></i></a>
            </div>
          </div>
          <nav aria-label="Kulüp">
            <h4>Kulüp</h4>
            <ul>
              <li><a href="/vizyon/">Hakkımızda</a></li>
              <li><a href="/antrenor/">Antrenörlerimiz</a></li>
              <li><a href="/cocuk-guvenligi/">Çocuk Güvenliği</a></li>
              <li><a href="/duyurular/">Haberler</a></li>
              <li><a href="/gallery/">Galeri</a></li>
            </ul>
          </nav>
          <nav aria-label="Akademi">
            <h4>Akademi</h4>
            <ul>
              <li><a href="/egitim-modelimiz/">Eğitim Modelimiz</a></li>
              <li><a href="/program/">Antrenman Programı</a></li>
              <li><a href="/#yas-gruplari">Yaş Grupları</a></li>
              <li><a href="/#performans">Performans Merkezi</a></li>
              <li><a href="/kayit/">Ön Kayıt</a></li>
            </ul>
          </nav>
          <div>
            <h4>İletişim</h4>
            <ul>
              <li>30 Ağustos Mah. 7202 Sk No:2<br />Menemen Belediyesi Ulukent Caner Ok Spor Tesisleri<br />Menemen / İzmir</li>
              <li><a href="tel:+905321641555">+90 532 164 15 55</a><br /><a href="tel:+905336488600">+90 533 648 86 00</a></li>
              <li><a href="mailto:menemengsk@gmail.com">menemengsk@gmail.com</a></li>
            </ul>
          </div>
        </div>
        <div class="g-footer__systems">
          <span class="g-footer__label">Kullandığımız sistemler</span>
          <div class="g-footer__logos">
            <div class="g-footer__sys">
              <img src="/assets/opt/deepsport-80.webp" srcset="/assets/opt/deepsport-80.webp 1x, /assets/opt/deepsport-160.webp 2x" alt="" width="48" height="44" loading="lazy" />
              <span><b>Deepsport</b><small>Performans testleri</small></span>
            </div>
            <div class="g-footer__sys">
              <img src="/assets/opt/soybis360-160.webp" srcset="/assets/opt/soybis360-160.webp 1x, /assets/opt/soybis360-320.webp 2x" alt="" width="48" height="44" loading="lazy" />
              <span><b>Soybis360</b><small>Spor okulları yönetim sistemi</small></span>
            </div>
          </div>
        </div>
        <div class="g-footer__bar">
          <p>© ${year} Menemen Gelişim Spor Kulübü. Tüm hakları saklıdır.</p>
          <p>Futbol Altyapı Akademisi · Menemen / İzmir</p>
        </div>
      </div>
    </footer>
  `;

  const footerPlaceholder = document.getElementById("footer-placeholder");
  if (footerPlaceholder) {
    footerPlaceholder.innerHTML = footerHTML;
  }
});
