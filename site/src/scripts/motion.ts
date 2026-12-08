// Animations au scroll : GSAP + ScrollTrigger, défilement doux : Lenis.
// Seules transform et opacity sont animées. Rien ne tourne si l'utilisateur
// a demandé à réduire les animations.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

declare global {
  interface Window { __motionReady?: boolean }
}

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
window.__motionReady = true;

if (!reduce) {
  gsap.registerPlugin(ScrollTrigger);

  // ── Défilement doux ──
  const lenis = new Lenis({ duration: 1.1, anchors: { offset: -72 }, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  window.addEventListener('lenis:stop', () => lenis.stop());
  window.addEventListener('lenis:start', () => lenis.start());

  // ── Apparitions ──
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (els) =>
      gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08, overwrite: true }),
  });

  // ── Parallaxe légère ──
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    const speed = parseFloat(el.dataset.parallax || '0');
    gsap.fromTo(
      el,
      { yPercent: -speed * 100 },
      {
        yPercent: speed * 100,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });

  // ── Hero : le nom s'éloigne doucement au scroll ──
  gsap.to('.hero .text', {
    yPercent: -12,
    opacity: 0.2,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });

  // ── Itinéraire : la route se trace au scroll, les étapes s'allument ──
  const route = document.querySelector('[data-route]');
  const fill = document.querySelector('[data-road-fill]');
  if (route && fill) {
    gsap.to(fill, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: route, start: 'top 65%', end: 'bottom 65%', scrub: 0.6 },
    });
    route.querySelectorAll('.stop').forEach((stop) => {
      ScrollTrigger.create({
        trigger: stop,
        start: 'top 65%',
        onToggle: (self) => stop.classList.toggle('is-reached', self.isActive || self.progress > 0),
        onLeaveBack: () => stop.classList.remove('is-reached'),
        onEnter: () => stop.classList.add('is-reached'),
      });
    });
  }

  // ── Compétences : les strates se déposent du socle vers la surface ──
  const strata = gsap.utils.toArray<HTMLElement>('[data-stratum]').reverse();
  if (strata.length) {
    gsap.from(strata, {
      xPercent: (i) => (i % 2 ? 8 : -8),
      opacity: 0,
      duration: 1.1,
      ease: 'expo.out',
      stagger: 0.09,
      scrollTrigger: { trigger: '.strata', start: 'top 80%', once: true },
    });
  }

  // ── Projets : la carte Yoonu Wër s'allume à l'entrée ──
  const hot = gsap.utils.toArray<SVGElement>('.yw-map .hot');
  if (hot.length) {
    gsap.from(hot, {
      scale: 0,
      opacity: 0,
      duration: 0.7,
      ease: 'back.out(2)',
      stagger: 0.08,
      scrollTrigger: { trigger: '.yw-map', start: 'top 70%', once: true },
    });
  }

  // Recalcule les positions une fois les polices et images chargées
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
