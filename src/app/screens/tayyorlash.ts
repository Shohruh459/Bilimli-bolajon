/**
 * Boğga birinchi kirishda (yosh bo'yicha bir marta): rasmlar va shu yosh ovozlari foizi bilan yuklanadi.
 * Hammasi saqlangan bo'lsa ekran umuman ko'rinmaydi. Internet sekin bo'lsa — kutmasdan kirish mumkin.
 */
import type { AgeId } from '../../content/ages';
import { GARDEN } from '../../content/garden';
import { saveInBackground } from '../../engine/offline';
import { sfx } from '../../engine/sfx';
import { h, svg } from '../../ui/dom';
import { gardenScene, guide, PLACE_ART } from '../../ui/garden-art';
import { ICONS } from '../../ui/icons';
import type { ScreenCtx } from '../screen';
import { foiz, korsat, rasmlar, rasmYukla, yukEkrani } from '../yuklash';

/** Shundan tez tugasa ekran ko'rsatilmaydi (miltillamasin) */
const JIM = 350;
const KUTISH = 8000;
const QADAM = 100;

export function tayyorlash({ root, scope }: ScreenCtx, age: AgeId, kir: () => void): void {
  const ovoz = saveInBackground(age);
  const urls = rasmlar([
    gardenScene(age),
    guide(),
    ...GARDEN[age].map((p) => PLACE_ART[p.game] ?? ''),
  ]);
  let rasm = 0;
  void rasmYukla(urls, () => rasm++);

  const el = yukEkrani(h('div', { class: 'yuk__rasm' }, svg(guide())));
  const skip = h(
    'button',
    { type: 'button', class: 'btn btn--sun yuk__btn', 'data-testid': 'kutmasdan' },
    svg(ICONS.play),
    h('span', null, 'Kutmasdan kiriş'),
  );
  let kirdi = false;
  const ket = () => {
    if (kirdi) return;
    kirdi = true;
    root.replaceChildren();
    kir();
  };
  scope.on(skip, 'click', () => {
    sfx.tap();
    ket();
  });

  let vaqt = 0;
  const qara = () => {
    if (kirdi) return;
    if (ovoz.tugadi && rasm >= urls.length) return ket();
    korsat(el, 'Rasm va ovozlar yuklanmoqda', foiz(ovoz.done + rasm, ovoz.total + urls.length));
    if (vaqt >= JIM && !el.isConnected) root.append(el);
    if (vaqt >= KUTISH && !skip.isConnected) el.append(skip);
    vaqt += QADAM;
    scope.later(QADAM, qara);
  };
  qara();
}
