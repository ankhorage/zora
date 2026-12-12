import type { Capability } from '@ankhorage/contracts/capability';

import { createEventCapabilities } from '../features/registry/createEventCapabilities.js';
import { createThemeCapabilities } from '../features/theme/capabilities/createThemeCapabilities.js';

/*** Derives the complete public ZORA capability catalog from its feature-owned projections. */
export function createZoraCapabilities(): readonly Capability[] {
  return [...createEventCapabilities(), ...createThemeCapabilities()];
}
