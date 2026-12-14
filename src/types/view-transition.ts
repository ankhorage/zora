import type React from 'react';

import type { ZoraBaseProps } from './base';

/** A transition class: `auto`, `none`, a custom class name, or a map from transition type to class that always includes `default`. Manifest authoring supports strings only; maps are available through code. */
export type ViewTransitionClass =
  (Readonly<Record<string, string>> & { readonly default: string }) | string;

/** Serializable description of a View Transition event; it never carries DOM or animation objects. */
export interface ViewTransitionEvent {
  /** The resolved React instance name: the explicit `name` when given, otherwise the name React generated for this transition. */
  readonly name: string;
  /** The transition types registered with `addTransitionType` for this transition. */
  readonly types: readonly string[];
}

/** Accepts the shared interaction policy for registry uniformity; a transition wrapper renders no interactive element. */
export interface ViewTransitionProps extends Pick<ZoraBaseProps, 'interactionPolicy'> {
  children?: React.ReactNode;
  /** Class applied when no more specific `enter`, `exit`, `update`, or `share` class matches. */
  default?: ViewTransitionClass;
  enter?: ViewTransitionClass;
  exit?: ViewTransitionClass;
  /** Unique identity for shared element transitions; matching names pair outgoing and incoming trees. */
  name?: string;
  share?: ViewTransitionClass;
  update?: ViewTransitionClass;
  onEnter?: (event: ViewTransitionEvent) => void;
  onExit?: (event: ViewTransitionEvent) => void;
  onShare?: (event: ViewTransitionEvent) => void;
  onUpdate?: (event: ViewTransitionEvent) => void;
}
