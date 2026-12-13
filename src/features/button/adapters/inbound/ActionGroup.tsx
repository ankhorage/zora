import React from 'react';

import type { ActionGroupProps } from '../../../../types/action-group';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';

import { ActionGroupLayout } from './ActionGroupLayout';
import { Button } from './Button';
import { IconButton } from './IconButton';

/***
 * Groups homogeneous text, icon or icon-plus-text actions with consistent spacing and alignment.
 */
export const ActionGroup = withZoraThemeScope(ActionGroupInner);

/*** Builds declarative actions, then lays them out together with any children. */
function ActionGroupInner(props: ActionGroupProps) {
  const {
    themeId: _themeId,
    mode: _mode,
    interactionPolicy,
    actions: _actions,
    presentation: _presentation,
    variant,
    color,
    size,
    children,
    ...layout
  } = props;
  const shared = { color, interactionPolicy, size, variant };

  const actions = (() => {
    switch (props.presentation) {
      case 'icon':
        return props.actions?.map((action) => (
          <IconButton
            key={action.id}
            {...shared}
            disabled={action.disabled}
            icon={action.icon}
            label={action.label}
            loading={action.loading}
            testID={action.testID}
            onPress={action.onPress}
          />
        ));
      case 'icon-text':
        return props.actions?.map((action) => (
          <Button
            key={action.id}
            {...shared}
            disabled={action.disabled}
            leadingIcon={action.icon}
            loading={action.loading}
            testID={action.testID}
            onPress={action.onPress}
          >
            {action.label}
          </Button>
        ));
      default:
        return props.actions?.map((action) => (
          <Button
            key={action.id}
            {...shared}
            disabled={action.disabled}
            loading={action.loading}
            testID={action.testID}
            onPress={action.onPress}
          >
            {action.label}
          </Button>
        ));
    }
  })();

  return (
    <ActionGroupLayout {...layout}>
      {actions}
      {children}
    </ActionGroupLayout>
  );
}
