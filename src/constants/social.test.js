import { describe, expect, it } from 'vitest';
import {
  CONTACT_EMAIL,
  CONTACT_EMAIL_MAILTO,
  CONTACT_HOURS,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  SUPPORT_TELEGRAM_HANDLE,
  SUPPORT_TELEGRAM_URL,
  TELEGRAM_HANDLE,
  TELEGRAM_URL,
} from './social';

describe('social contact constants', () => {
  it('points at the direct phone and public Telegram channel', () => {
    expect(CONTACT_PHONE_DISPLAY).toBe('0921 085 3895');
    expect(CONTACT_PHONE_TEL).toBe('tel:+989210853895');
    expect(TELEGRAM_HANDLE).toBe('@coremega_game');
    expect(TELEGRAM_URL).toBe('https://t.me/coremega_game');
    expect(SUPPORT_TELEGRAM_HANDLE).toBe('@coremega_support');
    expect(SUPPORT_TELEGRAM_URL).toBe('https://t.me/coremega_support');
    expect(CONTACT_EMAIL).toBe('info@coremega.ir');
    expect(CONTACT_EMAIL_MAILTO).toBe('mailto:info@coremega.ir');
    expect(CONTACT_HOURS).toBe('هر روز، ۹ تا ۲۱، به وقت تهران');
  });
});
