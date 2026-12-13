import { describe, expect, test } from 'bun:test';

import type { MediaAssetReference } from '@ankhorage/contracts';

import type { AudioManifestProps, AudioProps } from '../../types/audio';

import { audioMeta } from './audioMeta';

describe('Audio public contract', () => {
  test('keeps the authored source portable and the runtime source resolved', () => {
    const manifestProps: AudioManifestProps = { source: { mediaId: 'intro-audio' } };
    const runtimeProps: AudioProps = { source: { uri: 'https://example.test/intro.mp3' } };
    const reference: MediaAssetReference = manifestProps.source;

    expect(reference.mediaId).toBe('intro-audio');
    expect(runtimeProps.source).toEqual({ uri: 'https://example.test/intro.mp3' });
  });

  test('publishes the SDK 57 audio boundary and authoring metadata', async () => {
    const [packageJson, rootSource, readerFreeSource, publicSource, nativeControllerSource] =
      await Promise.all([
        Bun.file('package.json').json() as Promise<{
          dependencies: Readonly<Record<string, string>>;
        }>,
        Bun.file('src/index.ts').text(),
        Bun.file('src/readerFree.ts').text(),
        Bun.file('src/features/audio/public.ts').text(),
        Bun.file('src/features/audio/composition/useAudioController.ts').text(),
      ]);

    expect(packageJson.dependencies['expo-audio']).toMatch(/^~57\.0\./u);
    expect(packageJson.dependencies['expo-asset']).toMatch(/^~57\./u);
    expect(`${rootSource}\n${readerFreeSource}`).toContain("from './features/audio/public'");
    expect(publicSource).toContain('export { Audio }');
    expect(nativeControllerSource).toContain("from 'expo-audio'");
    expect(audioMeta.props.source).toMatchObject({ type: 'media', mediaKinds: ['audio'] });
    expect(audioMeta.allowedChildren).toEqual([]);
  });
});
