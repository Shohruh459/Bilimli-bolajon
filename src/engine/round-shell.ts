/** Raundli o'yinlar uchun umumiy qobiq: yuqori panel (orqaga, nuqtalar, yana eshitish) va maydon. */
import './round-shell.css';
import { iconButton } from '../ui/button';
import { h } from '../ui/dom';
import { topBar } from '../ui/topbar';
import type { GameApi } from './game';
import { sfx } from './sfx';

export interface Shell {
  readonly stage: HTMLElement;
  readonly body: HTMLElement;
  /** index-raund boshlandi: nuqtalar yangilanadi */
  progress(index: number): void;
}

export function roundShell(
  { root, scope, exit }: GameApi,
  o: { cls: string; testId: string; rounds: number; onRepeat: () => void },
): Shell {
  const back = iconButton('back', 'Orqaga');
  const repeat = iconButton('speaker', 'Yana eşitiş');
  const dots = h('div', { class: 'rs-dots', role: 'progressbar' });
  for (let i = 0; i < o.rounds; i++) dots.append(h('span', { class: 'dot' }));
  const body = h('div', { class: 'rs-body' });
  const stage = h(
    'section',
    { class: `screen rs ${o.cls}`, 'data-testid': o.testId },
    topBar(back, dots, repeat),
    body,
  );
  root.append(stage);
  scope.on(back, 'click', () => {
    sfx.tap();
    exit();
  });
  scope.on(repeat, 'click', () => {
    sfx.tap();
    o.onRepeat();
  });
  return {
    stage,
    body,
    progress(index) {
      [...dots.children].forEach((d, i) => {
        d.classList.toggle('is-done', i < index);
        d.classList.toggle('is-now', i === index);
      });
      stage.dataset.round = String(index);
    },
  };
}
