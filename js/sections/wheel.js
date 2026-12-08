// Portfólio: as cartas saem empilhadas do centro e abrem em roda em volta do "+3 milhões".
export function initWheel({ gsap, motionOk }) {
  if (!motionOk) return; // sem movimento, o CSS já mostra a roda aberta
  const ring = document.querySelector('.wheel__ring');
  gsap.set(ring, { '--spread': 0, '--spin': '-90deg' });
  gsap
    .timeline({ scrollTrigger: { trigger: '.wheel', start: 'top top', end: '+=150%', scrub: 0.8, pin: true, refreshPriority: 40 } })
    .to(ring, { '--spread': 1, '--spin': '0deg', ease: 'power3.out', duration: 1 })
    .from('.wheel__center', { scale: 0.7, opacity: 0, duration: 0.5, ease: 'power2.out' }, 0.35)
    .to(ring, { '--spin': '36deg', ease: 'none', duration: 0.8 });
}
