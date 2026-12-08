import { VIDEO_POR_ID } from './data.js';

// Preenche cada [data-reels="01,02"] com cards de vídeo.
// Cada card fica dentro de um .slot com --i (posição), que o CSS de cada seção usa para o layout.
export function renderReels(root = document) {
  for (const box of root.querySelectorAll('[data-reels]')) {
    const ids = box.dataset.reels.split(',').map((s) => s.trim());
    // data-video="last": só o último card (o da frente) toca vídeo; os outros ficam na capa.
    const soUltimo = box.dataset.video === 'last';
    box.innerHTML = ids
      .map((id, i) => {
        const v = VIDEO_POR_ID[id];
        if (!v) return '';
        const src = soUltimo && i < ids.length - 1 ? '' : ` data-src="${v.card}"`;
        return `<div class="slot" style="--i:${i}">
  <figure class="reel" data-id="${v.id}">
    <button class="reel__btn" type="button" aria-label="Assistir vídeo de ${v.cliente}">
      <video muted playsinline loop preload="none" poster="${v.poster}"${src}></video>
    </button>
    <figcaption class="reel__meta"><span>${v.cliente}</span><span class="reel__tc">${v.duracao}</span></figcaption>
  </figure>
</div>`;
      })
      .join('');
  }
}
