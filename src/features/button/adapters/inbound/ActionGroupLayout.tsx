import React from 'react';

import type {
  ButtonGroupAlign,
  ButtonGroupOrientation,
  ButtonGroupProps,
} from '../../../../types/button-group';
import { View } from '../../../layout/public';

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
