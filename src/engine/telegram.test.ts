import { describe, expect, it } from 'vitest';
import pkg from '../../package.json';
import { APP_VERSION } from '../content/ui';
import { kamida, tgVersiya } from './telegram';

describe('Telegram mini app', () => {
  it('oçiliş manzilidan taniydi', () => {
    expect(tgVersiya('#tgWebAppData=x%3D1&tgWebAppVersion=8.0&tgWebAppPlatform=ios')).toBe('8.0');
    expect(tgVersiya('#/oyin/harflar/1')).toBeNull();
    expect(tgVersiya('')).toBeNull();
  });

  it('versiyalarni son sifatida solişiradi', () => {
    expect(kamida('7.10', '7.7')).toBe(true);
    expect(kamida('7.7', '7.7')).toBe(true);
    expect(kamida('8.0', '7.7')).toBe(true);
    expect(kamida('6.9', '7.7')).toBe(false);
  });
});

it('ota-ona ekranidagi versiya — package.json dagi', () => {
  expect(APP_VERSION).toBe(pkg.version);
});
