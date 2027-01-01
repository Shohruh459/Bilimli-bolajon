/** Topishmoq rasmlari: boshqa o'yinlarning tayyor 3D rasmlaridan faqat keraklilari. */
import { LEARN_SHAPES } from '../../content/shapes';
import { kvadrat, nomla } from '../../ui/rasm';
import type { Cell, PicId, Tone } from './logic';

const RASM = nomla({
  ...import.meta.glob<string>(
    '../../assets/rasm/narsa/{olma,banan,apelsin,uzum,qulupnay,koptok,ayiqcha,shar,quyosh,bulut,yulduz,sabzi,baliq}.webp',
    { eager: true, query: '?url', import: 'default' },
  ),
  ...import.meta.glob<string>(
    '../../assets/rasm/hayvon/{mushuk,it,sigir,qoy,ot,echki,asalari,xoroz}.webp',
    { eager: true, query: '?url', import: 'default' },
  ),
  ...import.meta.glob<string>('../../assets/rasm/shakl/{varrak,kamalak,soyabon,soat,kitob}.webp', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
});
export const pic = (id: PicId): string => kvadrat(RASM[id] ?? '');
export const hasPic = (id: PicId): boolean => id in RASM;

const TONE: Readonly<Record<Tone, string>> = { qizil: '#E53935', kok: '#1E88E5', sariq: '#FFC91F' };
export const cell = (c: Cell): string =>
  `<svg viewBox="0 0 64 64"><g fill="${TONE[c.tone]}" stroke="#1E2A47" stroke-width="3" stroke-linejoin="round">${LEARN_SHAPES[c.shape].el}</g></svg>`;
export const QUESTION =
  '<svg viewBox="0 0 64 64"><text x="32" y="50" text-anchor="middle" font-size="52" font-weight="1000" fill="#E5484D" font-family="Nunito, sans-serif">?</text></svg>';
