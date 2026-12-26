/**
 * "Shakllarni topish" predmetlari — oldindan chizilgan 3D rasmlar (`tools/rasm3d/shakllar.py`).
 * Qoida: har predmetning SILUETI o'z shaklini aniq bildiradi va boshqa shaklga o'xshamaydi —
 * `tools/rasm3d/shakl.py` 9 ta shaklning hammasi bilan solishtirib tekshiradi.
 * Predmetlar tabiiy ranglarida — bola rangga emas, shaklga qarab tanlaydi. O'yin chunk'ida turadi.
 */
import { kvadrat, nomla, oldindan } from '../../ui/rasm';

const RASM = nomla(
  import.meta.glob<string>('../../assets/rasm/shakl/*.webp', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
);
oldindan(Object.values(RASM));
const art = (id: string): string => kvadrat(RASM[id] ?? '');

export const SHAPE_ART = {
  gildirak: art('gildirak'),
  soat: art('soat'),
  sovga: art('sovga'),
  deraza: art('deraza'),
  tog: art('tog'),
  chodir: art('chodir'),
  dengizYulduzi: art('dengizYulduzi'),
  pechenye: art('pechenye'),
  varrak: art('varrak'),
  pahlava: art('pahlava'),
  asalKatagi: art('asalKatagi'),
  qalam: art('qalam'),
  eshik: art('eshik'),
  kitob: art('kitob'),
  tuxum: art('tuxum'),
  qovun: art('qovun'),
  kamalak: art('kamalak'),
  soyabon: art('soyabon'),
  tarvuz: art('tarvuz'),
} as const;

export type ShapeArtId = keyof typeof SHAPE_ART;
