import type { AgeId } from '../content/ages';
import type { GameMeta } from '../engine/game';

export const GAMES: readonly GameMeta[] = [
  {
    id: 'ranglar',
    age: '3-4',
    title: 'Ranglar',
    load: () => import('./colors-find/index'),
  },
  {
    id: 'shakllar',
    age: '3-4',
    title: 'Şakllar',
    load: () => import('./shapes-find/index'),
  },
  {
    id: 'hayvonlar',
    age: '3-4',
    title: 'Hayvonlar',
    load: () => import('./animals/index'),
  },
  {
    id: 'katta-kichik',
    age: '3-4',
    title: 'Katta — kiçik',
    load: () => import('./size-find/index'),
  },
  {
    id: 'sanash',
    age: '3-4',
    title: 'Sanaş',
    load: () => import('./count-find/index'),
  },
  {
    id: 'harflar',
    age: '5',
    title: 'Harflar',
    load: () => import('./letters-find/index'),
  },
  {
    id: 'raqamlar',
    age: '5',
    title: 'Raqamlar',
    load: () => import('./numbers-find/index'),
  },
  {
    id: 'juftini-top',
    age: '5',
    title: 'Juftini top',
    load: () => import('./memory/index'),
  },
  {
    id: 'ketma-ketlik',
    age: '5',
    title: 'Ketma-ketlik',
    load: () => import('./sequence/index'),
  },
  {
    id: 'chiziqlar',
    age: '5',
    title: 'Çiziqlar',
    load: () => import('./lines/index'),
  },
  {
    id: 'qoshish-ayirish',
    age: '6-7',
    title: 'Qöşiş — ayiriş',
    load: () => import('./add-sub/index'),
  },
  {
    id: 'oqish',
    age: '6-7',
    title: 'Böğinlab öqiş',
    load: () => import('./syllables/index'),
  },
  {
    id: 'soat',
    age: '6-7',
    title: 'Soat',
    load: () => import('./clock/index'),
  },
  {
    id: 'mantiq',
    age: '6-7',
    title: 'Topişmoqlar',
    load: () => import('./riddles/index'),
  },
  {
    id: 'husnixat',
    age: '6-7',
    title: 'Husnixat',
    load: () => import('./handwriting/index'),
  },
  {
    id: 'husnixat-bosh',
    age: '6-7',
    title: 'Boş harflar',
    parent: 'husnixat',
    load: () => import('./handwriting/capitals'),
  },
];

export function gamesFor(age: AgeId): GameMeta[] {
  return GAMES.filter((g) => g.age === age && !g.parent);
}

export function findGame(id: string): GameMeta | undefined {
  return GAMES.find((g) => g.id === id);
}
