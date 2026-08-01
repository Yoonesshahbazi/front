import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const css = readFileSync(resolve(process.cwd(), 'src/index.css'), 'utf8');

function ruleBody(selector) {
  const at = css.indexOf(`${selector} {`);
  if (at === -1) return '';
  return css.slice(at, css.indexOf('}', at));
}

describe('selected filter chip theme', () => {
  it('defines the mustard/orange chip tokens', () => {
    expect(css).toContain('--chip-active-bg: #4a382b;');
    expect(css).toContain('--chip-active-border: #ff9110;');
    expect(css).toContain('--chip-active-text: #ffffff;');
  });

  it('paints active segmented tabs with white text on mustard', () => {
    const body = ruleBody('.segmented-tab.active,\n.channel-tab.active');
    expect(body).toContain('color: var(--chip-active-text)');
    expect(body).toContain('background: var(--chip-active-bg)');
    expect(body).toContain('border-color: var(--chip-active-border)');
    expect(body).not.toContain('background: var(--accent)');
  });

  it('reuses the same treatment for store filter chips', () => {
    const body = ruleBody('.store-chip.active');
    expect(body).toContain('color: var(--chip-active-text)');
    expect(body).toContain('background: var(--chip-active-bg)');
    expect(body).toContain('border-color: var(--chip-active-border)');
  });

  it('reserves a transparent ring so chips keep their size when selected', () => {
    const body = ruleBody('.segmented-tab,\n.channel-tab');
    expect(body).toContain('border: 1px solid transparent');
  });

  it('styles the search icon button with the same mustard chip tokens', () => {
    const body = ruleBody('.btn-search-icon');
    expect(body).toContain('background: var(--chip-active-bg)');
    expect(body).toContain('border: 1px solid var(--chip-active-border)');
    expect(body).toContain('color: var(--chip-active-text)');
    expect(body).toContain('border-radius: 50%');
  });

  it('removes focus rings from buttons and button-like controls', () => {
    expect(css).toContain('button:focus-visible');
    expect(css).toContain('.btn-search-icon:focus-visible');
    expect(css).toContain('outline: none !important');
    expect(css).toContain('-webkit-tap-highlight-color: transparent');
    // Inputs still get a keyboard ring
    const field = ruleBody('.cm-field__control:focus-visible');
    expect(field).toContain('outline: 2px solid var(--accent)');
  });
});
