import './styles/tokens.css';
import './styles/fonts.css';
import './styles/base.css';
import './styles/app.css';
import { createApp } from './app/app';
import { isStarted } from './app/app';
import { installChildGuard } from './engine/guard';
import { foiz, korsat, rasmlar, rasmYukla } from './app/yuklash';
import { initPwa, yangilandi } from './engine/pwa';
import { blooms, flyFrames, guide, startLayers } from './ui/garden-art';
import { initTelegram } from './engine/telegram';

installChildGuard();
initTelegram();
initPwa(() => !isStarted());

/** Birinchi ekran rasmlari shuncha kutiladi, keyin baribir ochiladi */
const KUTISH = 10_000;
/** "Yangi versiya" yozuvini o'qib ulgurish uchun */
const YANGI_VAQT = 1500;

async function och(root: HTMLElement): Promise<void> {
  const yangi = yangilandi();
  const matn = yangi ? 'Yangi versiya oçilmoqda' : 'Yuklanmoqda';
  const kut = (ms: number) => new Promise((r) => setTimeout(r, ms));
  const { sun, cloudA, cloudB, ground } = startLayers();
  const urls = rasmlar([sun, cloudA, cloudB, ground, guide(), ...flyFrames(), ...blooms()]);
  let done = 0;
  korsat(root, matn, 0);
  const rasm = rasmYukla(urls, () => korsat(root, matn, foiz(++done, urls.length)));
  await Promise.all([Promise.race([rasm, kut(KUTISH)]), yangi && kut(YANGI_VAQT)]);
  createApp(root);
}

const root = document.getElementById('app');
if (root) void och(root);
