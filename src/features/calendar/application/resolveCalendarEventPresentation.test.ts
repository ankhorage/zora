import { expect, test } from 'bun:test';

import type { TemporalEvent } from '../../../types/temporal';

import { resolveCalendarEventPresentation } from './resolveCalendarEventPresentation';

const event: TemporalEvent = {
  id: 'planning',
  metadata: {
    media: { thumbnail: 'https://example.test/thumbnail.png' },
    provider: { code: 'instagram' },
    visual: { leading: 'https://example.test/leading.png' },
    workflow: { label: 'Needs approval' },
  },
  range: {
    allDay: false,
    end: '2026-12-04T10:00:00Z',
    start: '2026-12-04T09:00:00Z',
    timeZone: 'Europe/Zurich',
  },
  status: 'draft',
  title: 'Planning',
};

test('maps declared TemporalEvent metadata into rich Calendar event content', () => {
  expect(
    resolveCalendarEventPresentation(event, {
      leadingImage: 'metadata.visual.leading',
      provider: 'metadata.provider.code',
      status: 'metadata.workflow.label',
      thumbnail: 'metadata.media.thumbnail',
      title: 'metadata.workflow.label',
    }),
  ).toEqual({
    leadingImage: 'https://example.test/leading.png',
    provider: 'instagram',
    status: 'Needs approval',
    thumbnail: 'https://example.test/thumbnail.png',
    title: 'Needs approval',
  });
});

test('keeps a title-only event unchanged when no rich presentation is declared', () => {
  expect(resolveCalendarEventPresentation(event, undefined)).toEqual({
    leadingImage: undefined,
    provider: undefined,
    status: undefined,
    thumbnail: undefined,
    title: 'Planning',
  });
});
