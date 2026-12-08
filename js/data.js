// Vídeos do portfólio. Arquivos gerados por tools/preparar_videos.py.
const LISTA = [
  { id: '01', cliente: 'Sr. Freitas', duracao: '00:21' },
  { id: '02', cliente: 'Sr. Freitas', duracao: '00:27' },
  { id: '03', cliente: 'Global Celulares', duracao: '00:27' },
  { id: '04', cliente: 'Labootica', duracao: '00:14' },
  { id: '05', cliente: 'Labootica', duracao: '00:07' },
  { id: '06', cliente: 'Bonvizan', duracao: '00:40' },
  { id: '07', cliente: 'Luana Vacaro', duracao: '00:39' },
  { id: '08', cliente: 'Lucas', duracao: '00:39' },
  { id: '09', cliente: 'Casa de Deus', duracao: '00:36' },
  { id: '10', cliente: 'Angelus Paes', duracao: '01:12' },
];

export const VIDEOS = LISTA.map((v) => ({
  ...v,
  card: `videos/cards/${v.id}.mp4`,
  full: `videos/full/${v.id}.mp4`,
  poster: `videos/posters/${v.id}.jpg`,
}));

export const VIDEO_POR_ID = Object.fromEntries(VIDEOS.map((v) => [v.id, v]));
