/**
 * Umumiy daraja tanlash ekrani: ochiq darajada yig'ilgan yulduzlar, yopiq darajada qulf va
 * kerakli yulduzlar (★★☆). Yopiq darajani bosganda urishmaydi — yumshoq tovush va dalda.
 * Har o'yin darajaning "ko'rinish"ini beradi (rang nuqtalari, shakl ikonkalari, ...).
 */
import './level-picker.css';
import { anim, run } from '../engine/animate';
import { STARS_TO_UNLOCK } from '../engine/levels';
import type { Scope } from '../engine/scope';
import { sfx } from '../engine/sfx';
import { say } from '../engine/voice';
import { iconButton } from './button';
import { h, svg } from './dom';
import { LOCK, STAR, STAR_EMPTY } from './garden-art';
import { ICONS } from './icons';
import { topBar } from './topbar';

export interface PickerLevel {
  readonly level: number;
  readonly open: boolean;
  /** Ochiq darajada — shu darajadagi yulduzlar */
  readonly stars: number;
  /** Yopiq darajada — ochilishiga qolgan yulduzlar */
  readonly need: number;
  /** Darajaning yangi toifalari (kichik belgilar) */
  readonly preview: readonly Node[];
  /** Ochiq, lekin hali o'ynab bo'lmaydi (masalan, ovoz fayllari tayyor emas) */
  readonly soon?: boolean;
}

/** Darajalar ustidagi qo'shimcha karta (masalan "Tanishuv") — yulduzsiz, doim ochiq. */
export interface PickerExtra {
  readonly title: string;
  readonly testId: string;
  /** SVG belgi */
  readonly icon: string;
  /** Birinchi kirishda ajralib tursin (yengil pulsatsiya) — ochilgach false bo'ladi */
  readonly highlight: boolean;
  onOpen(): void;
}

export interface PickerOptions {
  readonly title: string;
  readonly testId: string;
  readonly levels: readonly PickerLevel[];
  readonly extras?: readonly PickerExtra[];
  onPlay(level: number): void;
  onBack(): void;
}

export function showLevelPicker(root: HTMLElement, scope: Scope, o: PickerOptions): void {
  const back = iconButton('back', 'Orqaga');
  scope.on(back, 'click', () => {
    sfx.tap();
    o.onBack();
  });

  const list = h('nav', { class: 'lp-levels', 'aria-label': 'Darajalar' });
  for (const lvl of o.levels) {
    const status = lvl.soon
      ? h('span', { class: 'lp-level__soon', 'aria-label': 'Tayyorlanmoqda' }, svg(ICONS.soundOff))
      : lvl.open
        ? h(
            'span',
            { class: 'lp-level__stars', 'aria-label': `${lvl.stars} ta yulduzcha` },
            svg(STAR),
            String(lvl.stars),
          )
        : h(
            'span',
            { class: 'lp-level__lock', 'aria-label': `Yopiq: yana ${lvl.need} ta yulduzcha` },
            svg(LOCK),
            h(
              'span',
              { class: 'lp-level__need' },
              ...Array.from({ length: STARS_TO_UNLOCK }, (_, i) =>
                svg(i < STARS_TO_UNLOCK - lvl.need ? STAR : STAR_EMPTY),
              ),
            ),
          );
    // 3D rasmli belgilar (hayvonlar) kattaroq, ikki qatorda — tanib bo'lsin.
    const rasm = lvl.preview.some((n) => n instanceof Element && n.querySelector('image'));
    const card = h(
      'button',
      {
        type: 'button',
        class: `btn lp-level${lvl.open ? '' : ' is-locked'}${lvl.soon ? ' is-soon' : ''}`,
        'data-testid': `level-${lvl.level}`,
        'data-open': String(lvl.open),
        'data-soon': String(!!lvl.soon),
        'aria-label': `${lvl.level}-daraja${lvl.open ? '' : ' (yopiq)'}`,
      },
      h('span', { class: 'lp-level__num' }, String(lvl.level)),
      h('span', { class: `lp-level__preview${rasm ? ' is-rasm' : ''}` }, ...lvl.preview),
      status,
    );
    scope.on(card, 'click', () => {
      if (lvl.soon) {
        sfx.wrong();
        anim.shake(card.firstElementChild as Element);
        void say('daraja.tayyorlanmoqda');
        return;
      }
      if (lvl.open) {
        sfx.tap();
        o.onPlay(lvl.level);
        return;
      }
      sfx.wrong();
      anim.shake(card.firstElementChild as Element);
      const need = card.querySelector('.lp-level__need');
      if (need) anim.pop(need);
      void say('daraja.yopiq');
    });
    list.append(card);
  }

  // 4+ daraja: kartalar ixchamroq, qo'shimcha karta (Alifbo) yuqori panelga — 360×640 ga sig'adi.
  const many = o.levels.length >= 4;
  const extras = (o.extras ?? []).map((x) => extraCard(scope, x, many));
  if (!many && extras.length) list.prepend(h('div', { class: 'lp-extras' }, ...extras));

  root.append(
    h(
      'section',
      {
        // 5+ daraja (Husnixat): ikki ustunli to'r
        class: `screen lp${many ? ' lp--many' : ''}${o.levels.length >= 5 ? ' lp--grid' : ''}`,
        'data-testid': o.testId,
      },
      topBar(
        back,
        // Uzun nom ("Hayvonlar") 360px ekranda tugmalar orasiga sig'sin.
        h('h1', { class: `screen-title${o.title.length >= 8 ? ' is-long' : ''}` }, o.title),
        many ? (extras[0] ?? null) : null,
      ),
      list,
    ),
  );
  // Faqat daraja kartalari: extra kartaning "nafas olish" animatsiyasini appear bekor qilmasin.
  [...list.querySelectorAll('.lp-level')].forEach((el, i) =>
    anim.appear(el.firstElementChild as Element, 90 * i),
  );
  void say('daraja.tanla');
}

function extraCard(scope: Scope, x: PickerExtra, compact = false): HTMLElement {
  const icon = h('span', { class: 'lp-extra__icon moves' }, svg(x.icon));
  const card = h(
    'button',
    {
      type: 'button',
      class: `btn lp-extra${compact ? ' lp-extra--top' : ''}${x.highlight ? ' is-new' : ''}`,
      'aria-label': x.title,
      'data-testid': x.testId,
      'data-highlight': String(x.highlight),
    },
    icon,
    h('span', { class: 'lp-extra__title' }, x.title),
  );
  // Birinchi kirishda — yengil "nafas olish" (transform, arzon). Ochilgach ko'rsatilmaydi.
  if (x.highlight) {
    const a = run(
      icon,
      [{ transform: 'scale(1)' }, { transform: 'scale(1.14)' }, { transform: 'scale(1)' }],
      {
        duration: 1400,
        iterations: Infinity,
        easing: 'ease-in-out',
        fill: 'none',
      },
    );
    scope.add(() => a?.cancel());
  }
  scope.on(card, 'click', () => {
    sfx.tap();
    x.onOpen();
  });
  return card;
}
