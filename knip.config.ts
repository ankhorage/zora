import { createKnipConfig } from '@ankhorage/devtools/knip';

export default createKnipConfig({
  entry: [
    'scripts/scaffold-zora-example-app.ts',
    'scripts/utils/createExpoNativeCommand.test.ts',
    'scripts/utils/verifyExpoMetroBundle.test.ts',
    'examples/basic-app/App.tsx',
    'examples/carousel/main.tsx',
    'examples/carousel/serve.ts',
    'examples/game-presentation/index.ts',
    'examples/grid-workspaces/index.ts',
    'src/features/**/public.ts',
    'src/features/**/adapters/inbound/web-artifact/**/*.{ts,tsx}',
    'src/features/uploader/composition/createUploadPicker.web.ts',
    'src/authoring.browser.ts',
    'src/**/*.native.tsx',
    'src/**/*.web.ts',
    'src/**/*.web.tsx',
    'test-fixtures/platformAcceptance.test.tsx',
    'test-fixtures/registrySnapshot.test.ts',
    'test-fixtures/graphLayoutLifecycle.ts',
    'test-fixtures/graphViewChromiumAcceptance.tsx',
    'test-fixtures/chessChromiumAcceptance.tsx',
    'test-fixtures/flowCanvasChromiumAcceptance.tsx',
    'test-fixtures/flowCanvasBenchmark.tsx',
    'test-fixtures/flow-canvas-native/App.tsx',
    'type-tests/**/*.ts',
  ],
  ignoreFiles: [
    'examples/expo-showcase/**',
    'examples/*/*/**',
    'paradox.config.ts',
  ]
});
