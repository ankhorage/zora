import type {
  ImageRecognitionApi,
  ScreenOcr,
  ScreenOcrOptions,
} from '../types/screenRecognition.ts';

import { toScreenTextObservations } from './toScreenTextObservations.ts';

/***
 * Create local OCR evidence providers from Image's published Tesseract recognition. Whole-screen
 * recognition uses automatic page segmentation on the normalized encoded screen bytes; regional
 * crops use single-line segmentation. Both read in-memory bytes, so no temporary file is written.
 */
export function createScreenOcr(
  api: Pick<ImageRecognitionApi, 'recognizeTextAsync'>,
  screen: Uint8Array,
  options: ScreenOcrOptions,
): ScreenOcr {
  const engine = {
    ...(options.lang === undefined ? {} : { lang: options.lang }),
    langPath: options.langPath,
  };
  return {
    recognizeAsync: async (image) =>
      toScreenTextObservations(
        await api.recognizeTextAsync({ input: image, mode: 'single-line', ...engine }),
      ),
    recognizeScreenAsync: async () =>
      toScreenTextObservations(
        await api.recognizeTextAsync({ input: screen, mode: 'auto', ...engine }),
      ),
  };
}
