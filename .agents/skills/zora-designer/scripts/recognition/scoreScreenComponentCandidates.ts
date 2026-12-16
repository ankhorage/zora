import { SCREEN_ROOT_VISUAL_ID } from '../constants/screenRecognition.ts';
import type {
  ScoredScreenComponent,
  ScreenComponentMeta,
  ScreenScoringContext,
  ScreenVisualNode,
} from '../types/screenRecognition.ts';

import { consumeScreenVisualRepeatedProps } from './consumeScreenVisualRepeatedProps.ts';
import { consumeScreenVisualTextProps } from './consumeScreenVisualTextProps.ts';

/*** Score eligible owner-supplied components against one visual subtree. */
export function scoreScreenComponentCandidates(
  visual: ScreenVisualNode,
  context: ScreenScoringContext,
  allowedNames?: ReadonlySet<string>,
): readonly ScoredScreenComponent[] {
  const ordered = context.components
    .filter(
      (component) =>
        component.directManifestNode &&
        isRootCandidate(visual, component) &&
        component.name !== context.unresolvedComponentName &&
        (!allowedNames || allowedNames.has(component.name)),
    )
    .map((component) => ({
      component,
      score: scoreCandidate(visual, component, context.minConfidence),
    }))
    .sort(
      (left, right) =>
        right.score - left.score || specificity(right.component) - specificity(left.component),
    );
  ordered.slice(0, 3).forEach((entry) => {
    context.candidates.push({
      componentName: entry.component.name,
      nodeId: visual.id,
      score: entry.score,
    });
  });
  return ordered;
}

/*** Combine deterministic metadata evidence with the interaction-evidence gate. */
function scoreCandidate(
  visual: ScreenVisualNode,
  component: ScreenComponentMeta,
  minConfidence: number,
): number {
  const canConsumeText = Boolean(consumeScreenVisualTextProps(visual, component));
  const canConsumeRepeated = Boolean(consumeScreenVisualRepeatedProps(visual, component));
  const base = scoreMetadata(visual, component, canConsumeText, canConsumeRepeated);
  // Keep interactive metadata below the confidence gate until non-text interaction evidence exists.
  return hasInteractionContract(component) && !canConsumeRepeated
    ? Math.min(base, Math.max(0, minConfidence - 0.01))
    : base;
}

/*** Keep the visual screen root structural while allowing semantic matching below it. */
function isRootCandidate(visual: ScreenVisualNode, component: ScreenComponentMeta): boolean {
  return visual.id !== SCREEN_ROOT_VISUAL_ID || component.category === 'layout';
}

/*** Score component metadata without product-specific component tables. */
function scoreMetadata(
  visual: ScreenVisualNode,
  component: ScreenComponentMeta,
  canConsumeText: boolean,
  canConsumeRepeated: boolean,
): number {
  const haystack = `${component.name} ${component.description ?? ''}`.toLowerCase();
  return clamp(
    categoryBaseScore(component.category, visual.children.length > 0) +
      screenSemanticScore(visual, haystack) +
      arrangementSemanticScore(visual, haystack) +
      repeatedSemanticScore(visual, haystack) +
      textSemanticScore(visual, haystack) +
      (canConsumeText ? 0.25 : 0) +
      (canConsumeRepeated ? 0.3 : 0) +
      patternSemanticScore(visual, component),
  );
}

/*** Detect interactivity exclusively from owner-supplied metadata contracts. */
function hasInteractionContract(component: ScreenComponentMeta): boolean {
  return (
    Object.keys(component.events ?? {}).length > 0 ||
    Object.keys(component.bindings?.events ?? {}).length > 0 ||
    Object.values(component.props).some((prop) => prop.type === 'action')
  );
}

/*** Score screen-root semantics from generic component metadata text. */
function screenSemanticScore(visual: ScreenVisualNode, haystack: string): number {
  return visual.id === SCREEN_ROOT_VISUAL_ID && containsAny(haystack, ['screen', 'page', 'layout'])
    ? 0.45
    : 0;
}

/*** Score coarse layout semantics from inferred arrangement and generic metadata text. */
function arrangementSemanticScore(visual: ScreenVisualNode, haystack: string): number {
  if (visual.arrangement === 'grid' && containsAny(haystack, ['grid', 'tile', 'rail'])) return 0.3;
  if (
    visual.arrangement === 'horizontal' &&
    containsAny(haystack, ['row', 'inline', 'group', 'rail'])
  ) {
    return 0.2;
  }
  if (
    visual.arrangement === 'vertical' &&
    containsAny(haystack, ['stack', 'list', 'section', 'column', 'group'])
  ) {
    return 0.2;
  }
  return 0;
}

/*** Score repeated visual geometry against generic repeated-content semantics. */
function repeatedSemanticScore(visual: ScreenVisualNode, haystack: string): number {
  return visual.repeated &&
    containsAny(haystack, ['card', 'item', 'list', 'grid', 'rail', 'row', 'group'])
    ? 0.2
    : 0;
}

/*** Score OCR evidence against generic text-bearing component semantics. */
function textSemanticScore(visual: ScreenVisualNode, haystack: string): number {
  return hasVisualText(visual) &&
    containsAny(haystack, ['text', 'heading', 'label', 'title', 'input', 'search'])
    ? 0.2
    : 0;
}

/*** Detect whether a visual subtree contains any OCR text evidence. */
function hasVisualText(visual: ScreenVisualNode): boolean {
  return Boolean(visual.text?.trim()) || visual.children.some((child) => hasVisualText(child));
}

/*** Slightly favor semantic patterns that can consume a meaningful visual subtree. */
function patternSemanticScore(visual: ScreenVisualNode, component: ScreenComponentMeta): number {
  return component.category === 'pattern' && visual.children.length >= 2
    ? Math.min(0.15, visual.children.length * 0.03)
    : 0;
}

/*** Return evidence-neutral category priors that remain below normal confidence on their own. */
function categoryBaseScore(category: string, hasChildren: boolean): number {
  const normalized = category.toLowerCase();
  if (hasChildren) {
    if (normalized === 'pattern') return 0.4;
    if (normalized === 'layout') return 0.38;
    if (normalized === 'component') return 0.3;
    if (normalized === 'foundation') return 0.26;
    return 0.24;
  }
  if (normalized === 'component') return 0.28;
  if (normalized === 'foundation') return 0.26;
  if (normalized === 'pattern') return 0.24;
  return 0.2;
}

/*** Rank component categories so semantic patterns win score ties over primitives. */
function specificity(component: ScreenComponentMeta): number {
  if (component.category === 'pattern') return 4;
  if (component.category === 'component') return 3;
  if (component.category === 'layout') return 2;
  return 1;
}

/*** Check whether a string contains any provided semantic token. */
function containsAny(value: string, tokens: readonly string[]): boolean {
  return tokens.some((token) => value.includes(token));
}

/*** Clamp a confidence value to the inclusive zero-to-one interval. */
function clamp(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}
