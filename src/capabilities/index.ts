import type { Capability } from '@ankhorage/contracts/capability';

import { createEventCapabilities } from '../features/registry/createEventCapabilities.js';
import { createThemeCapabilities } from '../features/theme/capabilities/createThemeCapabilities.js';

export const CAPABILITIES = [
  ...createEventCapabilities(),
  ...createThemeCapabilities(),
] satisfies readonly Capability[];
