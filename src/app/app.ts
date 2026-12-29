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
import { getAge, getRest, getSettings, setRest } from '../engine/storage';
import { stopVoice } from '../engine/voice';
import { parseHash, routeHash, type Route } from './router';
import type { AppApi, ScreenCtx } from './screen';
import { chooseAgeScreen } from './screens/choose-age';
import { gameScreen } from './screens/game';
import { gardenScreen } from './screens/garden';
import { startScreen } from './screens/start';

let started = false;
/** Start'dan keyingi birinchi ekran salomlashadi. */
let greet = false;

export function isStarted(): boolean {
  return started;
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

  /** Har doim ham ochilmaydigan ekranlar bosh chunk'ga kirmaydi (SW ularni ham offline saqlaydi) */
  const later = <M>(ctx: ScreenCtx, mod: Promise<M>, show: (m: M) => void): void =>
    void mod.then((m) => {
      if (!ctx.scope.disposed) show(m);
    });

  function render(): void {
    scope?.dispose();
    stopVoice();
    confetti().clear();
    root.replaceChildren();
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
    // Dam olish vaqti: faqat ekran almashganda — o'yin o'rtasida uzilmaydi. Ota-ona ekrani va nihol ochiq.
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
        return age ? gardenScreen(ctx, age, hello) : chooseAgeScreen(ctx, hello);
      case 'age':
        return gardenScreen(ctx, route.age, hello);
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
  render();
  return app;
}
