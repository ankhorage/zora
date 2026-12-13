import type React from 'react';

import type { GameDefinition, GameInput, GameOutput } from '@ankhorage/game';

import type { ZoraBaseProps } from './base';

type GameOverlayCornerPlacement = 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';

export type GamePointerEvents = 'auto' | 'box-none' | 'box-only' | 'none';
export type GameEntityEasing = 'ease-in' | 'ease-in-out' | 'ease-out' | 'linear';

export interface GameEntityMotionProps {
  readonly motionAlternate?: boolean;
  readonly motionDelayMs?: number;
  readonly motionDurationMs?: number;
  readonly motionEasing?: GameEntityEasing;
  readonly motionEssential?: boolean;
  readonly motionOffsetX?: number;
  readonly motionOffsetY?: number;
  readonly motionOpacityDelta?: number;
  readonly motionPaused?: boolean;
  readonly motionRepeat?: boolean;
  readonly motionRotationDelta?: number;
  readonly motionScaleDelta?: number;
  readonly transitionDurationMs?: number;
  readonly transitionEasing?: GameEntityEasing;
}
export type GameOverlayPlacement =
  'bottom' | 'center' | 'fill' | 'top' | GameOverlayCornerPlacement;

export interface GameFieldProps extends ZoraBaseProps {
  readonly accessibilityLabel?: string;
  readonly aspectRatio?: number;
  readonly children?: React.ReactNode;
  readonly clip?: boolean;
  readonly fill?: boolean;
  readonly minHeight?: number;
  readonly testID?: string;
}

export interface GameEntityProps extends GameEntityMotionProps, ZoraBaseProps {
  readonly accessibilityLabel?: string;
  readonly children?: React.ReactNode;
  readonly height?: number;
  readonly hidden?: boolean;
  readonly measurementId?: string;
  readonly opacity?: number;
  readonly pointerEvents?: GamePointerEvents;
  readonly rotation?: number;
  readonly scale?: number;
  readonly testID?: string;
  readonly width?: number;
  readonly x?: number;
  readonly y?: number;
  readonly zIndex?: number;
}

export interface GameKeyboardBinding {
  readonly key: string;
  readonly entityId?: string;
  readonly eventType?: string;
  readonly preventDefault?: boolean;
}

export interface GameInputZoneProps extends ZoraBaseProps {
  readonly eventType: string;
  readonly accessibilityLabel?: string;
  readonly continuous?: boolean;
  readonly enabled?: boolean;
  readonly entityId?: string;
  readonly height?: number;
  readonly keyboardBindings?: readonly GameKeyboardBinding[];
  readonly testID?: string;
  readonly width?: number;
  readonly x?: number;
  readonly y?: number;
  readonly zIndex?: number;
}

export interface GameMeasurementProbeProps extends ZoraBaseProps {
  readonly sourceId: string;
  readonly targetId: string;
  readonly delayMs?: number;
  readonly enabled?: boolean;
  readonly entityId?: string;
  readonly eventType?: string;
}

export interface GameOverlayProps extends ZoraBaseProps {
  readonly accessibilityLabel?: string;
  readonly blocking?: boolean;
  readonly children?: React.ReactNode;
  readonly padding?: number;
  readonly placement?: GameOverlayPlacement;
  readonly testID?: string;
}

export interface GameProps extends GameFieldProps {
  readonly definition: GameDefinition;
  readonly autoAdvanceTime?: boolean;
  readonly input?: GameInput;
  readonly resetKey?: string;
  readonly seed?: number;
  readonly onOutput?: (output: GameOutput) => void;
}
