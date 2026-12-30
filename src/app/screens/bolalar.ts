/** Ota-ona ekrani: bolalar ro'yxati — har birining yulduzi, yoshi va dunyosi alohida. */
import type { Scope } from '../../engine/scope';
import {
  bolaNomi,
  ENG_KOP_BOLA,
  getBolalar,
  hozirgiBola,
  nomlaBola,
  ochirBola,
  qoshBola,
  tanlaBola,
} from '../../engine/storage';
import { h } from '../../ui/dom';

export function bolalar(scope: Scope, qayta: () => void): HTMLElement {
  const list = getBolalar();
  const hozir = hozirgiBola();
  const tugma = (testid: string, matn: string, cls = '') =>
    h('button', { type: 'button', class: `btn setting ${cls}`, 'data-testid': testid }, matn);

  const qator = h('div', { class: 'bolalar', role: 'group', 'aria-label': 'Bolalar' });
  for (const b of list) {
    const btn = tugma(`bola-${b.id}`, bolaNomi(b), 'setting-age');
    btn.setAttribute('aria-pressed', String(b.id === hozir.id));
    scope.on(btn, 'click', () => {
      tanlaBola(b.id);
      qayta();
    });
    qator.append(btn);
  }

  const ism = h('input', {
    type: 'text',
    class: 'bola-ism',
    maxlength: 14,
    autocomplete: 'off',
    'data-testid': 'bola-ism',
    'aria-label': 'Bolaning ismi',
    placeholder: 'Ismini yozing',
  });
  ism.value = hozir.ism;
  scope.on(ism, 'input', () => {
    nomlaBola(hozir.id, ism.value);
    qator.querySelector('[aria-pressed="true"]')!.textContent = bolaNomi(hozirgiBola());
  });

  const qosh = tugma('bola-qosh', '+ Yana bola qöşiş');
  scope.on(qosh, 'click', () => {
    qoshBola();
    qayta();
  });

  const ochir = tugma('bola-ochir', 'Şu bolani öçiriş', 'setting--danger');
  let tasdiq = false;
  scope.on(ochir, 'click', () => {
    if (tasdiq) {
      ochirBola(hozir.id);
      return qayta();
    }
    tasdiq = true;
    ochir.textContent = 'Yulduzlari ham öçadi. Yana bosing';
    scope.later(4000, () => {
      tasdiq = false;
      ochir.textContent = 'Şu bolani öçiriş';
    });
  });

  return h(
    'section',
    { class: 'nt oo', 'data-testid': 'bolalar' },
    h('h2', { class: 'nt-title' }, 'Bolalar'),
    qator,
    ism,
    list.length < ENG_KOP_BOLA ? qosh : null,
    list.length > 1 ? ochir : null,
  );
}
