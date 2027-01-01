/**
 * Ilova qobig'i: route o'zgarganda eski ekranni to'liq tozalaydi
 * (scope.dispose → listener/taymerlar, ovoz to'xtaydi, konfetti tozalanadi) va yangisini chizadi.
 */
import { unlockAudio } from '../engine/audio';
import { confetti } from '../engine/confetti';
import { applyPendingUpdate } from '../engine/pwa';
import { Scope } from '../engine/scope';
import { sfx } from '../engine/sfx';
import { due, tick, TICK_MS } from '../engine/rest';
import { getAge, getBolalar, getLook, getRest, getSettings, setRest } from '../engine/storage';
import { stopVoice } from '../engine/voice';
import type { AgeId } from '../content/ages';
import { parseHash, routeHash, type Route } from './router';
import { DEFAULT_LOOK } from '../content/looks';
import type { AppApi, ScreenCtx } from './screen';
import { chooseAgeScreen } from './screens/choose-age';
import { gameScreen } from './screens/game';
import { gardenScreen } from './screens/garden';
import { startScreen } from './screens/start';

let started = false;
/** Shu yoshning rasm va ovozlari tayyor (yoki kutilmagan) — bog' darrov ochiladi */
const tayyor = new Set<AgeId>();
/** Start'dan keyingi birinchi ekran salomlashadi. */
let greet = false;

export function isStarted(): boolean {
  return started;
}

/** Har doim ham ochilmaydigan ekranlar bosh chunk'ga kirmaydi (SW ularni ham offline saqlaydi). */
function later<M>(ctx: ScreenCtx, mod: Promise<M>, show: (m: M) => void): void {
  void mod.then((m) => {
    if (!ctx.scope.disposed) show(m);
  });
}

const chooseLook = (ctx: ScreenCtx): void =>
  later(ctx, import('./screens/choose-look'), (m) => m.chooseLookScreen(ctx));

/** Bir nechta bola bo'lsa — har kirishda "Kim o'ynaydi?" */
const kim = (ctx: ScreenCtx, hello: boolean): void =>
  later(ctx, import('./screens/kim'), (m) => m.kimScreen(ctx, hello));

export function createApp(root: HTMLElement): AppApi {
  let scope: Scope | null = null;

  /** Bog'ga birinchi kirishda rasm va ovozlar foizi bilan yuklanadi (screens/tayyorlash.ts). */
  const bog = (ctx: ScreenCtx, age: AgeId, hello: boolean): void => {
    if (tayyor.has(age)) return gardenScreen(ctx, age, hello);
    later(ctx, import('./screens/tayyorlash'), (m) =>
      m.tayyorlash(ctx, age, () => {
        tayyor.add(age);
        gardenScreen(ctx, age, hello);
      }),
    );
  };

  const app: AppApi = {
    go(route: Route) {
      const hash = routeHash(route);
      if (location.hash === hash) render();
      else location.hash = hash;
    },
    rerender: () => render(),
  };

  function render(): void {
    scope?.dispose();
    stopVoice();
    confetti().clear();
    root.replaceChildren();
    document.documentElement.dataset.look = getLook() ?? DEFAULT_LOOK;
    scope = new Scope();
    const ctx: ScreenCtx = { root, scope, app };

    if (!started) {
      document.documentElement.dataset.screen = 'start';
      // Bola hali o'ynamayapti — kutilayotgan SW yangilanishini shu yerda jim qo'llash xavfsiz.
      if (applyPendingUpdate()) return;
      startScreen(ctx, (leave) => {
        // Sinxron: gesture ichida AudioContext yaratiladi/resume qilinadi.
        const unlocked = unlockAudio();
        started = true;
        greet = true;
        // resume() ba'zi qurilmalarda osilib qolishi mumkin — ekranni kuttirmaymiz.
        const timeout = new Promise((r) => setTimeout(r, 800));
        const ready = Promise.race([unlocked, timeout]).then(() => sfx.enter());
        void Promise.all([ready, leave]).then(render);
      });
      return;
    }

    const route = parseHash(location.hash);
    const hello = greet;
    greet = false;
    document.documentElement.dataset.screen = route.name;
    // O'yindan keyin manzil #/yosh/.. da qoladi: ilova qayta ochilganda ham savollar o'tkazilmasin.
    const kirish = hello && (route.name === 'home' || route.name === 'age');
    if (route.name === 'kim' || (kirish && getBolalar().length > 1)) return kim(ctx, hello);
    // Dam olish vaqti: faqat ekran almashganda — o'yin o'rtasida uzilmaydi. Ota-ona ekrani va nihol ochiq.
    // "Kim o'ynaydi?" dan keyin tekshiriladi — har bolaning vaqti alohida.
    if (route.name !== 'settings' && route.name !== 'nihol') {
      const rest = due(getRest(), getSettings().rest ?? 0, Date.now());
      if (rest) {
        setRest(rest);
        document.documentElement.dataset.screen = 'dam';
        return later(ctx, import('./screens/dam'), (m) => m.restScreen(ctx, rest.until));
      }
    }
    const age = route.name === 'age' ? route.age : getAge();
    if (age) void import('../engine/offline').then((m) => m.saveInBackground(age));
    switch (route.name) {
      case 'home':
        if (!age) return chooseAgeScreen(ctx, hello);
        return getLook() ? bog(ctx, age, hello) : chooseLook(ctx);
      case 'age':
        return getLook() ? bog(ctx, route.age, hello) : chooseLook(ctx);
      case 'look':
        return chooseLook(ctx);
      case 'nihol':
        return later(ctx, import('./screens/nihol'), (m) => m.niholScreen(ctx));
      case 'game':
        void gameScreen(ctx, route.id, route.level ?? null, route.mode ?? null);
        return;
      case 'settings':
        return later(ctx, import('./screens/settings'), (m) => m.settingsScreen(ctx));
    }
  }

  setInterval(() => {
    if (started && document.visibilityState === 'visible') setRest(tick(getRest(), Date.now()));
  }, TICK_MS);
  window.addEventListener('hashchange', render);
  // Film ketayotganda ovozlar yuklana boshlaydi
  const yosh = getAge();
  if (yosh) void import('../engine/offline').then((m) => m.saveInBackground(yosh));
  render();
  return app;
}
