// Depoimento, chamada final e marca do rodapé entram quando chegam na tela.
export function initFinal({ gsap, motionOk }) {
  if (!motionOk) return;
  const entra = (alvo, trigger, vars, start = 'top 72%') =>
    gsap.from(alvo, { duration: 1.1, ease: 'expo.out', ...vars, scrollTrigger: { trigger, start } });

  entra('.testimonial blockquote p, .testimonial figcaption', '.testimonial', { y: 40, opacity: 0, stagger: 0.12 });
  entra('.testimonial__media', '.testimonial', { y: 60, rotation: 4, opacity: 0, duration: 1.3 });
  entra('.cta__title', '.cta', { yPercent: 40, opacity: 0 }, 'top 78%');
  entra('.footer__wordmark img', '.footer__wordmark', { yPercent: 70, duration: 1.4 }, 'top 98%');
}
