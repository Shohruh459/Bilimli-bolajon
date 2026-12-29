/** Ota-ona uchun natijalar: haftalik ustunlar, o'yinlar bo'yicha yulduzlar, tavsiya. Faqat shu qurilmada. */
import type { AgeId } from '../../content/ages';
import { bestLevel, getStarsTotal, weekPlays } from '../../engine/storage';
import { gamesFor } from '../../games/registry';
import { h, svg } from '../../ui/dom';
import { STAR } from '../../ui/garden-art';

const KUN = ['Ya', 'Du', 'Se', 'Ço', 'Pa', 'Ju', 'Şa'] as const;

export function natijalar(age: AgeId): HTMLElement {
  const week = weekPlays(new Date());
  const max = Math.max(1, ...week.map((d) => d.count));
  const total = week.reduce((s, d) => s + d.count, 0);

  const bars = h('ol', { class: 'nt-week', 'data-testid': 'week' });
  week.forEach((d, i) => {
    const bar = h('span', { class: 'nt-bar' });
    bar.style.height = `${(d.count / max) * 100}%`;
    const today = i === week.length - 1;
    bars.append(
      h(
        'li',
        { class: today ? 'is-today' : null, 'data-count': d.count },
        h('span', { class: 'nt-plot' }, h('span', { class: 'nt-value' }, String(d.count)), bar),
        h('span', { class: 'nt-day' }, today ? 'Bugun' : KUN[d.weekday]),
      ),
    );
  });

  const games = gamesFor(age).map((g) => ({
    title: g.title,
    stars: getStarsTotal(g.id),
    level: bestLevel(g.id),
  }));
  const least = games.reduce((a, b) => (b.stars < a.stars ? b : a));

  return h(
    'section',
    { class: 'nt', 'data-testid': 'natijalar' },
    h('h2', { class: 'nt-title' }, 'Natijalar'),
    h('p', { class: 'nt-lead' }, h('b', null, String(total)), ' ta öyin tugatildi, oxirgi 7 kun'),
    bars,
    h(
      'ul',
      { class: 'nt-games' },
      ...games.map((g) =>
        h(
          'li',
          null,
          h('span', { class: 'nt-name' }, g.title),
          h('span', { class: 'nt-level' }, g.level ? `${g.level}-daraja` : ''),
          h('span', { class: 'nt-stars' }, svg(STAR), String(g.stars)),
        ),
      ),
    ),
    h(
      'p',
      { class: 'nt-tip', 'data-testid': 'tavsiya' },
      `Tavsiya: «${least.title}»ni birga öynab köring — u eng kam öynalgan.`,
    ),
    h('p', { class: 'nt-note' }, 'Bu maʼlumot faqat şu qurilmada turadi, heç kimga yuborilmaydi.'),
  );
}
