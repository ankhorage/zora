import type { Capability } from '@ankhorage/contracts/capability';

import { createZoraCapabilities } from './createZoraCapabilities.js';

export const CAPABILITIES = [...createZoraCapabilities()] satisfies readonly Capability[];
