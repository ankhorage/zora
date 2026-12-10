import React from 'react';

import type { ToolbarProps } from '../../../../types/toolbar';
import { ActionGroup } from '../../../button/public';
import { Card } from '../../../card/public';
import { Divider, View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';

/*** Renders a visible group of contextual actions and controls, horizontal or vertical. */
export const Toolbar = withZoraThemeScope(ToolbarInner);

/*** Applies toolbar presentation without owning page placement. */
function ToolbarInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy,
  children,
  floating = false,
  compact = true,
  orientation = 'horizontal',
  groups = [],
  dividers = false,
  testID,
}: ToolbarProps) {
  const horizontal = orientation === 'horizontal';

  return (
    <Card
      compact={compact}
      interactionPolicy={interactionPolicy}
      tone={floating ? 'default' : 'subtle'}
      testID={testID}
    >
      <View
        align={horizontal ? 'center' : 'flex-start'}
        direction={horizontal ? 'row' : 'column'}
        gap="s"
      >
        {groups.map(({ id, ...group }, index) => (
          <React.Fragment key={id}>
            {dividers && index > 0 ? (
              <Divider orientation={horizontal ? 'vertical' : 'horizontal'} />
            ) : null}
            <ActionGroup
              {...group}
              align={group.align ?? 'start'}
              interactionPolicy={interactionPolicy}
              orientation={orientation}
            />
          </React.Fragment>
        ))}
        {children}
      </View>
    </Card>
  );
}
