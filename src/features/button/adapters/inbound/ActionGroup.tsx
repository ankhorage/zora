import React from 'react';

import type { ActionGroupAction, ActionGroupProps } from '../../../../types/action-group';
import type {
  ButtonGroupAlign,
  ButtonGroupOrientation,
  ButtonGroupProps,
} from '../../../../types/button-group';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { Button } from './Button';
import { IconButton } from './IconButton';

/***
 * Groups homogeneous text, icon or icon-plus-text actions with consistent spacing and alignment.
 */
export const ActionGroup = withZoraThemeScope(ActionGroupInner);

/*** Resolves the flex direction for a group orientation. */
function resolveDirection(orientation: ButtonGroupOrientation) {
  if (orientation === 'vertical') {
    return 'column';
  }

  if (orientation === 'responsive') {
    return { base: 'column', md: 'row' } as const;
  }

  return 'row';
}

/*** Resolves row justification for a group alignment. */
function resolveHorizontalJustify(align: ButtonGroupAlign) {
  switch (align) {
    case 'start':
      return 'flex-start';
    case 'center':
      return 'center';
    case 'between':
      return 'space-between';
    case 'stretch':
    case 'end':
    default:
      return 'flex-end';
  }
}

/*** Resolves column alignment for a group alignment. */
function resolveVerticalAlign(align: ButtonGroupAlign) {
  switch (align) {
    case 'start':
      return 'flex-start';
    case 'center':
    case 'between':
      return 'center';
    case 'stretch':
      return 'stretch';
    case 'end':
    default:
      return 'flex-end';
  }
}

/*** Resolves cross-axis alignment for the group orientation. */
function resolveStackAlign(align: ButtonGroupAlign, orientation: ButtonGroupOrientation) {
  if (orientation === 'horizontal') {
    return align === 'stretch' ? 'stretch' : 'center';
  }

  if (orientation === 'responsive') {
    return {
      base: resolveVerticalAlign(align),
      md: align === 'stretch' ? 'stretch' : 'center',
    } as const;
  }

  return resolveVerticalAlign(align);
}

/*** Resolves main-axis justification for the group orientation. */
function resolveStackJustify(align: ButtonGroupAlign, orientation: ButtonGroupOrientation) {
  if (orientation === 'horizontal') {
    return resolveHorizontalJustify(align);
  }

  if (orientation === 'responsive') {
    return {
      base: align === 'between' ? 'space-between' : 'flex-start',
      md: resolveHorizontalJustify(align),
    } as const;
  }

  return align === 'between' ? 'space-between' : 'flex-start';
}

/*** Lays out already-built action elements; shared by `ActionGroup` and `ButtonGroup`. */
export function ActionGroupLayout({
  children,
  align = 'end',
  orientation = 'horizontal',
  gap = 's',
  reverse = false,
  testID,
}: Pick<ButtonGroupProps, 'align' | 'children' | 'gap' | 'orientation' | 'reverse' | 'testID'>) {
  const items = React.Children.toArray(children);
  const orderedItems = reverse ? items.reverse() : items;

  return (
    <View
      align={resolveStackAlign(align, orientation)}
      direction={resolveDirection(orientation)}
      gap={gap}
      justify={resolveStackJustify(align, orientation)}
      testID={testID}
    >
      {orderedItems}
    </View>
  );
}

/*** Renders one declarative action using the group's shared presentation. */
function renderAction(
  action: ActionGroupAction,
  {
    presentation,
    variant,
    color,
    size,
  }: Pick<ActionGroupProps, 'color' | 'presentation' | 'size' | 'variant'>,
) {
  const common = {
    color,
    disabled: action.disabled,
    loading: action.loading,
    onPress: action.onPress,
    size,
    testID: action.testID,
    variant,
  };

  if (presentation === 'icon') {
    return <IconButton key={action.id} {...common} icon={action.icon} label={action.label} />;
  }

  return (
    <Button
      key={action.id}
      {...common}
      leadingIcon={presentation === 'icon-text' ? action.icon : undefined}
    >
      {action.label}
    </Button>
  );
}

/*** Builds declarative actions, then lays them out together with any children. */
function ActionGroupInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy: _interactionPolicy,
  actions = [],
  presentation = 'text',
  variant,
  color,
  size,
  children,
  ...layout
}: ActionGroupProps) {
  const style = { presentation, variant, color, size };

  return (
    <ActionGroupLayout {...layout}>
      {actions.map((action) => renderAction(action, style))}
      {children}
    </ActionGroupLayout>
  );
}
