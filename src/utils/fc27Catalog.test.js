import { describe, expect, it, vi } from 'vitest';
import { withFc27LegalTable } from './fc27Catalog';

describe('withFc27LegalTable', () => {
  it('pins the canonical legal table and drops edition alias rows', async () => {
    const getGame = vi.fn(async () => ({ id: 'ps-ea-fc-27', title: 'EA Sports FC 27' }));
    const { list, count } = await withFc27LegalTable(
      [
        { id: 'ps-fc27-standard-edition', title: 'FC 27 Standard' },
        { id: 'ps-control', title: 'Control' },
      ],
      2,
      { page: 1, storeKind: 'online', consoleFilter: 'all', query: 'fc 27', getGame },
    );
    expect(list.map((g) => g.id)).toEqual(['ps-ea-fc-27', 'ps-control']);
    expect(count).toBe(2);
    expect(getGame).toHaveBeenCalledWith('ps-ea-fc-27', null, { storeKind: 'online' });
  });

  it('does not refetch the hub when the legal table is already in the list', async () => {
    const getGame = vi.fn();
    const { list } = await withFc27LegalTable(
      [
        { id: 'ps-ea-fc-27', title: 'EA Sports FC 27' },
        { id: 'ps-fc27-ultimate-edition', title: 'FC 27 Ultimate' },
      ],
      2,
      {
        page: 1,
        storeKind: 'online',
        consoleFilter: 'all',
        query: 'فیفا 27',
        getGame,
      },
    );
    expect(list.map((g) => g.id)).toEqual(['ps-ea-fc-27']);
    expect(getGame).not.toHaveBeenCalled();
  });

  it('skips pin unless the search query is FC 27', async () => {
    const getGame = vi.fn();
    const { list } = await withFc27LegalTable([{ id: 'ps-control' }], 1, {
      page: 1,
      storeKind: 'online',
      query: 'control',
      getGame,
    });
    expect(list).toEqual([{ id: 'ps-control' }]);
    expect(getGame).not.toHaveBeenCalled();
  });
});
