import type {
  ScreenOcrLine,
  ScreenOcrResult,
  ScreenOcrWord,
  ScreenRect,
  ScreenTextObservation,
} from '../types/screenRecognition.ts';

const RELIABLE_WORD_CONFIDENCE = 80;
const MAX_DECORATIVE_GLYPH_LENGTH = 3;
const DECORATIVE_GLYPH_HEIGHT_RATIO = 1.4;

/*** Convert Image OCR output to line-level screen observations without decorative glyph noise. */
export function toScreenTextObservations(
  result: ScreenOcrResult,
): readonly ScreenTextObservation[] {
  const observations = result.lines.flatMap(toLineObservations);
  if (observations.length > 0) return observations;
  const text = result.text.trim();
  return text ? [{ confidence: normalizeConfidence(result.confidence), text }] : [];
}

/*** Convert one OCR line after excluding evidenced decorative glyph words. */
function toLineObservations(line: ScreenOcrLine): readonly ScreenTextObservation[] {
  const reliableHeights = line.words.filter(isReliableWord).map((word) => word.bounds.height);
  if (reliableHeights.length === 0) return toObservation(line.text, line.bounds, line.confidence);

  const referenceHeight = median(reliableHeights);
  const retained = line.words.filter((word) => !isDecorativeGlyphWord(word, referenceHeight));
  if (retained.length === line.words.length) {
    return toObservation(line.text, line.bounds, line.confidence);
  }
  return toObservation(
    retained
      .map((word) => word.text.trim())
      .filter(Boolean)
      .join(' '),
    mergeBounds(retained, line.bounds),
    meanConfidence(retained),
  );
}

/*** Identify a reliable OCR word that can establish the line's normal text height. */
function isReliableWord(word: ScreenOcrWord): boolean {
  return (
    word.text.trim().length > 0 &&
    word.confidence >= RELIABLE_WORD_CONFIDENCE &&
    word.bounds.height > 0
  );
}

/*** Identify a short, uncertain, oversized token evidenced as decorative UI glyphs. */
function isDecorativeGlyphWord(word: ScreenOcrWord, referenceHeight: number): boolean {
  const text = word.text.trim();
  return (
    text.length > 0 &&
    Array.from(text).length <= MAX_DECORATIVE_GLYPH_LENGTH &&
    word.confidence < RELIABLE_WORD_CONFIDENCE &&
    word.bounds.height >= referenceHeight * DECORATIVE_GLYPH_HEIGHT_RATIO
  );
}

/*** Find the median of a non-empty numeric collection. */
function median(values: readonly number[]): number {
  const sorted = [...values].sort((left, right) => left - right);
  const middle = Math.floor(sorted.length / 2);
  const upper = sorted.at(middle) ?? 0;
  const lower = sorted.at(middle - 1) ?? upper;
  return sorted.length % 2 === 0 ? (lower + upper) / 2 : upper;
}

/*** Merge word bounds into the smallest enclosing rectangle. */
function mergeBounds(words: readonly ScreenOcrWord[], fallback: ScreenRect): ScreenRect {
  if (words.length === 0) return fallback;
  const left = Math.min(...words.map((word) => word.bounds.x));
  const top = Math.min(...words.map((word) => word.bounds.y));
  const right = Math.max(...words.map((word) => word.bounds.x + word.bounds.width));
  const bottom = Math.max(...words.map((word) => word.bounds.y + word.bounds.height));
  return { height: bottom - top, width: right - left, x: left, y: top };
}

/*** Average available finite word confidence values. */
function meanConfidence(words: readonly ScreenOcrWord[]): number | undefined {
  const values = words.map((word) => word.confidence).filter(Number.isFinite);
  return values.length === 0
    ? undefined
    : values.reduce((total, value) => total + value, 0) / values.length;
}

/*** Convert one non-empty OCR text node to the screen observation contract. */
function toObservation(
  text: string,
  bounds: ScreenRect,
  confidence: number | undefined,
): readonly ScreenTextObservation[] {
  const normalized = text.trim();
  if (!normalized) return [];
  return [
    {
      bounds: {
        height: Math.max(0, bounds.height),
        width: Math.max(0, bounds.width),
        x: bounds.x,
        y: bounds.y,
      },
      ...(confidence === undefined ? {} : { confidence: normalizeConfidence(confidence) }),
      text: normalized,
    },
  ];
}

/*** Normalize Tesseract's percentage confidence to the zero-to-one evidence scale. */
function normalizeConfidence(confidence: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(confidence) ? confidence / 100 : 0));
}
