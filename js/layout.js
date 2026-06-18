/* ============================================================
   Shared layout: mega-menu header + mega footer + interactions.
   Injected on every page so there's a single source of truth.
   Paths are root-absolute (work under Vite dev & build-at-root).
   ============================================================ */

const HEADER_HTML = /*html*/ `
<header class="nav" id="nav">
  <div class="container nav__inner">
    <a href="/index.html" class="nav__logo" aria-label="re:spondelligent home">
      <img src="/assets/img/logo.png" alt="re:spondelligent" />
    </a>

    <nav class="nav__menu" aria-label="Primary">
      <!-- PRODUCTS — all product/feature links → feature page -->
      <div class="has-mega">
        <button class="nav__link" aria-expanded="false">Products <i class="caret"></i></button>
        <div class="mega">
          <div class="mega__grid mega__grid--products">
            <div class="mega__col">
              <span class="mega__head">Review Management Goals</span>
              <a href="/pages/readvisor.html">Review Monitoring</a>
              <a href="/pages/readvisor.html">Review Analytics</a>
              <a href="/pages/readvisor.html">Review Responding</a>
            </div>
            <div class="mega__col">
              <span class="mega__head">Top Features</span>
              <a href="/pages/readvisor.html">re:Advisor</a>
              <a href="/pages/readvisor.html">re:Score</a>
              <a href="/pages/readvisor.html">Review Widgets</a>
              <a href="/pages/readvisor.html">Benchmarking</a>
              <a href="/pages/readvisor.html">Response Templates</a>
              <a href="/pages/readvisor.html">AI Responses</a>
              <a href="/pages/readvisor.html">Certificates</a>
              <a href="/pages/readvisor.html">Opening Hours</a>
            </div>
            <div class="mega__col">
              <span class="mega__head">IWantTo.Review</span>
              <a href="/pages/readvisor.html">Overview</a>
              <a href="/pages/readvisor.html">aleno Integration</a>
              <a href="/pages/readvisor.html">Leat Integration</a>
            </div>
            <a class="mega__promo" href="/pages/readvisor.html">
              <span class="mega__promo-tag">Integrations</span>
              <p>re:spondelligent provides integrations with reservation systems, business intelligence software, and email services.</p>
              <span class="mega__promo-link">Read more →</span>
            </a>
          </div>
        </div>
      </div>

      <!-- SOLUTIONS — all solution/customer links → solution page -->
      <div class="has-mega">
        <button class="nav__link" aria-expanded="false">Solutions <i class="caret"></i></button>
        <div class="mega">
          <div class="mega__grid mega__grid--solutions">
            <div class="mega__col">
              <span class="mega__head">Restaurants</span>
              <a href="/pages/hotels.html">Restaurant Chains</a>
              <a href="/pages/hotels.html">Ambitious Restaurants</a>
              <a href="/pages/hotels.html">Hotel Restaurants</a>
            </div>
            <div class="mega__col">
              <span class="mega__head">Hospitality</span>
              <a href="/pages/hotels.html">Hotels</a>
              <a href="/pages/hotels.html">Guest Houses</a>
              <a href="/pages/hotels.html">Campings</a>
            </div>
            <div class="mega__col">
              <span class="mega__head">Retail &amp; Services</span>
              <a href="/pages/hotels.html">Chain Stores</a>
            </div>
            <a class="mega__promo" href="/pages/guide-delete-google-review.html">
              <span class="mega__promo-tag">Success Stories</span>
              <p>re:spondelligent helped Vapiano improve ratings, increase review volume, and ensure consistent, high-quality responses across international markets.</p>
              <span class="mega__promo-link">Read more →</span>
            </a>
          </div>
        </div>
      </div>

      <!-- RESOURCES — articles → guide page, comparisons → compare page -->
      <div class="has-mega">
        <button class="nav__link" aria-expanded="false">Resources <i class="caret"></i></button>
        <div class="mega">
          <div class="mega__grid mega__grid--resources">
            <div class="mega__col">
              <span class="mega__head">Resources</span>
              <a href="/pages/guide-delete-google-review.html"><b>Studies</b></a>
              <a href="/pages/guide-delete-google-review.html">Men complain, women recommend.</a>
              <a href="/pages/guide-delete-google-review.html">Gastro WebReview 2024 🇦🇪</a>
              <a href="/pages/guide-delete-google-review.html" class="mega__all">All Studies →</a>
            </div>
            <div class="mega__col">
              <span class="mega__head">Success Stories</span>
              <a href="/pages/guide-delete-google-review.html">Vapiano Global</a>
              <a href="/pages/guide-delete-google-review.html">Familie Wiesner Gastronomie</a>
              <a href="/pages/guide-delete-google-review.html" class="mega__all">All Success Stories →</a>
              <span class="mega__head" style="margin-top:18px">Interviews</span>
              <a href="/pages/guide-delete-google-review.html">Hotel Sacher Wien</a>
              <a href="/pages/guide-delete-google-review.html">aleno</a>
            </div>
            <div class="mega__col">
              <span class="mega__head">Industry Expertise</span>
              <a href="/pages/guide-delete-google-review.html"><b>Guides</b></a>
              <a href="/pages/guide-delete-google-review.html">Google Business Profile</a>
              <a href="/pages/guide-delete-google-review.html">How to Delete a Google Review</a>
              <a href="/pages/guide-delete-google-review.html" class="mega__all">All Guides →</a>
            </div>
            <div class="mega__col">
              <span class="mega__head">Expert Tips</span>
              <a href="/pages/guide-delete-google-review.html">Online Reputation Management</a>
              <a href="/pages/guide-delete-google-review.html">How to Collect Guest Data</a>
              <a href="/pages/guide-delete-google-review.html" class="mega__all">All Articles →</a>
              <span class="mega__head" style="margin-top:18px">Comparisons</span>
              <a href="/pages/compare-trustyou.html">vs TrustYou</a>
              <a href="/pages/compare-trustyou.html">vs Yext</a>
            </div>
          </div>
        </div>
      </div>

      <a class="nav__link" href="/pages/pricing.html">Pricing</a>
    </nav>

    <div class="nav__actions">
      <span class="nav__lang"><b>EN</b> / DE</span>
      <a href="/pages/pricing.html#quote" class="btn btn--ghost">Book Demo</a>
      <a href="/pages/pricing.html" class="btn btn--primary">Free Trial</a>
    </div>

    <button class="nav__burger" id="burger" aria-label="Open menu"><span></span><span></span><span></span></button>
  </div>

  <!-- MOBILE -->
  <nav class="nav__mobile" id="navMobile" aria-label="Mobile">
    <details><summary>Products</summary>
      <a href="/pages/readvisor.html">re:Advisor</a><a href="/pages/readvisor.html">re:Score</a><a href="/pages/readvisor.html">Review Widgets</a>
      <a href="/pages/readvisor.html">Benchmarking</a><a href="/pages/readvisor.html">AI Responses</a><a href="/pages/readvisor.html">Integrations</a>
    </details>
    <details><summary>Solutions</summary>
      <a href="/pages/hotels.html">Hotels</a><a href="/pages/hotels.html">Restaurant Chains</a><a href="/pages/hotels.html">Hotel Restaurants</a><a href="/pages/hotels.html">Chain Stores</a>
    </details>
    <details><summary>Resources</summary>
      <a href="/pages/guide-delete-google-review.html">Guides</a><a href="/pages/compare-trustyou.html">Comparisons</a>
      <a href="/pages/guide-delete-google-review.html">Studies</a><a href="/pages/guide-delete-google-review.html">Success Stories</a><a href="/pages/guide-delete-google-review.html">Interviews</a><a href="/pages/guide-delete-google-review.html">Expert Tips</a>
    </details>
    <a href="/pages/pricing.html">Pricing</a>
    <a href="/pages/pricing.html" class="btn btn--primary">Free Trial</a>
    <a href="/pages/pricing.html#quote" class="btn btn--ghost">Book Demo</a>
  </nav>
</header>`;

const FOOTER_HTML = /*html*/ `
<footer class="footer">
  <div class="container footer__top">
    <div class="footer__brand">
      <img src="/assets/img/logo.png" alt="re:spondelligent" class="footer__logo" />
      <p class="footer__addr"><strong>Based in:</strong><br>re:spondelligent LLC<br>Büelstrasse 8<br>6442 Gersau, Switzerland</p>
      <p class="footer__phone">✆ +41 41 588 16 62</p>
      <div class="footer__badges">
        <img src="/assets/badges/swiss_made.png" alt="Swiss Made Software" />
        <img src="/assets/badges/innosuisse.png" alt="Innosuisse supported" />
      </div>
    </div>
    <div class="footer__cols">
      <div class="footer__col">
        <h4>Goals</h4>
        <a href="/pages/readvisor.html">Review Monitoring</a><a href="/pages/readvisor.html">Review Analytics</a><a href="/pages/readvisor.html">Review Responding</a>
      </div>
      <div class="footer__col">
        <h4>Top Features</h4>
        <a href="/pages/readvisor.html">re:Advisor</a><a href="/pages/readvisor.html">re:Score</a><a href="/pages/readvisor.html">Review Widgets</a>
        <a href="/pages/readvisor.html">Benchmarking</a><a href="/pages/readvisor.html">Response Templates</a><a href="/pages/readvisor.html">AI-Responses</a>
        <a href="/pages/readvisor.html">Certificates</a><a href="/pages/readvisor.html">Opening Hours</a>
      </div>
      <div class="footer__col">
        <h4>Customers</h4>
        <a href="/pages/hotels.html">Restaurant Groups</a><a href="/pages/hotels.html">Single Restaurants</a><a href="/pages/hotels.html">Hotel Restaurants</a>
        <a href="/pages/hotels.html">Hotels</a><a href="/pages/hotels.html">Guest Houses</a><a href="/pages/hotels.html">Campsites</a><a href="/pages/hotels.html">Chain Stores</a>
      </div>
      <div class="footer__col">
        <h4>IWantTo.Review</h4>
        <a href="/pages/readvisor.html">Overview</a><a href="/pages/readvisor.html">aleno Integration</a><a href="/pages/readvisor.html">Leat Integration</a>
        <h4 style="margin-top:22px">Resources</h4>
        <a href="/pages/guide-delete-google-review.html">Studies</a><a href="/pages/guide-delete-google-review.html">Success Stories</a><a href="/pages/guide-delete-google-review.html">Interviews</a>
        <a href="/pages/guide-delete-google-review.html">Guides</a><a href="/pages/guide-delete-google-review.html">Expert Tips</a>
        <a href="/pages/compare-trustyou.html">Comparisons</a><a href="/pages/readvisor.html">Integrations</a>
      </div>
      <div class="footer__col">
        <h4>Company</h4>
        <a href="/index.html">About us</a><a href="/pages/pricing.html">Pricing</a><a href="/index.html">Career</a>
        <a href="/index.html">Referral</a><a href="/index.html">Legal</a><a href="/index.html">Media</a>
      </div>
    </div>
  </div>
  <div class="footer__news">
    <div class="container footer__news-inner">
      <h3>Subscribe to our newsletter</h3>
      <form class="footer__form" onsubmit="return false">
        <input type="email" placeholder="Email" aria-label="Email" required />
        <button type="submit" class="btn btn--primary">Subscribe</button>
      </form>
    </div>
  </div>
  <div class="container footer__bottom">
    <span>© <span id="year"></span> All rights reserved re:spondelligent LLC, Switzerland</span>
    <nav class="footer__legal"><a href="/index.html">Sitemap</a><a href="/index.html">Legal</a><a href="/index.html">Support</a></nav>
  </div>
</footer>`;

/* ---- Inject ---- */
const headerMount = document.getElementById('site-header');
const footerMount = document.getElementById('site-footer');
if (headerMount) headerMount.innerHTML = HEADER_HTML;
if (footerMount) footerMount.innerHTML = FOOTER_HTML;

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---- Nav: shadow on scroll ---- */
const nav = document.getElementById('nav');
if (nav) {
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---- Mega menu: hover-intent (with a close delay so crossing the gap
       between the button and the centered panel doesn't close it) + click
       toggle for touch/keyboard. Mobile uses the <details> markup. ---- */
const isDesktopNav = () => window.matchMedia('(min-width: 992px)').matches;
const megaItems = document.querySelectorAll('.has-mega');

function openMega(item) {
  clearTimeout(item._closeTimer);
  megaItems.forEach((o) => {
    if (o !== item) { o.classList.remove('open'); o.querySelector('.nav__link')?.setAttribute('aria-expanded', 'false'); }
  });
  item.classList.add('open');
  item.querySelector('.nav__link')?.setAttribute('aria-expanded', 'true');
}
function closeMega(item) {
  item.classList.remove('open');
  item.querySelector('.nav__link')?.setAttribute('aria-expanded', 'false');
}

megaItems.forEach((item) => {
  const btn = item.querySelector('.nav__link');

  // hover-intent (desktop only)
  item.addEventListener('mouseenter', () => { if (isDesktopNav()) openMega(item); });
  item.addEventListener('mouseleave', () => {
    if (isDesktopNav()) item._closeTimer = setTimeout(() => closeMega(item), 240);
  });

  // click toggle (works everywhere, incl. touch / keyboard)
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    item.classList.contains('open') ? closeMega(item) : openMega(item);
  });
});

// click outside closes any open mega
document.addEventListener('click', (e) => {
  if (!e.target.closest('.has-mega')) megaItems.forEach(closeMega);
});
// Esc closes
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') megaItems.forEach(closeMega); });

/* ---- Mobile burger ---- */
const burger = document.getElementById('burger');
const navMobile = document.getElementById('navMobile');
if (burger && navMobile) {
  burger.addEventListener('click', () => {
    const open = navMobile.classList.toggle('open');
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  navMobile.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => { navMobile.classList.remove('open'); burger.classList.remove('is-open'); })
  );
}

/* ---- Generic GSAP: scroll reveals + counters ---- */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('is-ready');

if (window.gsap && !reduce) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => el.classList.add('in') });
  });

  // gentle idle float for any hero cards that aren't driven by a page intro timeline
  if (!document.querySelector('.hero [data-anim]')) {
    gsap.utils.toArray('[data-float]').forEach((el, i) => {
      gsap.to(el, { y: '+=14', duration: 2.6 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: i * 0.2 });
    });
  }

  ['.feature-grid', '.solution-grid', '.testi-grid', '.pricing__grid', '.journey__grid', '.featurelist'].forEach((sel) => {
    gsap.utils.toArray(`${sel} [data-reveal]`).forEach((el, i) => (el.style.transitionDelay = `${i * 80}ms`));
  });

  gsap.utils.toArray('[data-count]').forEach((el) => {
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || '';
    const fmt = (v) => Math.round(v).toLocaleString('en-US') + suffix;
    ScrollTrigger.create({
      trigger: el, start: 'top 90%', once: true,
      onEnter: () => {
        const o = { v: 0 };
        gsap.to(o, { v: target, duration: 1.8, ease: 'power2.out', onUpdate: () => (el.textContent = fmt(o.v)) });
      },
    });
  });
} else {
  document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('in'));
  document.querySelectorAll('[data-anim]').forEach((el) => (el.style.opacity = 1));
  document.querySelectorAll('[data-count]').forEach((el) => {
    el.textContent = (+el.dataset.count).toLocaleString('en-US') + (el.dataset.suffix || '');
  });
}

/* ---- FAQ accordion (single open) ---- */
const faqItems = document.querySelectorAll('.faq__item');
faqItems.forEach((item) => {
  item.addEventListener('toggle', () => {
    if (item.open) faqItems.forEach((o) => o !== item && (o.open = false));
  });
});
