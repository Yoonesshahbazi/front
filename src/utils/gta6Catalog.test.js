import { describe, expect, it, vi } from 'vitest';
import { gta6CampaignHref, withGta6LegalTable } from './gta6Catalog';

describe('gta6CampaignHref', () => {
  it('sends the GTA homepage campaign to the buy-path hub', () => {
    expect(gta6CampaignHref({ id: 'campaign-gta6', linkUrl: '/blog/gheymat-account-gta-6' })).toBe(
      '/landing/gta6',
    );
    expect(
      gta6CampaignHref({
        id: 'campaign-gta6-netflix',
        linkUrl: '/blog/khabar-gta-6-gameplay-netflix',
      }),
    ).toBe('/blog/khabar-gta-6-gameplay-netflix');
    expect(gta6CampaignHref({ id: 'other', linkUrl: '/blog/x' })).toBe('/blog/x');
  });
});

describe('withGta6LegalTable', () => {
  it('pins the canonical legal table and drops alias rows', async () => {
    const getGame = vi.fn(async () => ({ id: 'ps-gta6', title: 'Grand Theft Auto VI' }));
    const { list, count } = await withGta6LegalTable(
      [
        { id: 'ps-gta-vi', title: 'GTA VI' },
        { id: 'ps-control', title: 'Control' },
      ],
      2,
      { page: 1, storeKind: 'online', consoleFilter: 'all', getGame },
    );
    expect(list.map((g) => g.id)).toEqual(['ps-gta6', 'ps-control']);
    expect(count).toBe(2);
    expect(getGame).toHaveBeenCalledWith('ps-gta6', null, { storeKind: 'online' });
  });

  it('does not refetch the hub when the legal table is already in the list', async () => {
    const getGame = vi.fn();
    const { list } = await withGta6LegalTable(
      [
        { id: 'ps-gta6', title: 'Grand Theft Auto VI' },
        { id: 'ps-gta-vi', title: 'GTA VI' },
      ],
      2,
      {
        page: 1,
        storeKind: 'online',
        consoleFilter: 'all',
        query: 'gta 6',
        getGame,
      },
    );
    expect(list.map((g) => g.id)).toEqual(['ps-gta6']);
    expect(getGame).not.toHaveBeenCalled();
  });

  it('pins the hub for Lucia search intent', async () => {
    const getGame = vi.fn(async () => ({ id: 'ps-gta6', title: 'Grand Theft Auto VI' }));
    const { list } = await withGta6LegalTable([], 0, {
      page: 1,
      storeKind: 'online',
      query: 'لوسیا',
      getGame,
    });
    expect(list.map((g) => g.id)).toEqual(['ps-gta6']);
    expect(getGame).toHaveBeenCalled();
  });

  it('skips pin unless the search query is GTA 6', async () => {
    const getGame = vi.fn();
    const { list } = await withGta6LegalTable([{ id: 'ps-control' }], 1, {
      page: 1,
      storeKind: 'online',
      query: 'control',
      getGame,
    });
    expect(list).toEqual([{ id: 'ps-control' }]);
    expect(getGame).not.toHaveBeenCalled();
  });
});
