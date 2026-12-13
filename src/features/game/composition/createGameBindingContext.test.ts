import { describe, expect, test } from 'bun:test';

import type { BindingExpression } from '@ankhorage/contracts';
import type { GameSession } from '@ankhorage/game';
import { resolveRuntimeBindingExpressionSync } from '@ankhorage/runtime/bindings';

import { createGameBindingContext } from './createGameBindingContext';

const session: GameSession = {
  definitionId: 'binding-demo',
  stageId: 'main',
  phase: 'playing',
  state: { health: 80, progress: 0.5 },
  entities: {
    player: {
      id: 'player',
      templateId: 'actor',
      state: { label: 'Player', x: 42, y: 73 },
    },
    shot: {
      id: 'shot',
      templateId: 'projectile',
      state: { label: 'A', x: 50, y: 60 },
    },
  },
  scheduled: [],
  elapsedMs: 120,
  sequence: 4,
};

const playerXExpression = {
  capability: 'context.game.session.entities.player.state.x',
} satisfies BindingExpression;

const healthExpression = {
  capability: 'context.game.session.state.health',
} satisfies BindingExpression;

const entitiesExpression = {
  capability: 'context.game.entities',
} satisfies BindingExpression;

describe('createGameBindingContext', () => {
  test('resolves ordinary Runtime context bindings from the local Game session', () => {
    const context = createGameBindingContext(session);

    expect(resolveRuntimeBindingExpressionSync(playerXExpression, { context })).toBe(42);
    expect(resolveRuntimeBindingExpressionSync(healthExpression, { context })).toBe(80);
  });

  test('exposes current entities as a repeatable array with stable ids', () => {
    const context = createGameBindingContext(session);
    const entities = resolveRuntimeBindingExpressionSync(entitiesExpression, { context });

    expect(Array.isArray(entities)).toBe(true);
    expect(entities).toEqual(Object.values(session.entities));
  });

  test('owns only the local game namespace', () => {
    expect(createGameBindingContext(session)).toEqual({
      game: {
        entities: Object.values(session.entities),
        session,
      },
    });
  });
});
