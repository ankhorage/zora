import React, { ViewTransition as ReactViewTransition } from 'react';

import type { ViewTransitionEvent, ViewTransitionProps } from '../../../../types/view-transition';
import { resolveViewTransitionClass } from '../../utils/resolveViewTransitionClass';
import { useViewTransitionReducedMotion } from '../../utils/useViewTransitionReducedMotion';

/*** Wrap a handler so it receives a serializable event instead of the DOM animation instance. */
function toPortableHandler(handler: ((event: ViewTransitionEvent) => void) | undefined) {
  if (handler === undefined) return undefined;
  return (instance: { readonly name: string }, types: readonly string[]) => {
    handler({ name: instance.name, types: [...types] });
  };
}

/***
 * Renders the stable React 19.3 ViewTransition and disables its animations under reduced motion.
 *
 * Transitions activate only for updates inside `startTransition`, Suspense reveals, and
 * `useDeferredValue` updates; ordinary urgent state updates never animate. Shared element
 * transitions need the same unique `name` in the outgoing and incoming trees. Custom class names
 * are web-only: consumers supply the matching `::view-transition-*` CSS, and ZORA adds no styling.
 * Requires React 19.3 or newer on web.
 */
export function ViewTransition({
  children,
  name,
  default: defaultClass,
  enter,
  exit,
  update,
  share,
  onEnter,
  onExit,
  onUpdate,
  onShare,
}: ViewTransitionProps) {
  const reduceMotion = useViewTransitionReducedMotion();
  return (
    <ReactViewTransition
      name={name}
      default={resolveViewTransitionClass(defaultClass, reduceMotion)}
      enter={resolveViewTransitionClass(enter, reduceMotion)}
      exit={resolveViewTransitionClass(exit, reduceMotion)}
      update={resolveViewTransitionClass(update, reduceMotion)}
      share={resolveViewTransitionClass(share, reduceMotion)}
      onEnter={toPortableHandler(onEnter)}
      onExit={toPortableHandler(onExit)}
      onUpdate={toPortableHandler(onUpdate)}
      onShare={toPortableHandler(onShare)}
    >
      {children}
    </ReactViewTransition>
  );
}
