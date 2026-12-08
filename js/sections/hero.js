// Topo: timecode do visor, entrada do leque e transição "encolhe para dentro do quadro".
export function initHero({ gsap, motionOk, reduce, introPronta = Promise.resolve() }) {
  const tc = document.querySelector('.vf-timecode');
  if (tc && !reduce) {
    const t0 = performance.now();
    const p = (n) => String(n).padStart(2, '0');
    setInterval(() => {
      const f = Math.floor(((performance.now() - t0) / 1000) * 24);
      tc.textContent = `${p(Math.floor(f / 86400))}:${p(Math.floor(f / 1440) % 60)}:${p(Math.floor(f / 24) % 60)}:${p(f % 24)}`;
    }, 1000 / 24);
  }

  // Botão fixo do celular some enquanto os botões do topo estão na tela.
  const float = document.querySelector('.whats-float');
  const actions = document.querySelector('.hero__actions');
  if (float && actions && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => float.classList.toggle('is-hidden', e.isIntersecting)).observe(actions);
  }

  if (!motionOk) return;

  // Entrada: os estados iniciais já valem agora (escondidos); toca quando a abertura revela o site.
  const entrada = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
  entrada
    .from('.hero__fan .reel', { yPercent: 40, rotation: 0, opacity: 0, duration: 1.3, stagger: 0.07 })
    .from('.hero__title .line', { yPercent: 60, opacity: 0, duration: 1.1, stagger: 0.08 }, 0.15)
    .from('.hero__copy > :not(.hero__title)', { y: 20, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.45);
  introPronta.then(() => entrada.play());

  // Scroll: o topo encolhe para dentro de um quadro de câmera e o fundo clareia.
  gsap
    .timeline({
      scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=100%', scrub: 0.6, pin: true, refreshPriority: 50 },
      defaults: { ease: 'none' },
    })
    .to('.hero', { backgroundColor: '#EFEFEF' }, 0)
    .to('.hero__stage', { scale: 0.64, borderRadius: 28 }, 0)
    .to('.viewfinder', { scale: 0.7, color: '#2E2E2E' }, 0)
    .to('.vf-rec', { color: '#2E2E2E' }, 0)
    // some só no fim, enquanto a pilha de cartas da roda já sobe por baixo (ver .js-motion .wheel)
    .to(['.hero__stage', '.viewfinder'], { yPercent: -8, opacity: 0, duration: 0.25 }, 0.75);
}
