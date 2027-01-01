/** "Husnixat" ichidagi "Bosh harflar": o'sha daftar, o'sha tartib, bosh yozma harflar. */
import { HX_LEVELS, layoutOf } from './logic';
import { CAPITALS } from './capital-glyphs';
import { handwriting } from './write';

export default handwriting({
  // Yulduzlar husnixat.bosh.N — ota-ona ekranida Husnixat hisobiga qo'shiladi
  starId: 'husnixat.bosh',
  title: 'Boş harflar',
  levelsTestId: 'hx-bosh-levels',
  layout: (id) => layoutOf(CAPITALS[id], id),
  print: 'upper',
  intro: 'husnixat.bosh',
  letters: HX_LEVELS.map((l) => l.letters),
});
