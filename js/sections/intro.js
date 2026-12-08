// Abertura: tela Areia com a logo Beiss em Grafite. A câmera aproxima até entrar no traço da logo,
// que é grafite como o topo do site, e o site aparece por baixo. Só com movimento ligado e sem âncora
// na URL (quem chega em /#portfolio vai direto). Devolve uma Promise que resolve quando o site
// começa a aparecer: o topo espera por ela para fazer a entrada.

// Ponto mais grosso do traço, perto do centro da logo (medido no SVG de 507×184: 254,108, raio ~19).
const FOCO = { x: 254 / 507, y: 108 / 184, raio: 19 / 507 };

export function initIntro({ gsap, motionOk, lenis }) {
  const html = document.documentElement;
  const el = document.querySelector('.intro');
  if (!el) return Promise.resolve();
  if (!motionOk || !html.classList.contains('js-motion') || !html.classList.contains('has-intro')) {
    el.remove();
    html.classList.remove('has-intro');
    return Promise.resolve();
  }

  const zoom = el.querySelector('.intro__zoom');
  const logo = el.querySelector('.intro__logo');
  lenis?.stop(); // a rolagem nativa já está travada pelo CSS (html.has-intro); isto trava a do Lenis

  // A logo entra por CSS (já no primeiro quadro, sem esperar o JS); a aproximação começa depois.
  const entrou = new Promise((r) => {
    logo.addEventListener('animationend', r, { once: true });
    setTimeout(r, 1500);
  });
  const carregou = logo.decode ? logo.decode().catch(() => {}) : Promise.resolve();

  return new Promise((siteAparece) => {
    let tl = null;
    // Tocou, rolou ou apertou tecla: a abertura acelera em vez de prender a pessoa.
    const pressa = () => tl?.timeScale(2.5);
    const eventos = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    eventos.forEach((e) => addEventListener(e, pressa, { passive: true }));

    const fim = () => {
      eventos.forEach((e) => removeEventListener(e, pressa));
      el.remove();
      html.classList.remove('has-intro'); // destrava; a barra de rolagem ocupa a faixa que estava reservada
      gsap.set(html, { clearProps: 'backgroundColor' });
      lenis?.start();
    };

    Promise.all([entrou, carregou]).then(() => {
      const r = zoom.getBoundingClientRect();
      const fx = r.left + r.width * FOCO.x;
      const fy = r.top + r.height * FOCO.y;
      // Escala para o traço cobrir a tela toda (meia diagonal), com folga.
      const escala = Math.ceil((Math.hypot(innerWidth, innerHeight) / 2 / (r.width * FOCO.raio)) * 1.25);
      gsap.set(zoom, { transformOrigin: `${FOCO.x * 100}% ${FOCO.y * 100}%` });
      tl = gsap
        .timeline({ onComplete: fim })
        .to(zoom, { scale: 1.05, duration: 0.35, ease: 'sine.inOut' })
        .to(zoom, { scale: escala, x: innerWidth / 2 - fx, y: innerHeight / 2 - fy, duration: 0.95, ease: 'power4.in' })
        // a faixa da barra de rolagem (fundo da raiz) escurece junto, quando o traço já cobre quase tudo
        .to(html, { backgroundColor: '#2E2E2E', duration: 0.25, ease: 'none' }, '<0.7')
        .call(siteAparece)
        .to(el, { autoAlpha: 0, duration: 0.35, ease: 'power1.out' });
    });
  });
}
