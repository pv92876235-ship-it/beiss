// Beiss × agência comum: a linha em destaque muda com o scroll e o terminal digita o serviço dela.
export function initCompare({ ScrollTrigger, motionOk, mm }) {
  if (!motionOk) return; // sem movimento, o terminal mostra a lista completa do HTML
  const rows = [...document.querySelectorAll('.compare__row')];
  const log = document.querySelector('.terminal__log');
  const typed = document.querySelector('.terminal__typed');
  let current = -1;
  let token = 0;
  let timer = null;

  const line = (cls, txt) => Object.assign(document.createElement('p'), { className: cls, textContent: txt });
  const done = (r) => [line('t-cmd', `> ${r.dataset.cmd}`), line('t-out', r.dataset.out)];

  function activate(i) {
    if (i === current) return;
    current = i;
    const my = ++token;
    clearInterval(timer);
    rows.forEach((r, j) => r.classList.toggle('is-active', j === i));
    log.replaceChildren(...rows.slice(0, Math.max(i, 0)).flatMap(done));
    typed.textContent = '';
    if (i < 0) return;
    const cmd = rows[i].dataset.cmd;
    let k = 0;
    timer = setInterval(() => {
      typed.textContent = cmd.slice(0, ++k);
      if (k < cmd.length) return;
      clearInterval(timer);
      setTimeout(() => {
        if (my !== token) return;
        log.append(...done(rows[i]));
        typed.textContent = '';
      }, 380);
    }, 48);
  }

  log.replaceChildren();

  mm.add('(min-width: 900px)', () => {
    ScrollTrigger.create({
      trigger: '.compare',
      start: 'top top',
      end: '+=130%',
      pin: true,
      refreshPriority: 30,
      onUpdate: (s) => activate(Math.min(rows.length - 1, Math.floor(s.progress * rows.length))),
    });
  });

  mm.add('(max-width: 899px)', () => {
    rows.forEach((r, i) =>
      ScrollTrigger.create({ trigger: r, start: 'top 60%', end: 'bottom 60%', refreshPriority: 30, onToggle: (s) => s.isActive && activate(i) })
    );
  });
}
