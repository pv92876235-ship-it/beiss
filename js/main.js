import { renderReels } from './reels.js';
import { lazyVideos } from './lazy-video.js';
import { initPlayer } from './player.js';
import { initIntro } from './sections/intro.js';
import { initHero } from './sections/hero.js';
import { initWheel } from './sections/wheel.js';
import { initCompare } from './sections/compare.js';
import { initReveal } from './sections/reveal.js';
import { initFinal } from './sections/final.js';

const html = document.documentElement;
// Com seções fixas no scroll, restaurar a posição ao recarregar deixa as animações no meio do caminho.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (!location.hash) scrollTo(0, 0);
const params = new URLSearchParams(location.search);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const { gsap, ScrollTrigger, Lenis } = window;
const motionOk = !!(gsap && ScrollTrigger) && !reduce && !params.has('nomotion');

if (!motionOk) html.classList.remove('js-motion');

renderReels();
lazyVideos(document.querySelectorAll('.reel video'), { autoplay: !reduce });

let lenis = null;
if (motionOk) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  ScrollTrigger.clearScrollMemory('manual'); // o ScrollTrigger devolve 'auto' se não for avisado
  if (Lenis) {
    lenis = new Lenis({ lerp: 0.11, anchors: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
}

const ctx = { gsap, ScrollTrigger, motionOk, reduce, lenis, mm: motionOk ? gsap.matchMedia() : null };
ctx.introPronta = initIntro(ctx); // a entrada do topo espera a abertura
// Ordem de cima para baixo: os pins do ScrollTrigger dependem dela.
initHero(ctx);
initWheel(ctx);
initCompare(ctx);
initReveal(ctx);
initFinal(ctx);
initPlayer(ctx);

if (motionOk) {
  html.classList.add('motion-ready');
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}

if (params.has('test')) import('../tests/checks.js');
