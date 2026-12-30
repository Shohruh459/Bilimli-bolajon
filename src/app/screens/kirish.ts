/**
 * Film kabi ochilish: tong otadi → "kamera" osmondan bog'ga tushadi → laylakcha uchib kelib qo'nadi →
 * gullar ochiladi → nom va tugma chiqadi. Video emas: hammasi oldindan chizilgan rasmlar +
 * Web Animations (faqat transform/opacity), shuning uchun yengil va offline ishlaydi.
 *
 * Birinchi ochilishda to'liq (FULL ms, ekranga tegsa — darrov tugaydi), keyin faqat qo'nish qismi
 * (~2 s, tugma boshidan tayyor). `prefers-reduced-motion` da film yo'q.
 */
import { prefersReducedMotion } from '../../engine/animate';
import type { Scope } from '../../engine/scope';
import { h, svg } from '../../ui/dom';
import { blooms, flyFrames, guide, startLayers } from '../../ui/garden-art';
import { put } from '../../ui/scene';

/** Vaqt chizig'i, ms */
const T = { camera: 4200, fly: 1700, land: 5100, bloom: 5000, title: 5900, button: 7000 };
export const FULL = 7600;
/** Qisqa variant shu joydan boshlanadi */
const SHORT_FROM = 4100;
const SHORT_RATE = 1.6;
/** Rasmlar shuncha vaqtda yuklanmasa ham film boshlanadi */
const WAIT = 1500;

const BOUNCE = 'cubic-bezier(0.34, 1.56, 0.64, 1)';
const SMOOTH = 'cubic-bezier(0.45, 0, 0.25, 1)';

/** Ochiladigan gullar: [x, y, bo'yi, turi] — laylakcha oyog'i atrofida, tugmadan tepada */
const FLOWERS = [
  [104, 496, 44, 0],
  [140, 518, 48, 1],
  [70, 516, 38, 2],
  [250, 500, 46, 2],
  [288, 518, 42, 0],
  [226, 520, 36, 1],
  [322, 506, 36, 1],
  [34, 500, 34, 0],
] as const;

/** Uchmaydigan qahramon (olmaxon) so'qmoqdan sakrab-sakrab keladi */
const HOPS: Keyframe[] = [
  { transform: 'translate(26%, -30%) scale(0.16)', offset: 0 },
  { transform: 'translate(30%, -40%) scale(0.24)', offset: 0.13 },
  { transform: 'translate(34%, -22%) scale(0.32)', offset: 0.26 },
  { transform: 'translate(30%, -34%) scale(0.42)', offset: 0.39 },
  { transform: 'translate(24%, -14%) scale(0.54)', offset: 0.52 },
  { transform: 'translate(16%, -28%) scale(0.66)', offset: 0.65 },
  { transform: 'translate(9%, -6%) scale(0.8)', offset: 0.78 },
  { transform: 'translate(4%, -18%) scale(0.9)', offset: 0.89 },
  { transform: 'none', offset: 1 },
];

export interface Film {
  readonly layers: readonly HTMLElement[];
  /** Filmni boshlaydi. `short` — takroriy ochilish. */
  start(short: boolean): void;
  /** Darrov oxirgi kadr */
  finish(): void;
  /** Boğga kirish: kamera uychaga yaqinlashadi */
  leave(): Promise<void>;
}

export function kirishFilm(
  scope: Scope,
  flies: boolean,
  title: HTMLElement,
  button: HTMLElement,
  onEnd: () => void,
): Film {
  const art = startLayers();
  const full = (markup: string, cls = '') =>
    h('div', { class: `film__l ${cls}` }, svg(markup, 'stage__bg'));
  const sun = full(art.sun);
  const clouds = [full(art.cloudA), full(art.cloudB)];
  const ground = full(art.ground);
  const gul = blooms();
  const flowers = FLOWERS.map(([x, y, s, k]) =>
    put(h('div', { class: 'film__gul' }, svg(gul[k]!)), x - s / 2, y - s, s, s),
  );
  const stand = put(h('div', { class: 'stork moves' }, svg(guide())), 132, 306, 172);
  const wings = flyFrames().map((w) => svg(w));
  const flyer = put(h('div', { class: 'film__uch moves' }, ...wings), 44, 265, 266, 266);
  const camera = h('div', { class: 'film' }, sun, ...clouds, ground, ...flowers, stand, flyer);
  const dawn = h('div', { class: 'film__tong' });
  flyer.hidden = true;

  let film: Animation[] = [];
  let over = false;

  function add(
    el: Element,
    frames: Keyframe[],
    from: number,
    to: number,
    easing = 'ease-out',
    more: KeyframeAnimationOptions = {},
  ): void {
    const a = el.animate(frames, {
      delay: from,
      duration: to - from,
      easing,
      fill: 'both',
      ...more,
    });
    a.pause();
    a.finished.catch(() => undefined);
    film.push(a);
  }
  const fade = (a: number, b: number): Keyframe[] => [{ opacity: a }, { opacity: b }];

  function build(): void {
    flyer.hidden = false;
    // Tong: qoramtir havo yorishadi, quyosh tog' ortidan chiqadi, bulutlar suzadi
    add(dawn, fade(1, 0), 0, 3600, 'ease-in-out');
    add(sun, [{ transform: 'translateY(38%)' }, { transform: 'none' }], 300, 3900, 'ease-in-out');
    add(
      clouds[0]!,
      [{ transform: 'translateX(-22%)' }, { transform: 'none' }],
      0,
      FULL,
      'ease-out',
    );
    add(clouds[1]!, [{ transform: 'translateX(26%)' }, { transform: 'none' }], 0, FULL, 'ease-out');
    // Kamera: osmon va tog'lardan bog'ga
    add(
      camera,
      [{ transform: 'translateY(17%) scale(1.38)' }, { transform: 'none' }],
      0,
      T.camera,
      SMOOTH,
    );
    // Laylakcha: uzoqdan, chapdan kelib, aylanib qo'nadi
    add(
      flyer,
      !flies
        ? HOPS
        : [
            { transform: 'translate(-78%, -46%) scale(0.12)', offset: 0 },
            { transform: 'translate(-30%, -74%) scale(0.24)', offset: 0.35 },
            { transform: 'translate(14%, -58%) scale(0.46)', offset: 0.65 },
            { transform: 'translate(4%, -20%) scale(0.82)', offset: 0.87 },
            { transform: 'none', offset: 1 },
          ],
      T.fly,
      T.land,
      'linear',
    );
    // Qanot qoqish: tepa → o'rta → past → o'rta
    const beat = 460;
    const times = Math.ceil((T.land - T.fly) / beat);
    [
      [1, 0, 0, 0, 1],
      [0, 1, 0, 1, 0],
      [0, 0, 1, 0, 0],
    ].forEach((on, i) =>
      add(
        wings[i]!,
        on.map((o) => ({ opacity: o, easing: 'step-end' })),
        T.fly,
        T.fly + beat,
        'linear',
        { iterations: times },
      ),
    );
    add(flyer, fade(1, 0), T.land - 40, T.land + 40, 'linear', { composite: 'replace' });
    add(stand, fade(0, 1), T.land - 60, T.land, 'linear');
    add(
      stand,
      [
        { transform: 'translateY(0) scale(1.06, 0.92)' },
        { transform: 'translateY(-3%) scale(0.97, 1.04)', offset: 0.45 },
        { transform: 'none' },
      ],
      T.land - 60,
      T.land + 420,
      'ease-in-out',
    );
    flowers.forEach((f, i) =>
      add(
        f,
        [{ transform: 'scale(0)' }, { transform: 'scale(1)' }],
        T.bloom + i * 110,
        T.bloom + i * 110 + 520,
        BOUNCE,
      ),
    );
    [...title.children].forEach((c, i) =>
      add(
        c,
        [
          { transform: 'translateY(-60px) scale(0.6)', opacity: 0 },
          { transform: 'none', opacity: 1 },
        ],
        T.title + i * 70,
        T.title + i * 70 + 480,
        BOUNCE,
      ),
    );
  }

  function finish(): void {
    if (over) return;
    over = true;
    for (const a of film) a.cancel(); // hamma qatlamning asl holati — oxirgi kadr
    film = [];
    flyer.hidden = true;
    dawn.remove();
    button.classList.remove('is-wait');
    onEnd();
  }

  async function play(short: boolean): Promise<void> {
    build();
    const images = [...camera.querySelectorAll('image')].map((i) => {
      const img = new Image();
      img.src = i.getAttribute('href') ?? '';
      return img.decode().catch(() => undefined);
    });
    await Promise.race([Promise.all(images), scope.sleep(short ? 500 : WAIT)]);
    if (scope.disposed || over) return;
    for (const a of film) {
      if (short) a.currentTime = SHORT_FROM;
      a.playbackRate = short ? SHORT_RATE : 1;
      a.play();
    }
    if (!short) {
      scope.later(T.button, () => {
        if (over) return;
        button.classList.remove('is-wait');
        button.animate(
          [
            { transform: 'scale(0.5)', opacity: 0 },
            { transform: 'none', opacity: 1 },
          ],
          { duration: 460, easing: BOUNCE },
        );
      });
    }
    scope.later(short ? (FULL - SHORT_FROM) / SHORT_RATE : FULL, finish);
  }

  return {
    layers: [camera, dawn],
    finish,
    start(short) {
      if (prefersReducedMotion() || typeof camera.animate !== 'function') return finish();
      if (short) dawn.remove();
      else button.classList.add('is-wait');
      void play(short);
    },
    async leave() {
      finish();
      if (prefersReducedMotion() || typeof camera.animate !== 'function') return;
      for (const el of [title, button]) el.animate(fade(1, 0), { duration: 220, fill: 'forwards' });
      const a = camera.animate(
        [{ transform: 'none' }, { transform: 'translate(-22%, 12%) scale(1.9)' }],
        { duration: 620, easing: 'ease-in', fill: 'forwards' },
      );
      camera.animate(fade(1, 0), { delay: 380, duration: 240, fill: 'forwards' });
      await Promise.race([a.finished, scope.sleep(700)]).catch(() => undefined);
    },
  };
}
