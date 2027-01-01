import { brauzerdaOch, telegramda } from '../../engine/telegram';
import { h } from '../../ui/dom';
import type { Scope } from '../../engine/scope';

const ornatilgan = () =>
  matchMedia('(display-mode: standalone)').matches ||
  (navigator as { standalone?: boolean }).standalone === true;

/** "Telefon ekraniga qo'shish" yo'riqnomasi; ilova allaqachon ekrandan ochilgan bo'lsa — yo'q. */
export function ekranga(scope: Scope): HTMLElement | null {
  if (ornatilgan()) return null;
  const tg = telegramda();
  const btn = h(
    'button',
    { type: 'button', class: 'btn setting', 'data-testid': 'brauzerda' },
    'Brauzerda oçiş',
  );
  scope.on(btn, 'click', brauzerdaOch);
  const qadam = (nom: string, ...matn: string[]) => [
    h('h3', null, nom),
    h('ol', null, ...matn.map((m) => h('li', null, m))),
  ];
  return h(
    'section',
    { class: 'ekranga', 'data-testid': 'ekranga' },
    h('h2', null, 'Telefon ekraniga qöşiş'),
    h(
      'p',
      null,
      tg
        ? 'Hozir ilova Telegram içida. Ekranga qöşilsa, bola Telegramga kirmasdan öynaydi va ilova internetsiz ham işlaydi.'
        : 'Ilova telefonda alohida belgi bölib turadi va internetsiz ham işlaydi.',
    ),
    tg ? btn : null,
    ...qadam(
      'iPhone',
      'Safari brauzerida oçing.',
      '«Ulaşiş» (Share) belgisini bosing.',
      '«Add to Home Screen» (rusça: «На экран „Домой“») ni tanlang.',
    ),
    ...qadam(
      'Android',
      'Chrome brauzerida oçing.',
      'Yuqoridagi uç nuqtani bosing.',
      '«Add to Home screen» (rusça: «Добавить на главный экран») ni tanlang.',
    ),
    h(
      'p',
      null,
      'Yulduzlar köçmaydi, yangi joyda boşidan yiğiladi. Şuning uçun erta qöşgan maʼqul.',
    ),
  );
}
