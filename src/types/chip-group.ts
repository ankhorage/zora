import type React from 'react';

import type { ButtonIconSpec } from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';
import type { ZoraControlSize } from './control';
import type { ZoraColorValue } from './theme';

export interface ChipGroupItem<TValue extends string = string> {
  label: React.ReactNode;
  value: TValue;
  disabled?: boolean;
  icon?: ButtonIconSpec;
  testID?: string;
}

interface ChipGroupBaseProps<TValue extends string> extends ZoraBaseProps {
  items: readonly ChipGroupItem<TValue>[];
  color?: ZoraColorValue;
  disabled?: boolean;
  size?: ZoraControlSize;
  wrap?: boolean;
}

interface ChipGroupSingleProps<TValue extends string> {
  multiple?: false;
  value?: TValue;
  onValueChange?: (value: TValue) => void;
}

interface ChipGroupMultipleProps<TValue extends string> {
  multiple: true;
  value?: readonly TValue[];
  onValueChange?: (value: TValue[]) => void;
}

export type ChipGroupProps<TValue extends string = string> = ChipGroupBaseProps<TValue> &
  (ChipGroupMultipleProps<TValue> | ChipGroupSingleProps<TValue>);
