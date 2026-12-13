import { describe, expect, test } from 'bun:test';

import type { GameMeasurementBounds } from '../../../../types/gameRuntime';

import { createGameMeasurementEvent } from './createGameMeasurementEvent';

const source: GameMeasurementBounds = {
  bottom: 50,
  height: 10,
  left: 20,
  right: 30,
  top: 40,
  width: 10,
};

const target: GameMeasurementBounds = {
  bottom: 65,
  height: 20,
  left: 25,
  right: 45,
  top: 45,
  width: 20,
};

describe('createGameMeasurementEvent', () => {
  test('reports raw source and target bounds without deciding collision semantics', () => {
    const event = createGameMeasurementEvent({
      eventType: 'geometry.sample',
      sourceId: 'projectile:1',
      targetId: 'player',
      source,
      target,
    });

    expect(event.type).toBe('geometry.sample');
    expect(event.entityId).toBe('projectile:1');
    expect(event.payload).toEqual({
      sourceId: 'projectile:1',
      targetId: 'player',
      source: { bottom: 50, height: 10, left: 20, right: 30, top: 40, width: 10 },
      target: { bottom: 65, height: 20, left: 25, right: 45, top: 45, width: 20 },
    });
  });

  test('allows the dispatched Game entity context to differ from the measured source id', () => {
    expect(
      createGameMeasurementEvent({
        eventType: 'geometry.sample',
        entityId: 'actor:1',
        sourceId: 'visual:1',
        targetId: 'player',
        source,
        target,
      }).entityId,
    ).toBe('actor:1');
  });
});
