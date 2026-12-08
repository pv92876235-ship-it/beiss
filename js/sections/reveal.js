// Frase que acende palavra por palavra, com cards vindo do fundo e passando pela câmera.
export function initReveal({ gsap, motionOk }) {
  const el = document.querySelector('.reveal__text');
  const palavras = el.textContent.trim().split(/\s+/);
  el.replaceChildren(
    ...palavras.flatMap((p, i) => {
      const span = Object.assign(document.createElement('span'), { className: 'w', textContent: p });
      return i ? [' ', span] : [span];
    })
  );
  if (!motionOk) return;

  const tl = gsap.timeline({
    scrollTrigger: { trigger: '.reveal', start: 'top top', end: '+=160%', scrub: 0.6, pin: true, refreshPriority: 20 },
    defaults: { ease: 'none' },
  });
  tl.to(el.querySelectorAll('.w'), { color: '#2E2E2E', stagger: 0.06, duration: 0.3 }, 0);
  gsap.utils.toArray('.reveal__cards .reel').forEach((card, i) => {
    const t = 0.05 + i * 0.12;
    tl.fromTo(card, { scale: 0.2, opacity: 0, filter: 'blur(10px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.35, ease: 'power2.out' }, t)
      .to(card, { scale: 1.35, opacity: 0, filter: 'blur(6px)', duration: 0.3, ease: 'power1.in' }, t + 0.55);
  });
}
