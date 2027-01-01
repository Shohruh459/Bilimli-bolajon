/**
 * 6–7 yosh: "Husnixat" — kichik yozma harflar; alohida kartada "Bosh harflar" (capitals.ts).
 */
import { tracePreview } from '../../engine/trace-pad';
import { CAPITALS } from './capital-glyphs';
import { GAME_ID, HX_LEVELS, layout, layoutOf, SIZE } from './logic';
import { handwriting } from './write';

export default handwriting({
  starId: GAME_ID,
  title: 'Husnixat',
  levelsTestId: 'hx-levels',
  layout,
  print: 'lower',
  intro: 'husnixat.intro',
  letters: HX_LEVELS.map((l) => l.letters),
  extraGame: {
    title: 'Boş harflar',
    testId: 'extra-bosh',
    icon: tracePreview(layoutOf(CAPITALS.a, 'a').strokes, SIZE, '#1E2A47', 22),
    id: 'husnixat-bosh',
  },
});
