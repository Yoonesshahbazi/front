import { describe, expect, it } from 'vitest';
import {
  isBrowserDeadHost,
  isCoreMegaApiHost,
  toSameOriginGoUrl,
  toSameOriginMediaUrl,
} from './siteProxy';

describe('siteProxy', () => {
  it('detects Arvan API and S3 hosts that hang in-region browsers', () => {
    expect(
      isBrowserDeadHost(
        'coremega-api-staging-4929ecf2dd-coremega-api.apps.ir-central1.arvancaas.ir',
      ),
    ).toBe(true);
    expect(
      isBrowserDeadHost('coremega-media-staging.s3.ir-thr-at1.arvanstorage.ir'),
    ).toBe(true);
    expect(isBrowserDeadHost('coremega.ir')).toBe(false);
  });

  it('treats api.coremega.ir as a browser-safe API host', () => {
    expect(isCoreMegaApiHost('api.coremega.ir')).toBe(true);
    expect(isCoreMegaApiHost('coremega.ir')).toBe(false);
    expect(isBrowserDeadHost('api.coremega.ir')).toBe(false);
  });

  it('rewrites API /go/ URLs onto the site origin', () => {
    expect(
      toSameOriginGoUrl(
        'https://coremega-api-staging-4929ecf2dd-coremega-api.apps.ir-central1.arvancaas.ir/go/e93c1850-ef59-4cdd-919d-dbdd7ed49cae/',
        'https://coremega.ir',
      ),
    ).toBe('https://coremega.ir/go/e93c1850-ef59-4cdd-919d-dbdd7ed49cae/');
    expect(toSameOriginGoUrl('/go/t/', 'https://coremega.ir')).toBe(
      'https://coremega.ir/go/t/',
    );
    expect(toSameOriginGoUrl('https://dragon-shop.ir/item', 'https://coremega.ir')).toBe(
      'https://dragon-shop.ir/item',
    );
  });

  it('rewrites Arvan S3 media onto same-origin /media', () => {
    expect(
      toSameOriginMediaUrl(
        'https://coremega-media-staging.s3.ir-thr-at1.arvanstorage.ir/media/covers/ps-foo.webp',
      ),
    ).toBe('/media/covers/ps-foo.webp');
  });
});
