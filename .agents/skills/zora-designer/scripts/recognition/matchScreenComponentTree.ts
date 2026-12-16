import { SCREEN_ROOT_VISUAL_ID } from '../constants/screenRecognition.ts';
import type {
  MatchedScreenNode,
  ScoredScreenComponent,
  ScreenArrangement,
  ScreenComponentMeta,
  ScreenMatchContext,
  ScreenMatchResult,
  ScreenRect,
  ScreenSpecNode,
  ScreenVisualNode,
} from '../types/screenRecognition.ts';

import { consumeScreenVisualRepeatedProps } from './consumeScreenVisualRepeatedProps.ts';
import { consumeScreenVisualTextProps } from './consumeScreenVisualTextProps.ts';
import { groupRepeatedScreenVisualChildren } from './groupRepeatedScreenVisualChildren.ts';
import { scoreScreenComponentCandidates } from './scoreScreenComponentCandidates.ts';

interface PreferredMatch {
  readonly scored: readonly ScoredScreenComponent[];
  readonly match?: MatchedScreenNode;
}

/*** Match a visual graph to the highest-confidence globally valid ZORA component tree. */
export function matchScreenComponentTree(input: {
  readonly components: readonly ScreenComponentMeta[];
  readonly minConfidence: number;
  readonly root: ScreenVisualNode;
  readonly screenId: string;
  readonly unresolvedComponentName?: string;
}): ScreenMatchResult {
  const candidates: ScreenMatchContext['candidates'] = [];
  const diagnostics: ScreenMatchContext['diagnostics'] = [];
  const context: ScreenMatchContext = {
    candidates,
    components: input.components,
    diagnostics,
    minConfidence: input.minConfidence,
    ...(input.unresolvedComponentName
      ? { unresolvedComponentName: input.unresolvedComponentName }
      : {}),
  };
  const matched = solveNode(input.root, context);
  if (!matched) {
    throw new Error('No direct manifest component can represent the analyzed screen root.');
  }
  const scores = collectScores(matched);
  return {
    candidates,
    confidence: scores.reduce((sum, score) => sum + score, 0) / Math.max(1, scores.length),
    diagnostics,
    root: toScreenSpecNode(matched, input.screenId),
  };
}

/*** Solve one visual subtree by trying semantic candidates before explicit unresolved fallback. */
function solveNode(
  visual: ScreenVisualNode,
  context: ScreenMatchContext,
  allowedNames?: ReadonlySet<string>,
): MatchedScreenNode | undefined {
  const preferred = matchPreferredNode(visual, context, allowedNames);
  return preferred.match ?? resolveUnresolvedNode(visual, context, allowedNames, preferred.scored);
}

/*** Match only confidence-qualified semantic candidates without applying unresolved fallback. */
function matchPreferredNode(
  visual: ScreenVisualNode,
  context: ScreenMatchContext,
  allowedNames?: ReadonlySet<string>,
): PreferredMatch {
  const scored = scoreScreenComponentCandidates(visual, context, allowedNames);
  for (const entry of scored.filter((candidate) => candidate.score >= context.minConfidence)) {
    const match = createCandidateMatch(visual, entry, context);
    if (match) return { match, scored };
  }
  return { scored };
}

/*** Match a matcher-created repeated group only through owner-declared structured consumption. */
function matchRepeatedGroup(
  visual: ScreenVisualNode,
  context: ScreenMatchContext,
  allowedNames: ReadonlySet<string>,
): MatchedScreenNode | undefined {
  const scored = scoreScreenComponentCandidates(visual, context, allowedNames);
  for (const entry of scored.filter((candidate) => candidate.score >= context.minConfidence)) {
    const props = consumeScreenVisualRepeatedProps(visual, entry.component);
    if (props) {
      return { children: [], component: entry.component, props, score: entry.score, visual };
    }
  }
  return undefined;
}

/*** Try to represent one visual subtree with an already-scored component candidate. */
function createCandidateMatch(
  visual: ScreenVisualNode,
  entry: ScoredScreenComponent,
  context: ScreenMatchContext,
): MatchedScreenNode | undefined {
  const consumedProps =
    consumeScreenVisualRepeatedProps(visual, entry.component) ??
    consumeScreenVisualTextProps(visual, entry.component);
  if (visual.children.length > 0 && consumedProps) {
    return {
      children: [],
      component: entry.component,
      props: consumedProps,
      score: entry.score,
      visual,
    };
  }

  const allowedChildren = resolveAllowedChildren(entry.component);
  if (visual.children.length > 0 && allowedChildren.length === 0) return undefined;

  const children = matchChildren(
    visual.children,
    context,
    new Set(allowedChildren),
    !isSyntheticGroup(visual),
  );
  if (!children) return undefined;
  return {
    children,
    component: entry.component,
    ...(consumedProps ? { props: consumedProps } : {}),
    score: entry.score,
    visual,
  };
}

/*** Match direct visual children while first offering repeated sibling runs to group-level metadata. */
function matchChildren(
  children: readonly ScreenVisualNode[],
  context: ScreenMatchContext,
  allowedNames: ReadonlySet<string>,
  allowGrouping: boolean,
): readonly MatchedScreenNode[] | undefined {
  const segments = allowGrouping
    ? groupRepeatedScreenVisualChildren(children)
    : children.map((child) => [child]);
  const matchedChildren: MatchedScreenNode[] = [];
  for (const segment of segments) {
    const grouped =
      segment.length > 1
        ? matchRepeatedGroup(createRepeatedGroupVisualNode(segment), context, allowedNames)
        : undefined;
    if (grouped) {
      matchedChildren.push(grouped);
      continue;
    }
    for (const child of segment) {
      const matched = solveNode(child, context, allowedNames);
      if (!matched) return undefined;
      matchedChildren.push(matched);
    }
  }
  return matchedChildren;
}

/*** Create a synthetic repeated visual node that remains owner-neutral until candidate matching. */
function createRepeatedGroupVisualNode(children: readonly ScreenVisualNode[]): ScreenVisualNode {
  const first = children.at(0);
  const last = children.at(-1);
  if (!first || !last) {
    throw new Error('Cannot create a repeated visual group from an empty sibling run.');
  }
  return {
    arrangement: inferRepeatedArrangement(children),
    bounds: unionRects(children.map((child) => child.bounds)),
    children,
    id: `group-${first.id}-${last.id}`,
    repeated: true,
  };
}

/*** Compute the smallest rectangle enclosing all supplied rectangles. */
function unionRects(rects: readonly ScreenRect[]): ScreenRect {
  const left = Math.min(...rects.map((rect) => rect.x));
  const top = Math.min(...rects.map((rect) => rect.y));
  const right = Math.max(...rects.map((rect) => rect.x + rect.width));
  const bottom = Math.max(...rects.map((rect) => rect.y + rect.height));
  return { height: bottom - top, width: right - left, x: left, y: top };
}

/*** Infer the coarse arrangement of a synthetic repeated sibling group. */
function inferRepeatedArrangement(children: readonly ScreenVisualNode[]): ScreenArrangement {
  const centersX = children.map((child) => child.bounds.x + child.bounds.width / 2);
  const centersY = children.map((child) => child.bounds.y + child.bounds.height / 2);
  const averageWidth = average(children.map((child) => child.bounds.width));
  const averageHeight = average(children.map((child) => child.bounds.height));
  if (spread(centersX) <= Math.max(3, averageWidth * 0.35)) return 'vertical';
  if (spread(centersY) <= Math.max(3, averageHeight * 0.35)) return 'horizontal';
  return 'grid';
}

/*** Detect matcher-created grouping nodes so nested matching does not regroup the same siblings. */
function isSyntheticGroup(visual: ScreenVisualNode): boolean {
  return visual.id.startsWith('group-');
}

/*** Resolve a configured unresolved marker instead of inventing a low-confidence real component. */
function resolveUnresolvedNode(
  visual: ScreenVisualNode,
  context: ScreenMatchContext,
  allowedNames: ReadonlySet<string> | undefined,
  scored: readonly ScoredScreenComponent[],
): MatchedScreenNode | undefined {
  const component = resolveUnresolvedComponent(context, allowedNames);
  if (!component) {
    context.diagnostics.push({
      kind: 'structure',
      message: `No component candidate can satisfy the confidence and parent/child constraints for ${visual.id}.`,
      nodeId: visual.id,
    });
    return undefined;
  }
  const best = scored.at(0);
  context.diagnostics.push({
    kind: 'unresolved',
    message: best
      ? `Region ${visual.id} remained unresolved; best candidate ${best.component.name} scored ${best.score.toFixed(2)}.`
      : `Region ${visual.id} remained unresolved because no eligible component candidate exists.`,
    nodeId: visual.id,
  });
  return {
    children: [],
    component,
    ...(component.blueprint?.defaultProps
      ? { props: { ...component.blueprint.defaultProps } }
      : {}),
    score: 0,
    visual,
  };
}

/*** Resolve the owner-supplied unresolved marker within current parent constraints. */
function resolveUnresolvedComponent(
  context: ScreenMatchContext,
  allowedNames: ReadonlySet<string> | undefined,
): ScreenComponentMeta | undefined {
  const component = context.unresolvedComponentName
    ? context.components.find((candidate) => candidate.name === context.unresolvedComponentName)
    : undefined;
  return component?.directManifestNode && (!allowedNames || allowedNames.has(component.name))
    ? component
    : undefined;
}

/*** Return the direct manifest child contract, including an explicit children slot when present. */
function resolveAllowedChildren(component: ScreenComponentMeta): readonly string[] {
  if (component.allowedChildren.length > 0) return component.allowedChildren;
  return component.slots?.children?.allowedChildren ?? component.allowedChildren;
}

/*** Convert a matched component subtree to the canonical Contracts UiNode shape. */
function toScreenSpecNode(node: MatchedScreenNode, screenId: string): ScreenSpecNode {
  const children = node.children.map((child) => toScreenSpecNode(child, screenId));
  // The Image graph root is the ZORA screen root; keep its stable `<screen>-screen` node id.
  const visualId = node.visual.id === SCREEN_ROOT_VISUAL_ID ? 'screen' : node.visual.id;
  return {
    id: `${screenId}-${visualId}`,
    type: node.component.name,
    ...(node.props ? { props: { ...node.props } } : {}),
    ...(children.length > 0 ? { children } : {}),
  };
}

/*** Collect selected confidence scores from the matched component tree. */
function collectScores(node: MatchedScreenNode): readonly number[] {
  return [node.score, ...node.children.flatMap((child) => collectScores(child))];
}

/*** Calculate the arithmetic mean of a numeric list. */
function average(values: readonly number[]): number {
  return values.reduce((sum, value) => sum + value, 0) / Math.max(1, values.length);
}

/*** Calculate the numeric spread of a list. */
function spread(values: readonly number[]): number {
  return Math.max(...values) - Math.min(...values);
}
