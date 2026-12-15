import { describe, expect, test } from 'bun:test';

import { createGridInteractionsController } from './createGridInteractionsController';

const viewport = {
  height: 100,
  offsetX: 0,
  offsetY: 0,
  pixelsPerUnitX: 2,
  pixelsPerUnitY: 4,
  width: 100,
};
const items = [
  { height: 2, id: 'a', width: 3, x: 1, y: 1 },
  { height: 2, id: 'locked', locked: true, width: 2, x: 10, y: 1 },
];

describe('createGridInteractionsController', () => {
  test('maps independent viewport scales to a move preview without mutating items', () => {
    const intents: unknown[] = [];
    const controller = createGridInteractionsController({
      viewport,
      items,
      onIntent: (intent) => intents.push(intent),
    });
    controller.begin({ x: 3, y: 5 });
    controller.move({ x: 7, y: 13 });
    expect(intents).toEqual([
      { type: 'move', itemIds: ['a'], rects: [{ height: 2, id: 'a', width: 3, x: 3, y: 3 }] },
    ]);
    expect(items[0]).toEqual({ id: 'a', x: 1, y: 1, width: 3, height: 2 });
  });

  test('normalizes negative marquee drags and protects locked items', () => {
    const intents: unknown[] = [];
    const controller = createGridInteractionsController({
      viewport,
      items,
      marqueeMode: 'intersect',
      onIntent: (intent) => intents.push(intent),
    });
    controller.begin({ x: 24, y: 12 });
    controller.end({ x: 0, y: 0 });
    expect(intents).toEqual([
      { type: 'marquee', itemIds: ['a'], marquee: { height: 3, width: 12, x: 0, y: 0 } },
    ]);
  });

  test('keeps an active gesture while updating controlled props after a parent rerender', () => {
    const initialIntents: unknown[] = [];
    const rerenderedIntents: unknown[] = [];
    const controller = createGridInteractionsController({
      viewport,
      items,
      onIntent: (intent) => initialIntents.push(intent),
    });

    controller.begin({ x: 3, y: 5 });
    controller.update({
      viewport,
      items,
      onIntent: (intent) => rerenderedIntents.push(intent),
    });
    controller.end({ x: 7, y: 13 });

    expect(initialIntents).toEqual([]);
    expect(rerenderedIntents).toEqual([
      { type: 'move', itemIds: ['a'], rects: [{ height: 2, id: 'a', width: 3, x: 3, y: 3 }] },
    ]);
  });

  test('emits keyboard resize and accelerated movement only while interaction is enabled', () => {
    const intents: unknown[] = [];
    const controller = createGridInteractionsController({
      viewport,
      items,
      onIntent: (intent) => intents.push(intent),
      selectedIds: ['a'],
    });

    expect(controller.keyDown('ArrowRight', { x: 0, y: 0, altKey: true })).toBe(true);
    expect(controller.keyDown('ArrowDown', { x: 0, y: 0, shiftKey: true })).toBe(true);
    controller.update({
      interactionPolicy: 'passive',
      viewport,
      items,
      onIntent: (intent) => intents.push(intent),
      selectedIds: ['a'],
    });
    expect(controller.keyDown('ArrowLeft', { x: 0, y: 0 })).toBe(false);
    controller.begin({ x: 3, y: 5 });
    controller.end({ x: 7, y: 13 });

    expect(intents).toEqual([
      { type: 'resize', itemIds: ['a'], rects: [{ height: 2, id: 'a', width: 4, x: 1, y: 1 }] },
      { type: 'move', itemIds: ['a'], rects: [{ height: 2, id: 'a', width: 3, x: 1, y: 11 }] },
    ]);
  });

  test('maps a controlled external release into a world-space drop without bypassing passive policy', () => {
    const intents: unknown[] = [];
    const controller = createGridInteractionsController({
      viewport,
      items,
      onIntent: (intent) => intents.push(intent),
    });

    controller.drop('backlog-work', { x: 8, y: 12 });
    controller.update({
      interactionPolicy: 'passive',
      viewport,
      items,
      onIntent: (intent) => intents.push(intent),
    });
    controller.drop('backlog-work', { x: 12, y: 16 });

    expect(intents).toEqual([
      { drop: { point: { x: 4, y: 3 }, sourceId: 'backlog-work' }, itemIds: [], type: 'drop' },
    ]);
  });

  test('rejects external drops outside the receiving viewport and allows repeated identical drops', () => {
    const intents: unknown[] = [];
    const controller = createGridInteractionsController({
      viewport,
      items,
      onIntent: (intent) => intents.push(intent),
    });

    controller.drop('backlog-work', { x: -1, y: 10 });
    controller.drop('backlog-work', { x: 10, y: -1 });
    controller.drop('backlog-work', { x: 101, y: 10 });
    controller.drop('backlog-work', { x: 10, y: 101 });
    controller.drop('backlog-work', { x: 8, y: 12 });
    controller.drop('backlog-work', { x: 8, y: 12 });

    expect(intents).toHaveLength(2);
  });

  test('emits handle-driven resize intents for a pointer gesture', () => {
    const intents: unknown[] = [];
    const controller = createGridInteractionsController({
      viewport,
      items,
      onIntent: (intent) => intents.push(intent),
    });

    controller.begin({ x: 3, y: 5 }, 'bottom-right');
    controller.end({ x: 7, y: 13 });

    expect(intents).toEqual([
      { type: 'resize', itemIds: ['a'], rects: [{ height: 4, id: 'a', width: 5, x: 1, y: 1 }] },
    ]);
  });

  test('does not compound controlled move previews or reapply the release endpoint', () => {
    const intents: unknown[] = [];
    const initialItems = [{ height: 20, id: 'a', width: 20, x: 40, y: 40 }];
    const controller = createGridInteractionsController({
      viewport,
      items: initialItems,
      onIntent: (intent) => intents.push(intent),
    });

    controller.begin({ x: 80, y: 160 });
    controller.move({ x: 100, y: 160 });
    controller.update({
      viewport,
      items: [{ height: 20, id: 'a', width: 20, x: 50, y: 40 }],
      onIntent: (intent) => intents.push(intent),
    });
    controller.move({ x: 120, y: 160 });
    controller.update({
      viewport,
      items: [{ height: 20, id: 'a', width: 20, x: 60, y: 40 }],
      onIntent: (intent) => intents.push(intent),
    });
    controller.end({ x: 120, y: 160 });

    expect(intents).toEqual([
      { type: 'move', itemIds: ['a'], rects: [{ height: 20, id: 'a', width: 20, x: 50, y: 40 }] },
      { type: 'move', itemIds: ['a'], rects: [{ height: 20, id: 'a', width: 20, x: 60, y: 40 }] },
    ]);
  });

  test('keeps controlled resize, negative multi-item movement, cancel, and pan non-compounding', () => {
    const resizeIntents: unknown[] = [];
    const resizeController = createGridInteractionsController({
      viewport,
      items: [{ height: 20, id: 'a', width: 20, x: 40, y: 40 }],
      onIntent: (intent) => resizeIntents.push(intent),
    });

    resizeController.begin({ x: 120, y: 240 }, 'bottom-right');
    resizeController.move({ x: 140, y: 280 });
    resizeController.update({
      viewport,
      items: [{ height: 30, id: 'a', width: 30, x: 40, y: 40 }],
      onIntent: (intent) => resizeIntents.push(intent),
    });
    resizeController.move({ x: 160, y: 320 });
    resizeController.update({
      viewport,
      items: [{ height: 40, id: 'a', width: 40, x: 40, y: 40 }],
      onIntent: (intent) => resizeIntents.push(intent),
    });
    resizeController.end({ x: 160, y: 320 });

    const moveIntents: unknown[] = [];
    const moveController = createGridInteractionsController({
      viewport,
      items: [
        { height: 20, id: 'a', width: 20, x: 40, y: 40 },
        { height: 20, id: 'b', width: 20, x: 80, y: 40 },
      ],
      selectedIds: ['a', 'b'],
      onIntent: (intent) => moveIntents.push(intent),
    });

    moveController.begin({ x: 80, y: 160 });
    moveController.move({ x: 60, y: 120 });
    moveController.cancel();
    moveController.end({ x: 40, y: 80 });

    const panIntents: unknown[] = [];
    const panController = createGridInteractionsController({
      viewport,
      items: [],
      onIntent: (intent) => panIntents.push(intent),
    });

    panController.begin({ x: 20, y: 40, spaceKey: true });
    panController.move({ x: 40, y: 80 });
    panController.update({
      viewport: { ...viewport, offsetX: 5, offsetY: 2.5 },
      items: [],
      onIntent: (intent) => panIntents.push(intent),
    });
    panController.move({ x: 60, y: 120 });
    panController.end({ x: 60, y: 120 });

    expect(resizeIntents).toEqual([
      { type: 'resize', itemIds: ['a'], rects: [{ height: 30, id: 'a', width: 30, x: 40, y: 40 }] },
      { type: 'resize', itemIds: ['a'], rects: [{ height: 40, id: 'a', width: 40, x: 40, y: 40 }] },
    ]);
    expect(moveIntents).toEqual([
      {
        type: 'move',
        itemIds: ['a', 'b'],
        rects: [
          { height: 20, id: 'a', width: 20, x: 30, y: 30 },
          { height: 20, id: 'b', width: 20, x: 70, y: 30 },
        ],
      },
    ]);
    expect(panIntents).toEqual([
      {
        type: 'pan',
        itemIds: [],
        viewport: { ...viewport, offsetX: 5, offsetY: 2.5 },
      },
      {
        type: 'pan',
        itemIds: [],
        viewport: { ...viewport, offsetX: 10, offsetY: 5 },
      },
    ]);
  });
});
