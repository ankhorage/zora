import type React from 'react';

import type { ActionGroupBaseProps, ActionGroupContentProps } from './action-group';
import type { ZoraBaseProps } from './base';

export type ToolbarOrientation = 'horizontal' | 'vertical';

export type ToolbarActionGroup = Omit<
  ActionGroupBaseProps,
  'themeId' | 'mode' | 'interactionPolicy' | 'orientation'
> &
  ActionGroupContentProps & {
    /** Stable identity of the group within the toolbar. */
    id: string;
  };

export interface ToolbarProps extends ZoraBaseProps {
  children?: React.ReactNode;
  floating?: boolean;
  compact?: boolean;
  orientation?: ToolbarOrientation;
  /** Declarative action groups rendered before any `children`. */
  groups?: readonly ToolbarActionGroup[];
  /** Renders a `Divider` between consecutive groups. */
  dividers?: boolean;
}
