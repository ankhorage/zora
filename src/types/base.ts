import type { InteractionPolicy } from '@ankhorage/surface';

import type { ZoraThemeId, ZoraThemeMode } from './theme';

export interface ZoraBaseProps {
  /**
   * Controls whether user interaction is enabled or suppressed.
   * When omitted, the component behaves as enabled.
   */
  interactionPolicy?: InteractionPolicy;

  /** Inherits the nearest surface polarity unless explicitly inverted or reset to normal. */
  inverted?: boolean;

  /**
   * Overrides the light/dark mode for this component and its subtree.
   * If omitted, the nearest parent mode is inherited.
   */
  mode?: ZoraThemeMode;

  testID?: string;

  /**
   * Overrides the active ZORA theme for this component and its subtree.
   * If omitted, the nearest parent theme is inherited.
   *
   * Plan 2: theme registries are not available yet. Only the inherited theme id
   * is valid; unknown ids throw in dev/test and warn+fallback in production.
   */
  themeId?: ZoraThemeId;
}
