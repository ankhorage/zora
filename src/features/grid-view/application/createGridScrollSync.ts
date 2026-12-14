import type {
  GridPendingScroll,
  GridScrollAxis,
  GridScrollPosition,
  GridScrollSync,
  GridScrollSyncOptions,
} from '../../../types/grid-view';
import {
  ANIMATED_SCROLL_WINDOW_MS,
  IMMEDIATE_SCROLL_WINDOW_MS,
  SCROLL_POSITION_TOLERANCE,
} from '../constants/scroll';

import { resolveScrollEventSource } from './resolveScrollEventSource';

const AXES: readonly GridScrollAxis[] = ['x', 'y'];
interface EchoTail {
  lastOffset: number;
  target: number;
}

/*** Arbitrates native scroll ownership so programmatic offsets never become viewport proposals. */
export function createGridScrollSync({
  scrollTo,
  onUserScroll,
  acceptUnownedScroll = true,
  now = Date.now,
  schedule = setTimeout,
  cancel = clearTimeout,
}: GridScrollSyncOptions): GridScrollSync {
  // A requested native position is not proof that the platform reached it. Keeping
  // target and observed positions separate prevents rebasing echoes becoming pans.
  let expectedPosition: GridScrollPosition = { x: 0, y: 0 };
  let observedPosition: GridScrollPosition = { x: 0, y: 0 };
  const pending = new Map<GridScrollAxis, GridPendingScroll>();
  const inFlight = new Map<GridScrollAxis, number>();
  const userGestures = new Set<GridScrollAxis>();
  const echoTails = new Map<GridScrollAxis, EchoTail>();
  const timers = new Map<GridScrollAxis, ReturnType<typeof setTimeout>>();

  const clearTimer = (axis: GridScrollAxis) => {
    const timer = timers.get(axis);
    if (timer !== undefined) cancel(timer);
    timers.delete(axis);
  };
  const release = (axis: GridScrollAxis) => {
    clearTimer(axis);
    pending.delete(axis);
    inFlight.delete(axis);
  };
  const adopt = (axis: GridScrollAxis, offset: number) => {
    const displacement = offset - readAxis(observedPosition, axis);
    observedPosition = withAxis(observedPosition, axis, offset);
    expectedPosition = withAxis(expectedPosition, axis, offset);
    if (displacement !== 0) onUserScroll(axis, displacement);
  };
  const adoptFromExpected = (axis: GridScrollAxis, offset: number) => {
    const displacement = offset - readAxis(expectedPosition, axis);
    observedPosition = withAxis(observedPosition, axis, offset);
    expectedPosition = withAxis(expectedPosition, axis, offset);
    if (displacement !== 0) onUserScroll(axis, displacement);
  };
  const settle = (axis: GridScrollAxis, finalOffset?: number) => {
    const pendingScroll = pending.get(axis);
    const offset = finalOffset ?? inFlight.get(axis);
    release(axis);
    if (offset === undefined) return;
    if (pendingScroll?.animated && !isSameOffset(offset, pendingScroll.target)) {
      echoTails.set(axis, { lastOffset: offset, target: pendingScroll.target });
    } else {
      echoTails.delete(axis);
    }
    if (acceptUnownedScroll) adoptFromExpected(axis, offset);
    else observedPosition = withAxis(observedPosition, axis, offset);
  };
  /*** Restores a locked native axis and retains ownership until a new native drag takes it over. */
  const restore = (axis: GridScrollAxis, offset: number, target: number) => {
    release(axis);
    echoTails.delete(axis);
    userGestures.delete(axis);
    observedPosition = withAxis(observedPosition, axis, offset);
    expectedPosition = withAxis(expectedPosition, axis, target);
    pending.set(axis, {
      animated: false,
      expiresAt: Number.POSITIVE_INFINITY,
      restoring: true,
      target,
    });
    if (!isSameOffset(offset, target)) scrollTo(axis, target, false);
  };
  const scrolled = (axis: GridScrollAxis, offset: number) => {
    const pendingScroll = pending.get(axis);
    if (pendingScroll?.restoring) {
      observedPosition = withAxis(observedPosition, axis, offset);
      if (!isSameOffset(offset, pendingScroll.target)) restore(axis, offset, pendingScroll.target);
      return;
    }
    if (userGestures.has(axis)) {
      adopt(axis, offset);
      return;
    }
    const tail = echoTails.get(axis);
    if (tail) {
      if (isContinuingProgrammaticEcho(tail, offset)) {
        observedPosition = withAxis(observedPosition, axis, offset);
        if (acceptUnownedScroll) expectedPosition = withAxis(expectedPosition, axis, offset);
        if (isSameOffset(offset, tail.target)) echoTails.delete(axis);
        else tail.lastOffset = offset;
        return;
      }
      echoTails.delete(axis);
    }
    let currentPending = pendingScroll;
    if (currentPending?.animated && now() > currentPending.expiresAt) {
      currentPending = { ...currentPending, expiresAt: now() + ANIMATED_SCROLL_WINDOW_MS };
      pending.set(axis, currentPending);
    }
    const source = resolveScrollEventSource(currentPending, offset, now());
    if (source === 'in-flight' && currentPending) {
      clearTimer(axis);
      inFlight.set(axis, offset);
      timers.set(
        axis,
        schedule(() => settle(axis), Math.max(0, currentPending.expiresAt - now())),
      );
      observedPosition = withAxis(observedPosition, axis, offset);
      return;
    }
    if (source === 'settled') {
      release(axis);
      observedPosition = withAxis(observedPosition, axis, offset);
      return;
    }
    if (currentPending && !acceptUnownedScroll) {
      release(axis);
      observedPosition = withAxis(observedPosition, axis, offset);
      return;
    }
    if (acceptUnownedScroll) adoptFromExpected(axis, offset);
    else adopt(axis, offset);
  };

  return {
    isCurrent: (next) =>
      AXES.every((axis) => isSameOffset(readAxis(expectedPosition, axis), readAxis(next, axis))),
    request: (next, animated) => {
      const windowMs = animated ? ANIMATED_SCROLL_WINDOW_MS : IMMEDIATE_SCROLL_WINDOW_MS;
      const expiresAt = now() + windowMs;
      for (const axis of AXES) {
        const target = readAxis(next, axis);
        if (isSameOffset(readAxis(expectedPosition, axis), target)) continue;
        release(axis);
        echoTails.delete(axis);
        userGestures.delete(axis);
        pending.set(axis, { animated, expiresAt, target });
        scrollTo(axis, target, animated);
        expectedPosition = withAxis(expectedPosition, axis, target);
      }
    },
    restore,
    scrolled,
    dragBegan: (axis, offset) => {
      const pendingScroll = pending.get(axis);
      if (pendingScroll?.restoring && !isSameOffset(offset, pendingScroll.target)) {
        restore(axis, offset, pendingScroll.target);
        return;
      }
      release(axis);
      echoTails.delete(axis);
      userGestures.add(axis);
      // Native scroll-begin can arrive after a descendant responder releases and already
      // includes that responder's terminal displacement. It establishes the scroll baseline;
      // only subsequent scroll frames are user viewport movement.
      observedPosition = withAxis(observedPosition, axis, offset);
      expectedPosition = withAxis(expectedPosition, axis, offset);
    },
    scrollEnded: (axis, offset) => {
      const pendingScroll = pending.get(axis);
      if (pendingScroll?.restoring) {
        if (!isSameOffset(offset, pendingScroll.target))
          restore(axis, offset, pendingScroll.target);
        return;
      }
      if (userGestures.has(axis)) {
        scrolled(axis, offset);
        userGestures.delete(axis);
        return;
      }
      scrolled(axis, offset);
      if (pending.has(axis)) settle(axis, offset);
    },
    dispose: () => {
      for (const axis of AXES) release(axis);
      echoTails.clear();
      userGestures.clear();
    },
  };
}

/*** Suppresses delayed monotonic frames toward the old programmatic target until an actual drag/end. */
function isContinuingProgrammaticEcho({ lastOffset, target }: EchoTail, offset: number): boolean {
  const step = offset - lastOffset;
  if (Math.abs(step) <= SCROLL_POSITION_TOLERANCE) return true;
  return (
    Math.sign(step) === Math.sign(target - lastOffset) &&
    Math.abs(target - offset) <= Math.abs(target - lastOffset) + SCROLL_POSITION_TOLERANCE
  );
}

/*** Reads one axis of a physical scroll position. */
function readAxis(value: GridScrollPosition, axis: GridScrollAxis): number {
  return axis === 'x' ? value.x : value.y;
}

/*** Replaces one axis of a physical scroll position. */
function withAxis(
  value: GridScrollPosition,
  axis: GridScrollAxis,
  offset: number,
): GridScrollPosition {
  return axis === 'x' ? { ...value, x: offset } : { ...value, y: offset };
}

/*** Treats offsets within the native positioning tolerance as the same scroll offset. */
function isSameOffset(left: number, right: number): boolean {
  return Math.abs(left - right) <= SCROLL_POSITION_TOLERANCE;
}
