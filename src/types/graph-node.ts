import type React from 'react';

import type { ZoraBaseProps } from './base';
import type { IconProps } from './icon';

/** A node-local point in unscaled pixels, measured from the node's top-left corner. */
export interface GraphNodePoint {
  readonly x: number;
  readonly y: number;
}

/** An optional connection anchor presented by a GraphNode; connection rules belong to the caller. */
export interface GraphNodePort {
  readonly id: string;
  readonly direction: 'input' | 'output';
  readonly label: string;
  readonly disabled?: boolean;
  readonly testID?: string;
}

/** Generic, cross-platform node presentation shared by graph and canvas hosts. */
export interface GraphNodeProps extends ZoraBaseProps {
  /** Optional default header title. Omit all header props to compose the entire card body. */
  readonly title?: string;
  readonly description?: string;
  /** Leading icon source, rendered with the ZORA Icon. */
  readonly icon?: IconProps;
  /** Trailing caller-supplied badge content, rendered with the ZORA Badge. */
  readonly badge?: React.ReactNode;
  /** Arbitrary ZORA content composed beneath the title. */
  readonly children?: React.ReactNode;
  readonly ports?: readonly GraphNodePort[];
  readonly selected?: boolean;
  readonly disabled?: boolean;
  readonly readOnly?: boolean;
  /** Unscaled node width in pixels; defaults to 224. */
  readonly width?: number;
  /** Controlled press. Omit it, with `onMove`, to leave pointer handling to the host. */
  readonly onPress?: () => void;
  /** Controlled drag in screen-pixel deltas. Omit it to attach no gesture handlers. */
  readonly onMove?: (delta: GraphNodePoint) => void;
  readonly onPortPress?: (portId: string) => void;
  /** Reports a port's anchor center in node-local pixels whenever layout changes. */
  readonly onPortLayout?: (portId: string, anchor: GraphNodePoint) => void;
}
