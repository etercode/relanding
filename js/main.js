/* ============ Landing-only hero animations (generic stuff is in layout.js) ============ */
// Pull in the shared header/footer/nav layout so the homepage runs it too.
// (When bundled, this guarantees layout.js executes; on its own it's a no-op import.)
import './layout.js';

const reduceM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (window.gsap && !reduceM) {
  gsap.registerPlugin(ScrollTrigger);

  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.9 } });
  heroTl
    .fromTo('.hero [data-anim]', { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.12 })
    .fromTo('.hero__app', { y: 40, autoAlpha: 0, scale: 0.96 }, { y: 0, autoAlpha: 1, scale: 1, duration: 1.1 }, '-=0.7')
    .fromTo('.review-card', { y: 30, autoAlpha: 0, scale: 0.9 }, { y: 0, autoAlpha: 1, scale: 1, stagger: 0.15 }, '-=0.7');

  gsap.utils.toArray('[data-float]').forEach((el, i) => {
    gsap.to(el, { y: '+=14', duration: 2.6 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.4 + i * 0.2 });
  });

  gsap.to('.hero__app', {
    yPercent: -8, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });
} else {
  document.querySelectorAll('.hero [data-anim]').forEach((el) => (el.style.opacity = 1));
}
