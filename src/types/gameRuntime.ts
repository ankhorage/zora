import type { GameEvent, GameOutput, GameSession } from '@ankhorage/game';
import type { InteractionPolicy } from '@ankhorage/surface';

export interface GameMeasurementBounds {
  readonly bottom: number;
  readonly height: number;
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly width: number;
}

export type GameMeasurementReader = () => Promise<GameMeasurementBounds | undefined>;

export interface GameMeasurementRegistry {
  readonly measure: (id: string) => Promise<GameMeasurementBounds | undefined>;
  readonly registerMeasurement: (id: string, reader: GameMeasurementReader) => () => void;
}

export interface GameRuntimeValue {
  readonly session: GameSession;
  readonly dispatch: (event: GameEvent) => void;
}

export interface GameRuntimeContextValue extends GameRuntimeValue, GameMeasurementRegistry {
  readonly interactionPolicy?: InteractionPolicy;
}

export interface GameRuntimeState {
  readonly key: string;
  readonly outputs: readonly GameOutput[];
  readonly revision: number;
  readonly session: GameSession;
}
