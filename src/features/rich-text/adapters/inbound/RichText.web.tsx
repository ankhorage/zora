import React from 'react';

import type { RichTextProps } from '../../../../types/rich-text';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';

const RichTextClient = React.lazy(async () => ({
  default: (await import('./RichTextClient')).RichTextClient,
}));

/*** Renders RichText only after browser hydration because its upstream web implementation is client-only. */
export const RichText = withZoraThemeScope(RichTextBoundary);

/*** Defers the upstream DOM-dependent editor until this component has mounted in a browser. */
function RichTextBoundary(props: RichTextProps) {
  const hydrated = React.useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );

  if (!hydrated) return null;

  return (
    <React.Suspense fallback={null}>
      <RichTextClient {...props} />
    </React.Suspense>
  );
}
