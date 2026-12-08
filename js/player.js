import { VIDEO_POR_ID } from './data.js';

// Player em tela cheia: clique em qualquer card abre o vídeo completo, com som.
export function initPlayer({ lenis }) {
  const html = document.documentElement;
  const dlg = document.querySelector('dialog.player');
  const video = dlg.querySelector('video');
  const legenda = dlg.querySelector('.player__cliente');

  function abrir(v) {
    video.poster = v.poster;
    video.src = v.full;
    legenda.textContent = `${v.cliente} · ${v.duracao}`;
    dlg.showModal();
    html.classList.add('is-locked');
    lenis?.stop();
    video.play().catch(() => {});
  }

  document.addEventListener('click', (e) => {
    const card = e.target.closest('.reel');
    if (!card || dlg.contains(card)) return;
    const v = VIDEO_POR_ID[card.dataset.id];
    if (v) abrir(v);
  });

  // O evento 'close' do navegador pode chegar centenas de ms depois; o som para na hora.
  function limpar() {
    if (!video.getAttribute('src')) return;
    video.pause();
    video.removeAttribute('src');
    video.load();
    html.classList.remove('is-locked');
    lenis?.start();
  }
  function fechar() {
    limpar();
    dlg.close();
  }

  dlg.querySelector('.player__close').addEventListener('click', fechar);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) fechar(); });
  dlg.addEventListener('cancel', limpar); // Esc
  dlg.addEventListener('close', limpar);
}
