import React, { useMemo } from 'react';

import { ThemeScope } from '@ankhorage/surface/theme-scope';

import type { ZoraThemeId, ZoraThemeMode } from '../../../../types/theme';
import {
  useZoraThemeRuntime,
  ZoraThemeRuntimeContext,
} from '../../composition/ZoraThemeRuntimeContext';
import { resolveZoraScopedThemeId } from '../../utils/resolveZoraScopedThemeId';

export interface ZoraThemeScopeProps {
  children: React.ReactNode;
  inverted?: boolean;
  mode?: ZoraThemeMode;
  themeId?: ZoraThemeId;
}

/*** Applies nested ZORA theme overrides through the public Surface theme scope. */
export function ZoraThemeScope({ children, themeId, mode, inverted }: ZoraThemeScopeProps) {
  if (mode === undefined && themeId === undefined && inverted === undefined) return children;
  return (
    <ZoraThemeScopeInner inverted={inverted} mode={mode} themeId={themeId}>
      {children}
    </ZoraThemeScopeInner>
  );
}

/*** Resolves and provides the scoped Surface and ZORA theme runtime values. */
function ZoraThemeScopeInner({ children, themeId, mode, inverted }: ZoraThemeScopeProps) {
  const parentRuntime = useZoraThemeRuntime();
  const scopedThemeId = resolveZoraScopedThemeId({
    desiredThemeId: themeId,
    inheritedThemeId: parentRuntime.themeId,
  });
  const scopedRuntimeValue = useMemo(() => ({ themeId: scopedThemeId }), [scopedThemeId]);
  const scopedChildren =
    mode === undefined && inverted === undefined ? (
      children
    ) : (
      <ThemeScope inverted={inverted} mode={mode}>
        {children}
      </ThemeScope>
    );

  return (
    <ZoraThemeRuntimeContext value={scopedRuntimeValue}>{scopedChildren}</ZoraThemeRuntimeContext>
  );
}
