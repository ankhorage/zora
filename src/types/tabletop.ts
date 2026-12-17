import type React from 'react';

import type { ZoraBaseProps } from './base';

export type PlayingCardSuit = 'clubs' | 'diamonds' | 'hearts' | 'spades';
export type TabletopCardSize = 'large' | 'medium' | 'small';
export type TabletopShape = 'circle' | 'oval' | 'rounded';
export type TabletopSeatCount = 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface PlayingCardValue {
  readonly rank: string;
  readonly suit: PlayingCardSuit;
}
export interface TabletopSeatState {
  readonly id: string;
  readonly label: React.ReactNode;
  readonly accessibilityLabel?: string;
  readonly cards?: readonly PlayingCardValue[];
  readonly disabled?: boolean;
  readonly faceDownCards?: number;
  readonly muted?: boolean;
  readonly selected?: boolean;
  readonly sublabel?: React.ReactNode;
  readonly tokenLabel?: React.ReactNode;
}
export type TabletopGameSeatPresentation = Omit<TabletopSeatState, 'id'>;
export interface TabletopGameSeatDefinition {
  readonly defaultState: TabletopGameSeatPresentation;
  readonly id: string;
}
export interface TabletopGameParticipantState {
  readonly seatId: string;
  readonly state: Partial<TabletopGameSeatPresentation>;
}
export interface CreateTabletopGameSeatsInput {
  readonly participants: readonly TabletopGameParticipantState[];
  readonly seats: readonly TabletopGameSeatDefinition[];
  readonly missingParticipantState?: Partial<TabletopGameSeatPresentation>;
}
export interface TabletopColorScheme {
  readonly cardBack: string;
  readonly cardBackBorder: string;
  readonly cardBorder: string;
  readonly cardSurface: string;
  readonly cardText: string;
  readonly mutedText: string;
  readonly redSuitText: string;
  readonly seatBorder: string;
  readonly seatMutedText: string;
  readonly seatSelectedBorder: string;
  readonly seatSurface: string;
  readonly seatText: string;
  readonly tableBorder: string;
  readonly tableFelt: string;
  readonly tableInnerBorder: string;
  readonly tableMutedText: string;
  readonly tableText: string;
  readonly tokenSurface: string;
  readonly tokenText: string;
}
export type TabletopColorOverrides = Partial<TabletopColorScheme>;
export interface PlayingCardBackProps extends ZoraBaseProps {
  readonly accessibilityLabel?: string;
  readonly colorScheme?: TabletopColorOverrides;
  readonly muted?: boolean;
  readonly size?: TabletopCardSize;
}
export interface PlayingCardHandProps extends ZoraBaseProps {
  readonly accessibilityLabel?: string;
  readonly cards?: readonly PlayingCardValue[];
  readonly colorScheme?: TabletopColorOverrides;
  readonly faceDownCards?: number;
  readonly muted?: boolean;
  readonly size?: TabletopCardSize;
}
export interface PlayingCardProps extends ZoraBaseProps {
  readonly card: PlayingCardValue;
  readonly accessibilityLabel?: string;
  readonly colorScheme?: TabletopColorOverrides;
  readonly muted?: boolean;
  readonly selected?: boolean;
  readonly size?: TabletopCardSize;
}
export interface GameTabletopProps extends ZoraBaseProps {
  readonly seats: readonly TabletopSeatState[];
  readonly accessibilityLabel?: string;
  readonly cardSize?: TabletopCardSize;
  readonly centerCards?: readonly PlayingCardValue[];
  readonly centerLabel?: React.ReactNode;
  readonly centerSublabel?: React.ReactNode;
  readonly colorScheme?: TabletopColorOverrides;
  readonly disabled?: boolean;
  readonly seatCount?: TabletopSeatCount;
  readonly shape?: TabletopShape;
}
export interface PokerTrainingPlayer {
  readonly position: string;
  readonly bet?: number;
  readonly cards?: readonly PlayingCardValue[];
  readonly folded?: boolean;
  readonly isHero?: boolean;
  readonly stack?: number;
}
export type PokerTrainingTableSize = '6max' | '9max';
export interface PokerTrainingTaskTableData {
  readonly blinds?: { readonly big: number; readonly small: number };
  readonly communityCards?: readonly PlayingCardValue[];
  readonly heroCards?: readonly PlayingCardValue[];
  readonly heroPosition?: string;
  readonly players?: readonly PokerTrainingPlayer[];
  readonly pot?: number;
  readonly tableSize?: PokerTrainingTableSize;
}
export interface PokerTrainingTableProps extends Omit<
  GameTabletopProps,
  'centerCards' | 'centerLabel' | 'centerSublabel' | 'seatCount' | 'seats'
> {
  readonly defaultStackBigBlinds?: number;
  readonly task?: PokerTrainingTaskTableData;
}
export interface CreatePokerTrainingTableStateOptions {
  readonly defaultStackBigBlinds?: number;
}
export interface PokerTrainingTableState {
  readonly accessibilityLabel: string;
  readonly centerCards: readonly PlayingCardValue[];
  readonly seatCount: TabletopSeatCount;
  readonly seats: readonly TabletopSeatState[];
  readonly centerLabel?: string;
  readonly centerSublabel?: string;
}
