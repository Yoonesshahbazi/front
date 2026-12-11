import { describe, expect, it } from 'vitest';
import { limitAttachments, validateTicketDraft } from './supportForm';

describe('support ticket draft', () => {
  it('asks for a category, title, and description', () => {
    expect(validateTicketDraft({ category: '', subject: '', body: '' })).toBe(
      'دسته موضوع را انتخاب کن.',
    );
    expect(
      validateTicketDraft({ category: 'returns', subject: '  ', body: 'شرح' }),
    ).toBe('عنوان را بنویس.');
    expect(
      validateTicketDraft({ category: 'returns', subject: 'عنوان', body: '' }),
    ).toBe('شرح را بنویس.');
    expect(
      validateTicketDraft({ category: 'returns', subject: 'عنوان', body: 'شرح' }),
    ).toBe('');
  });

  it('keeps at most two allowed attachments', () => {
    const png = { name: 'a.png', type: 'image/png', size: 100 };
    const pdf = { name: 'b.pdf', type: 'application/pdf', size: 100 };
    const extra = { name: 'c.png', type: 'image/png', size: 100 };
    const exe = { name: 'run.exe', type: 'application/octet-stream', size: 20 };
    const big = { name: 'big.png', type: 'image/png', size: 6 * 1024 * 1024 };

    const kept = limitAttachments([], [png, pdf, extra]);
    expect(kept.files).toHaveLength(2);
    expect(kept.error).toBe('حداکثر ۲ فایل می‌توانی پیوست کنی.');

    expect(limitAttachments([], [exe]).error).toBe('فقط تصویر یا PDF مجاز است.');
    expect(limitAttachments([], [big]).error).toBe('هر فایل باید کمتر از ۵ مگابایت باشد.');
  });
});
