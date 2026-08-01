import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, Link } from 'react-router-dom';
import ScrollToTop from './ScrollToTop';

describe('ScrollToTop', () => {
  beforeEach(() => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    document.documentElement.scrollTop = 120;
    document.body.scrollTop = 120;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('scrolls to the top when navigating to another page', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/blog']}>
        <ScrollToTop />
        <Link to="/games">games</Link>
        <Routes>
          <Route path="/blog" element={<div>blog</div>} />
          <Route path="/games" element={<div>games page</div>} />
        </Routes>
      </MemoryRouter>,
    );
    expect(window.scrollTo).toHaveBeenCalledWith(0, 0);

    window.scrollTo.mockClear();
    document.documentElement.scrollTop = 400;
    await user.click(screen.getByRole('link', { name: 'games' }));
    expect(screen.getByText('games page')).toBeInTheDocument();
    expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
    expect(document.documentElement.scrollTop).toBe(0);
  });

  it('skips reset when the URL has a hash anchor', () => {
    window.scrollTo.mockClear();
    document.documentElement.scrollTop = 200;
    render(
      <MemoryRouter initialEntries={['/about#faq']}>
        <ScrollToTop />
        <Routes>
          <Route path="/about" element={<div>about</div>} />
        </Routes>
      </MemoryRouter>,
    );
    expect(window.scrollTo).not.toHaveBeenCalled();
    expect(document.documentElement.scrollTop).toBe(200);
  });
});
