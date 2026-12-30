/**
 * Ilova qobig'i: route o'zgarganda eski ekranni to'liq tozalaydi
 * (scope.dispose → listener/taymerlar, ovoz to'xtaydi, konfetti tozalanadi) va yangisini chizadi.
 */
import { unlockAudio } from '../engine/audio';
import { confetti } from '../engine/confetti';
import { applyPendingUpdate } from '../engine/pwa';
import { Scope } from '../engine/scope';
import { sfx } from '../engine/sfx';
import { getAge, getBolalar, getLook } from '../engine/storage';
import { stopVoice } from '../engine/voice';
import { parseHash, routeHash, type Route } from './router';
import { DEFAULT_LOOK } from '../content/looks';
import type { AppApi, ScreenCtx } from './screen';
import { chooseAgeScreen } from './screens/choose-age';
import { gameScreen } from './screens/game';
import { gardenScreen } from './screens/garden';
import { niholScreen } from './screens/nihol';
import { startScreen } from './screens/start';

let started = false;
/** Start'dan keyingi birinchi ekran salomlashadi. */
let greet = false;

export function isStarted(): boolean {
  return started;
}

/** Kam ochiladigan ekran — bosh chunk'ga kirmaydi (SW uni ham offline saqlaydi). */
function chooseLook(ctx: ScreenCtx): void {
  void import('./screens/choose-look').then((m) => {
    if (!ctx.scope.disposed) m.chooseLookScreen(ctx);
  });
}

/** Bir nechta bola bo'lsa — har kirishda "Kim o'ynaydi?" */
function kim(ctx: ScreenCtx, hello: boolean): void {
  void import('./screens/kim').then((m) => {
    if (!ctx.scope.disposed) m.kimScreen(ctx, hello);
  });
}

export function createApp(root: HTMLElement): AppApi {
  let scope: Scope | null = null;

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
    switch (route.name) {
      case 'home': {
        if (hello && getBolalar().length > 1) return kim(ctx, hello);
        const age = getAge();
        if (!age) return chooseAgeScreen(ctx, hello);
        return getLook() ? gardenScreen(ctx, age, hello) : chooseLook(ctx);
      }
      case 'age':
        // O'yindan keyin manzil shu yerda qoladi: ilova qayta ochilganda ham savollar o'tkazilmasin.
        if (hello && getBolalar().length > 1) return kim(ctx, hello);
        return getLook() ? gardenScreen(ctx, route.age, hello) : chooseLook(ctx);
      case 'look':
        return chooseLook(ctx);
      case 'kim':
        return kim(ctx, hello);
      case 'nihol':
        return niholScreen(ctx);
      case 'game':
        void gameScreen(ctx, route.id, route.level ?? null, route.mode ?? null);
        return;
      case 'settings':
        // Ota-ona ekrani bolaga kerak emas — bosh chunk'ga kirmaydi (SW uni ham offline saqlaydi).
        void import('./screens/settings').then((m) => {
          if (!ctx.scope.disposed) return m.settingsScreen(ctx);
        });
        return;
    }
  }

  window.addEventListener('hashchange', render);
  render();
  return app;
}
