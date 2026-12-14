import { createContext } from 'react';

import type { InteractionPolicy } from '@ankhorage/surface';

export const TabsInteractionPolicyContext = createContext<InteractionPolicy>('enabled');
