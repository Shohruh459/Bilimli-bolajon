/**
 * Telegram mini app. Telegram'ning tashqi skripti ulanmaydi (CSP 'self', tashqi so'rov yo'q) — kerakli
 * bir necha buyruq to'g'ridan-to'g'ri yuboriladi. Telegram ochishda beradigan foydalanuvchi ma'lumoti
 * (tgWebAppData) o'qilmaydi va saqlanmaydi.
 */
type Proxy = { postEvent(type: string, data: string): void };

const KEY = 'ilmli:telegram';

/** Ochilish manzilidan Telegram versiyasi; Telegram'da bo'lmasa null. */
export function tgVersiya(hash: string): string | null {
  return /[#&?]tgWebAppVersion=([\d.]+)/.exec(hash)?.[1] ?? null;
}

export function kamida(versiya: string, kerak: string): boolean {
  const [a = 0, b = 0] = versiya.split('.').map(Number);
  const [x = 0, y = 0] = kerak.split('.').map(Number);
  return a > x || (a === x && b >= y);
}

let versiya: string | null = null;

/** Ilova o'z manzilini (#/...) yozishidan oldin chaqiriladi. Sahifa yangilansa — sessiyadan eslaydi. */
function aniqla(): string | null {
  const v = tgVersiya(location.hash);
  try {
    if (v) sessionStorage.setItem(KEY, v);
    return v ?? sessionStorage.getItem(KEY);
  } catch {
    return v;
  }
}

function yubor(type: string, data: unknown = ''): void {
  const proxy = (window as { TelegramWebviewProxy?: Proxy }).TelegramWebviewProxy;
  try {
    if (proxy) proxy.postEvent(type, JSON.stringify(data));
    else if (window.parent !== window)
      window.parent.postMessage(
        JSON.stringify({ eventType: type, eventData: data }),
        'https://web.telegram.org',
      );
  } catch {
    // Telegram tushunmasa ham ilova ishlayveradi
  }
}

export const telegramda = (): boolean => versiya !== null;

export function initTelegram(): void {
  versiya = aniqla();
  if (!versiya) return;
  yubor('web_app_ready');
  yubor('web_app_expand');
  if (kamida(versiya, '6.9')) yubor('web_app_set_header_color', { color: '#bfe6f5' });
  // Bola bexosdan yopib, yozishmalarga chiqib ketmasin: so'raydi; pastga surish yopmaydi
  if (kamida(versiya, '6.2')) yubor('web_app_setup_closing_behavior', { need_confirmation: true });
  if (kamida(versiya, '7.7'))
    yubor('web_app_setup_swipe_behavior', { allow_vertical_swipe: false });
}

/** Ilovani telefonning o'z brauzerida ochadi: ekranga faqat o'sha yerdan qo'shiladi. */
export function brauzerdaOch(): void {
  yubor('web_app_open_link', { url: location.origin + location.pathname });
}
