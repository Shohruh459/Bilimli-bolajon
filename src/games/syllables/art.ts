/** "Bo'g'inlab o'qish" rasmlari — boshqa o'yinlardagi tayyor 3D rasmlar. */
import { ANIMAL_ART } from '../animals/art';
import { EXTRA_ART, ITEM_ART } from '../colors-find/art';
import { SHAPE_ART } from '../shapes-find/art';

export const WORD_ART: Readonly<Record<string, string>> = {
  olma: ITEM_ART.olma,
  banan: ITEM_ART.banan,
  baliq: ITEM_ART.baliq,
  uzum: ITEM_ART.uzum,
  sabzi: ITEM_ART.sabzi,
  eshik: SHAPE_ART.eshik,
  qovun: SHAPE_ART.qovun,
  sigir: ANIMAL_ART.sigir,
  tuxum: SHAPE_ART.tuxum,
  kitob: SHAPE_ART.kitob,
  ordak: ANIMAL_ART.ordak,
  tarvuz: SHAPE_ART.tarvuz,
  tovuq: ANIMAL_ART.tovuq,
  bulut: ITEM_ART.bulut,
  yulduz: EXTRA_ART.yulduz,
  koptok: EXTRA_ART.koptok,
  qarga: ITEM_ART.qarga,
  apelsin: ITEM_ART.apelsin,
  qulupnay: ITEM_ART.qulupnay,
  deraza: SHAPE_ART.deraza,
  baqlajon: ITEM_ART.baqlajon,
  soyabon: SHAPE_ART.soyabon,
  ayiqcha: ITEM_ART.ayiqcha,
  qurbaqa: ANIMAL_ART.qurbaqa,
  gildirak: SHAPE_ART.gildirak,
  muzqaymoq: ITEM_ART.muzqaymoq,
};
