import { expect, test } from 'bun:test';

test('Popover exposes the narrow ZORA-owned Surface overlay boundary', async () => {
  const source = await Bun.file('src/features/popover/adapters/inbound/Popover.tsx').text();

  expect(source).toContain("Button as SurfaceButton } from '@ankhorage/surface/button'");
  expect(source).toContain("Popover as SurfacePopover } from '@ankhorage/surface/popover'");
  expect(source).toContain('<SurfacePopover');
  expect(source).toContain('<SurfaceButton');
  expect(source).toContain('withZoraThemeScope');
});
