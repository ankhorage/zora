import type { ScreenVisualNode } from '../types/screenRecognition.ts';

const ALIGNMENT_FACTOR = 0.25;
const MAX_GAP_FACTOR = 1.5;
const SIZE_SIMILARITY = 0.18;

/*** Partition sibling visual nodes into deterministic repeated runs without forcing a semantic group. */
export function groupRepeatedScreenVisualChildren(
  children: readonly ScreenVisualNode[],
): readonly (readonly ScreenVisualNode[])[] {
  return children.reduce<readonly (readonly ScreenVisualNode[])[]>((segments, child) => {
    const current = segments.at(-1);
    const previous = current?.at(-1);
    if (current && previous && sharesRepeatedRun(previous, child)) {
      return [...segments.slice(0, -1), [...current, child]];
    }
    return [...segments, [child]];
  }, []);
}

/*** Determine whether adjacent siblings form one repeated visual run. */
function sharesRepeatedRun(left: ScreenVisualNode, right: ScreenVisualNode): boolean {
  if (!hasSimilarSize(left, right)) return false;
  const vertical =
    centerOffsetX(left, right) <=
      Math.max(left.bounds.width, right.bounds.width) * ALIGNMENT_FACTOR &&
    forwardVerticalGap(left, right) <=
      Math.max(left.bounds.height, right.bounds.height) * MAX_GAP_FACTOR;
  const horizontal =
    centerOffsetY(left, right) <=
      Math.max(left.bounds.height, right.bounds.height) * ALIGNMENT_FACTOR &&
    forwardHorizontalGap(left, right) <=
      Math.max(left.bounds.width, right.bounds.width) * MAX_GAP_FACTOR;
  return vertical || horizontal;
}

/*** Compare sibling dimensions using a symmetric relative tolerance. */
function hasSimilarSize(left: ScreenVisualNode, right: ScreenVisualNode): boolean {
  const widthDelta =
    Math.abs(left.bounds.width - right.bounds.width) /
    Math.max(1, Math.max(left.bounds.width, right.bounds.width));
  const heightDelta =
    Math.abs(left.bounds.height - right.bounds.height) /
    Math.max(1, Math.max(left.bounds.height, right.bounds.height));
  return widthDelta <= SIZE_SIMILARITY && heightDelta <= SIZE_SIMILARITY;
}

/*** Return the horizontal center distance between sibling regions. */
function centerOffsetX(left: ScreenVisualNode, right: ScreenVisualNode): number {
  return Math.abs(
    left.bounds.x + left.bounds.width / 2 - (right.bounds.x + right.bounds.width / 2),
  );
}

/*** Return the vertical center distance between sibling regions. */
function centerOffsetY(left: ScreenVisualNode, right: ScreenVisualNode): number {
  return Math.abs(
    left.bounds.y + left.bounds.height / 2 - (right.bounds.y + right.bounds.height / 2),
  );
}

/*** Return vertical separation only when the second sibling follows the first on screen. */
function forwardVerticalGap(left: ScreenVisualNode, right: ScreenVisualNode): number {
  if (right.bounds.y < left.bounds.y) return Number.POSITIVE_INFINITY;
  return Math.max(0, right.bounds.y - (left.bounds.y + left.bounds.height));
}

/*** Return horizontal separation only when the second sibling follows the first on screen. */
function forwardHorizontalGap(left: ScreenVisualNode, right: ScreenVisualNode): number {
  if (right.bounds.x < left.bounds.x) return Number.POSITIVE_INFINITY;
  return Math.max(0, right.bounds.x - (left.bounds.x + left.bounds.width));
}
