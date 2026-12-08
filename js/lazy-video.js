// Só baixa o vídeo de um card quando ele chega perto da tela, e pausa quando sai.
// Com autoplay desligado (movimento reduzido), o card fica só com a capa.
export function lazyVideos(videos, { autoplay = true } = {}) {
  if (!autoplay || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const { target: v, isIntersecting } of entries) {
        if (isIntersecting) {
          if (!v.getAttribute('src')) v.src = v.dataset.src;
          v.play().catch(() => {});
        } else if (!v.paused) {
          v.pause();
        }
      }
    },
    { rootMargin: '120px 0px', threshold: 0.01 }
  );
  videos.forEach((v) => v.dataset.src && io.observe(v));
}
