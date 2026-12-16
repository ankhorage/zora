import { DEFAULT_MIN_CONFIDENCE } from '../constants/screenRecognition.ts';
import type {
  ImageRecognitionApi,
  ScreenAnalysisOptions,
  ScreenAnalysisResult,
  ScreenDiagnostic,
  ScreenOcr,
  ScreenVisualGraph,
} from '../types/screenRecognition.ts';

import { createScreenOcr } from './createScreenOcr.ts';
import { matchScreenComponentTree } from './matchScreenComponentTree.ts';

interface OcrEvidence {
  readonly diagnostics: readonly ScreenDiagnostic[];
  readonly graph: ScreenVisualGraph;
}

/*** Analyze one UI screenshot with Image recognition primitives and map it to a ZORA ScreenSpec. */
export async function analyzeScreenImageAsync(
  api: ImageRecognitionApi,
  imagePath: string,
  options: ScreenAnalysisOptions,
): Promise<ScreenAnalysisResult> {
  if (options.components.length === 0) {
    throw new Error('Screen image analysis requires at least one component metadata entry.');
  }
  const pixels = await api.normalizeImageRgbaAsync(imagePath);
  const regions = await api.detectContourRegionsAsync(pixels);
  const geometry = api.createVisualGraph(regions, pixels.width, pixels.height);
  const { diagnostics, graph } = options.ocr
    ? await collectOcrEvidenceAsync(
        api,
        pixels.encoded,
        geometry,
        createScreenOcr(api, pixels.encoded, options.ocr),
      )
    : { diagnostics: [], graph: geometry };

  const matched = matchScreenComponentTree({
    components: options.components,
    minConfidence: options.minConfidence ?? DEFAULT_MIN_CONFIDENCE,
    root: graph.root,
    screenId: options.screen.id,
    ...(options.unresolvedComponentName
      ? { unresolvedComponentName: options.unresolvedComponentName }
      : {}),
  });
  return {
    candidates: matched.candidates,
    confidence: matched.confidence,
    diagnostics: [...diagnostics, ...matched.diagnostics],
    graph,
    screen: {
      id: options.screen.id,
      name: options.screen.name,
      root: matched.root,
      ...(options.screen.title ? { title: options.screen.title } : {}),
      ...(options.screen.description ? { description: options.screen.description } : {}),
    },
  };
}

/***
 * Attach whole-screen and regional OCR evidence, reporting failures instead of blocking geometry.
 * Regional crops are cut from the normalized encoded bytes so they share the geometry's coordinates.
 */
async function collectOcrEvidenceAsync(
  api: ImageRecognitionApi,
  encoded: Uint8Array,
  geometry: ScreenVisualGraph,
  ocr: ScreenOcr,
): Promise<OcrEvidence> {
  try {
    const observations = await ocr.recognizeScreenAsync();
    const withText = api.attachOcrObservations(geometry, observations);
    const recovered = await api.recoverRegionOcrObservationsAsync({
      graph: withText,
      image: encoded,
      ocr,
    });
    return {
      diagnostics: recovered.diagnostics.map((diagnostic) => ({
        kind: 'ocr',
        message: diagnostic.message,
        nodeId: diagnostic.nodeId,
      })),
      graph: api.attachOcrObservations(withText, recovered.observations),
    };
  } catch (error) {
    return {
      diagnostics: [
        {
          kind: 'ocr',
          message: `OCR evidence was unavailable: ${error instanceof Error ? error.message : String(error)}`,
        },
      ],
      graph: geometry,
    };
  }
}
