// Bundle byudjeti: bosh sahifa (index.html dan to'g'ridan-to'g'ri yuklanadigan) JS va CSS gzip hajmi.
// O'yinlar lazy chunk — ular bu hisobga kirmaydi, lekin har biri alohida limitga ega.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join } from 'node:path';

const LIMITS = { entryJs: 40 * 1024, css: 12 * 1024, chunk: 30 * 1024 };
const dist = 'dist';
const html = readFileSync(join(dist, 'index.html'), 'utf8');
const gz = (file) => gzipSync(readFileSync(join(dist, file))).length;
const refs = (re) => [...html.matchAll(re)].map((m) => m[1].replace(/^.*?assets\//, 'assets/'));

const entryJs = refs(/<script[^>]+src="([^"]+\.js)"/g);
const css = refs(/<link[^>]+href="([^"]+\.css)"/g);
const sum = (files) => files.reduce((a, f) => a + gz(f), 0);

const errors = [];
const report = (name, size, limit) => {
  const ok = size <= limit;
  console.log(
    `${ok ? '✓' : '✗'} ${name}: ${(size / 1024).toFixed(1)} KB gzip (limit ${limit / 1024} KB)`,
  );
  if (!ok) errors.push(name);
};

report('bosh JS', sum(entryJs), LIMITS.entryJs);
report('CSS', sum(css), LIMITS.css);
for (const f of readdirSync(join(dist, 'assets')).filter((f) => f.endsWith('.js'))) {
  if (entryJs.includes(`assets/${f}`)) continue; // o'z limiti bor (yuqorida)
  const size = gz(join('assets', f));
  if (size > LIMITS.chunk) report(`chunk ${f}`, size, LIMITS.chunk);
}
// Rasmlar (WebP, oldindan chizilgan 3D): har biri va hammasi — arzon telefon, sekin internet.
// 1500 edi; Koinot va O'rmon ko'rinishlari uchun 2100 (ikkalasi ham offline ishlashi kerak).
const RASM = { bitta: 110, jami: 2100 };
const rasm = readdirSync(join(dist, 'assets'))
  .filter((f) => f.endsWith('.webp'))
  .map((f) => [f, statSync(join(dist, 'assets', f)).size / 1024]);
const jami = rasm.reduce((a, [, kb]) => a + kb, 0);
console.log(
  `${jami <= RASM.jami ? '✓' : '✗'} rasmlar: ${jami.toFixed(0)} KB (limit ${RASM.jami} KB)`,
);
if (jami > RASM.jami) errors.push('rasmlar jami');
for (const [f, kb] of rasm) if (kb > RASM.bitta) errors.push(`${f} ${kb.toFixed(0)} KB`);
if (errors.length) {
  console.error(`Byudjet oshib ketdi: ${errors.join(', ')}`);
  process.exit(1);
}
