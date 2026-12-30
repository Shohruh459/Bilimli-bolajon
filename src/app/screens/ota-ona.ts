/** Ota-ona ekranidagi bo'limlar: birga ko'riladigan videolar va ixtiyoriy yordam. */
import { ruxsatli, type Video } from '../../content/videolar';
import { kartaKorinishi, type YordamKarta } from '../../content/yordam';
import type { Scope } from '../../engine/scope';
import { h } from '../../ui/dom';

/** Yuklangan videolar shu yerda qoladi va internetsiz ochiladi. */
const KESH = 'videolar';

async function olish(url: string): Promise<Blob> {
  const kesh = 'caches' in window ? await caches.open(KESH) : null;
  let javob = await kesh?.match(url);
  if (!javob) {
    javob = await fetch(url);
    if (!javob.ok) throw new Error(String(javob.status));
    await kesh?.put(url, javob.clone()).catch(() => undefined); // joy yetmasa ham ko'rsatiladi
  }
  return javob.blob();
}

function videoQatori(scope: Scope, v: Video): HTMLElement {
  const url = `${import.meta.env.BASE_URL}videolar/${v.id}.mp4`;
  const holat = h('span', { class: 'oo-holat' }, `${v.mb} MB`);
  const btn = h(
    'button',
    { type: 'button', class: 'btn setting', 'data-testid': `video-${v.id}` },
    h('span', { class: 'oo-nom' }, v.title),
    holat,
  );
  const qator = h('div', { class: 'oo-video' }, btn);
  if ('caches' in window)
    void caches
      .open(KESH)
      .then((k) => k.match(url))
      .then((bor) => {
        if (bor) holat.textContent = 'Yuklangan';
      })
      .catch(() => undefined);
  let band = false;
  scope.on(btn, 'click', () => {
    if (band) return;
    band = true;
    holat.textContent = 'Yuklanmoqda…';
    olish(url)
      .then((blob) => {
        if (scope.disposed) return;
        const src = URL.createObjectURL(blob);
        scope.add(() => URL.revokeObjectURL(src));
        const video = h('video', { controls: true, playsinline: true, src });
        btn.replaceWith(video);
        void video.play().catch(() => undefined);
      })
      .catch(() => {
        band = false;
        holat.textContent = 'Internetni tekşirib, yana bosing';
      });
  });
  return qator;
}

export function videolar(scope: Scope, list = ruxsatli()): HTMLElement {
  return h(
    'section',
    { class: 'nt oo', 'data-testid': 'videolar' },
    h('h2', { class: 'nt-title' }, 'Ota-ona bilan köramiz'),
    ...(list.length
      ? [
          h('p', null, 'Bir marta yuklanadi, keyin internetsiz oçiladi.'),
          ...list.map((v) => videoQatori(scope, v)),
        ]
      : [
          h(
            'p',
            null,
            'Videolar tayyorlanmoqda. Diniy videolar faqat ustoz körib çiqqandan keyin qöyiladi.',
          ),
        ]),
  );
}

export function yordam(scope: Scope, karta: YordamKarta): HTMLElement {
  const btn = h(
    'button',
    { type: 'button', class: 'btn setting', 'data-testid': 'karta-nusxa' },
    'Karta raqamini nusxalaş',
  );
  scope.on(btn, 'click', () => {
    // Eski brauzerda clipboard bo'lmasa — raqam ekranda turibdi
    const nusxa = navigator.clipboard?.writeText(karta.raqam) ?? Promise.reject(new Error());
    nusxa.then(
      () => (btn.textContent = 'Nusxalandi ✓'),
      () => (btn.textContent = 'Raqamni qölda yozib oling'),
    );
  });
  return h(
    'section',
    { class: 'nt oo', 'data-testid': 'yordam' },
    h('h2', { class: 'nt-title' }, 'Loyihaga yordam'),
    h(
      'p',
      null,
      'Ilova hammaga bepul va şunday qoladi. Xohlasangiz, rivojiga hissa qöşing: qança bölsa ham, 10 000 söm bölsa ham.',
    ),
    h('p', { class: 'oo-karta' }, kartaKorinishi(karta.raqam)),
    h('p', null, karta.egasi),
    btn,
  );
}
