/**
 * partials.js — Injects shared navbar + footer
 * Set data-base="" on body for index.html, data-base="../" for subpages
 */
(function () {
  const base = document.body.dataset.base || '';

  const navHTML = `
  <nav class="navbar">
    <div class="container nav-wrap">
      <a href="${base}index.html" class="logo">
        <span class="logo-mark">HK</span>
        <span>Harris<span class="gradient-text">.dev</span></span>
      </a>
      <ul class="nav-links">
        <li><a href="${base}index.html">Accueil</a></li>
        <li><a href="${base}pages/formation.html">Formation</a></li>
        <li><a href="${base}pages/stages.html">Stages</a></li>
        <li><a href="${base}pages/bloc1.html">Bloc 1</a></li>
        <li><a href="${base}pages/bloc2.html">Bloc 2</a></li>
        <li><a href="${base}pages/bloc3.html">Bloc 3</a></li>
        <li><a href="${base}pages/anglais.html">Anglais</a></li>
        <li><a href="${base}pages/contact.html">Contact</a></li>
        <li class="nav-cta">
          <a href="${base}assets/docs/cv-harris-kossoko.pdf" download class="btn btn-primary">
            <i class="fa-solid fa-download"></i> CV
          </a>
        </li>
      </ul>
      <button class="burger" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>`;

  const footHTML = `
  <footer>
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="${base}index.html" class="logo" style="margin-bottom:1rem">
            <span class="logo-mark">HK</span>
            <span>Harris<span class="gradient-text">.dev</span></span>
          </a>
          <p style="color:var(--text-muted);max-width:360px;margin-top:0.8rem;font-size:0.9rem">
            Portfolio numérique d'Harris Kossoko, développeur web en formation.
            Stages, blocs de compétences et projets.
          </p>
        </div>
        <div>
          <h4>Navigation</h4>
          <ul>
            <li><a href="${base}index.html">Accueil</a></li>
            <li><a href="${base}pages/formation.html">Formation</a></li>
            <li><a href="${base}pages/stages.html">Stages</a></li>
            <li><a href="${base}pages/bloc1.html">Bloc 1</a></li>
            <li><a href="${base}pages/bloc2.html">Bloc 2</a></li>
            <li><a href="${base}pages/bloc3.html">Bloc 3</a></li>
            <li><a href="${base}pages/anglais.html">Anglais</a></li>
            <li><a href="${base}pages/contact.html">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href="mailto:harriskossoko@gmail.com">harriskossoko@gmail.com</a></li>
            <li><a href="tel:+33776243240">07 76 24 32 40</a></li>
            <li>Le Mans (Sarthe), France</li>
            <li><a href="${base}assets/docs/cv-harris-kossoko.pdf" download>Télécharger le CV</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© <span id="year"></span> Harris Kossoko. Tous droits réservés.</span>
        <div class="socials">
          <a href="mailto:harriskossoko@gmail.com" aria-label="Email"><i class="fa-solid fa-envelope"></i></a>
          <a href="https://github.com/" target="_blank" rel="noopener" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>
          <a href="https://linkedin.com/in/" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
        </div>
      </div>
    </div>
  </footer>

  <!-- PDF viewer modal -->
  <div class="pdf-modal" id="pdf-modal" role="dialog" aria-modal="true" aria-label="Visualiseur PDF">
    <div class="pdf-modal-head">
      <strong class="pdf-title">Document</strong>
      <button class="close-btn" aria-label="Fermer">✕</button>
    </div>
    <iframe title="Aperçu PDF"></iframe>
  </div>

  <!-- Back to top -->
  <button id="back-top" aria-label="Retour en haut"><i class="fa-solid fa-arrow-up"></i></button>`;

  const navSlot = document.getElementById('site-nav');
  const footSlot = document.getElementById('site-footer');
  if (navSlot) navSlot.outerHTML = navHTML;
  if (footSlot) footSlot.outerHTML = footHTML;
})();
