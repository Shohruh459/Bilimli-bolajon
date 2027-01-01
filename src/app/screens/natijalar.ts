/** Ota-ona uchun natijalar: haftalik ustunlar, o'yinlar bo'yicha yulduzlar, tavsiya. Faqat shu qurilmada. */
import type { AgeId } from '../../content/ages';
import { holat, type Daraja } from '../../engine/bilim';
import {
  bestLevel,
  getMavzular,
  getStarsTotal,
  haftalikOsish,
  weekPlays,
} from '../../engine/storage';
import { gamesFor } from '../../games/registry';
import { h, svg } from '../../ui/dom';
import { STAR } from '../../ui/garden-art';
import { MASHQ, mavzuNomi, UYDA } from './holat-matni';

const KUN = ['Ya', 'Du', 'Se', 'Ço', 'Pa', 'Ju', 'Şa'] as const;

const DARAJA: Readonly<Record<Daraja, string>> = {
  biladi: 'Biladi',
  organyapti: 'Örganyapti',
  yordam: 'Yordam kerak',
  kam: 'Hali maʼlumot kam',
};
/** Ro'yxatda ko'pi bilan shuncha qiyin mavzu: uzun ro'yxat ota-onani cho'chitadi */
const KOP_QIYIN = 3;
const OSDI = 0.1;

/** "Harflar — Örganyapti. B va D ni adaştiradi" */
function bilimi(id: string, now: Date) {
  const h = holat(getMavzular(id));
  const nom = (m: string) => mavzuNomi(id, m);
  const farq = haftalikOsish(id, now);
  const izoh = [
    ...h.adashadi.slice(0, 2).map(([a, b]) => `${nom(a)} va ${nom(b)} ni adaştiradi`),
    ...(h.qiyin.length
      ? [`Qiyin: ${[...new Set(h.qiyin.map(nom))].slice(0, KOP_QIYIN).join(', ')}`]
      : []),
    ...(farq !== null && farq >= OSDI ? ['Ötgan haftadan yaxşiroq'] : []),
  ];
  return { ...h, izoh };
}

export function natijalar(age: AgeId): HTMLElement {
  const now = new Date();
  const week = weekPlays(now);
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
    id: g.id,
    ...bilimi(g.id, now),
  }));
  const least = games.reduce((a, b) => (b.stars < a.stars ? b : a));
  const uyda =
    games.find((g) => g.daraja === 'yordam') ??
    games.find((g) => g.daraja === 'organyapti' && g.izoh.length);
  const tavsiya = uyda
    ? `Uyda birga: «${uyda.title}». ${UYDA[uyda.id] ?? ''}`
    : `Tavsiya: «${least.title}»ni birga öynab köring — u eng kam öynalgan.`;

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
          h('span', { class: 'nt-stars' }, svg(STAR), String(g.stars)),
          h(
            'span',
            { class: 'nt-holat', 'data-holat': MASHQ.has(g.id) ? 'mashq' : g.daraja },
            MASHQ.has(g.id) ? 'Maşq öyini, baholanmaydi' : DARAJA[g.daraja],
          ),
          h('span', { class: 'nt-level' }, g.level ? `${g.level}-daraja` : ''),
          g.izoh.length ? h('span', { class: 'nt-izoh' }, `${g.izoh.join('. ')}.`) : null,
        ),
      ),
    ),
    h('p', { class: 'nt-tip', 'data-testid': 'tavsiya' }, tavsiya),
    h('p', { class: 'nt-note' }, 'Holat bolaning birinçi urinişda bergan oxirgi javoblaridan.'),
    h('p', { class: 'nt-note' }, 'Bu maʼlumot faqat şu qurilmada turadi, heç kimga yuborilmaydi.'),
  );
}
