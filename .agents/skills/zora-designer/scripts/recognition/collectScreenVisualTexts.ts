import type { ScreenVisualNode } from '../types/screenRecognition.ts';

/*** Collect non-empty OCR text from one visual subtree in screen order. */
export function collectScreenVisualTexts(visual: ScreenVisualNode): readonly string[] {
  const ownText = visual.text?.trim();
  return [
    ...(ownText ? [ownText] : []),
    ...visual.children.flatMap((child) => collectScreenVisualTexts(child)),
  ];
}
