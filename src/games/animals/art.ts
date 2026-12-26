/**
 * Hayvonlar — oldindan chizilgan 3D rasmlar (`tools/rasm3d/hayvonlar.py`, 360×360 WebP).
 * Qoida: siluet hayvonni aniq bildiradi; o'xshash juftlar (xo'roz/tovuq, qo'y/echki, ot/eshak)
 * ko'rinishdan ham farq qiladi. O'yin chunk'ida turadi: bosh sahifani og'irlashtirmaydi.
 */
import type { AnimalId } from '../../content/animals';
import { kvadrat, nomla, oldindan } from '../../ui/rasm';

const RASM = nomla(
  import.meta.glob<string>('../../assets/rasm/hayvon/*.webp', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
) as Readonly<Record<AnimalId, string>>;
oldindan(Object.values(RASM));

export const ANIMAL_ART: Readonly<Record<AnimalId, string>> = {
  mushuk: kvadrat(RASM.mushuk),
  it: kvadrat(RASM.it),
  sigir: kvadrat(RASM.sigir),
  xoroz: kvadrat(RASM.xoroz),
  qoy: kvadrat(RASM.qoy),
  ot: kvadrat(RASM.ot),
  ordak: kvadrat(RASM.ordak),
  qurbaqa: kvadrat(RASM.qurbaqa),
  echki: kvadrat(RASM.echki),
  eshak: kvadrat(RASM.eshak),
  tovuq: kvadrat(RASM.tovuq),
  asalari: kvadrat(RASM.asalari),
};

export type AnimalArtId = AnimalId;
