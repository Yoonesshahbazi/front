import { describe, expect, it } from 'vitest';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  TELEGRAM_HANDLE,
  TELEGRAM_URL,
} from './social';

describe('social contact constants', () => {
  it('points at the direct phone and public Telegram channel', () => {
    expect(CONTACT_PHONE_DISPLAY).toBe('0921 085 3895');
    expect(CONTACT_PHONE_TEL).toBe('tel:+989210853895');
    expect(TELEGRAM_HANDLE).toBe('@coremega_game');
    expect(TELEGRAM_URL).toBe('https://t.me/coremega_game');
  });
});
