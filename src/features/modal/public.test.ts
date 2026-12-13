import { expect, test } from 'bun:test';

import { modalMeta } from './modalMeta';

test('Modal exposes the published React Native adapter and serializable manifest contract', async () => {
  const publicSource = await Bun.file('src/features/modal/public.ts').text();

  expect(publicSource).toContain("from '@ankhorage/surface/modal'");
  expect(modalMeta.props).not.toHaveProperty('closeOnBackdrop');
  expect(modalMeta.props).not.toHaveProperty('title');
  expect(modalMeta.props).not.toHaveProperty('footer');
  expect(modalMeta.props.presentationStyle.category).toBe('iOS presentation');
  expect(modalMeta.props.hardwareAccelerated.category).toBe('Android presentation');
  expect(modalMeta.events.orientationChange).toEqual({
    label: 'Orientation change',
    eventType: 'modal.orientationChange',
    payloadFields: [{ path: 'orientation', type: 'string', label: 'Orientation' }],
  });
});
