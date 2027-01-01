import React from 'react';
import type { Pressable } from 'react-native';

import { RadioButton } from '@ankhorage/surface/radio-button';

import type { RadioGroupProps } from '../../../../../types/radio';
import type { ReactNativeComponentInstance } from '../../../../../types/react-native';
import { Grid, View } from '../../../../layout/public';
import {
  SelectionProvider,
  useSelection,
} from '../../../../selection/adapters/inbound/SelectionProvider';
import { resolveSelectionValues } from '../../../../selection/utils/resolveSelectionValues';
import { selectOrReselect } from '../../../../selection/utils/selectOrReselect';
import { withZoraThemeScope } from '../../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraThemeRecipe } from '../../../../theme/composition/useZoraThemeRecipe';
import { Text } from '../../../../typography/public';
import { radioGroupThemeRecipeMeta } from '../../themeRecipeMeta';
import { resolveRadioGroupThemeRecipe } from '../../utils/resolveRadioGroupThemeRecipe';

import { RadioButtonOptionControl } from './RadioButtonOptionControl';

/*** Present one controlled single-choice group as inline radios or icon radio options. */
export const RadioGroup = withZoraThemeScope(RadioGroupInner);

/*** Own the single choice through the shared selection boundary. */
function RadioGroupInner<TValue extends string>({
  themeId: _themeId,
  mode: _mode,
  ...props
}: RadioGroupProps<TValue>) {
  const candidates = props.options.map((option) => option.value);
  return (
    <SelectionProvider
      defaultSelectedIds={props.defaultValue === undefined ? [] : [props.defaultValue]}
      disabled={props.disabled}
      interactionPolicy={props.interactionPolicy}
      mode="single"
      selectedIds={props.value === undefined ? undefined : [props.value]}
      onSelectionChange={(ids) =>
        resolveSelectionValues(ids, candidates).forEach((next) => props.onValueChange?.(next))
      }
    >
      <RadioGroupPresentation {...props} />
    </SelectionProvider>
  );
}

/*** Resolve shared presentation once and keep card keyboard navigation with its options. */
function RadioGroupPresentation<TValue extends string>(props: RadioGroupProps<TValue>) {
  const selection = useSelection();
  const cardOptionRefs = React.useRef<Map<TValue, ReactNativeComponentInstance<typeof Pressable>>>(
    new Map(),
  );
  const onNavigateCardOption = (currentValue: TValue, direction: -1 | 1) => {
    const currentIndex = props.options.findIndex((option) => option.value === currentValue);
    if (currentIndex < 0) return;
    const nextOption = Array.from({ length: props.options.length - 1 }, (_, offset) =>
      props.options.at(
        (currentIndex + direction * (offset + 1) + props.options.length) % props.options.length,
      ),
    ).find((option) => option !== undefined && !props.disabled && !option.disabled);
    if (nextOption === undefined) return;
    selectOrReselect(selection, nextOption.value, () => props.onValueChange?.(nextOption.value));
    cardOptionRefs.current.get(nextOption.value)?.focus();
  };
  const onCardOptionRef = (
    value: TValue,
    element: null | ReactNativeComponentInstance<typeof Pressable>,
  ) => {
    if (element === null) cardOptionRefs.current.delete(value);
    else cardOptionRefs.current.set(value, element);
  };
  const themeFields = useZoraThemeRecipe(radioGroupThemeRecipeMeta);
  const recipe = resolveRadioGroupThemeRecipe({ ...props, themeFields });
  if (props.presentation !== 'card') return <RadioGroupInline {...props} {...recipe} />;
  const columns =
    props.columns ?? (props.orientation === 'horizontal' ? Math.max(1, props.options.length) : 1);
  return (
    <View accessibilityRole="radiogroup" testID={props.testID}>
      <Grid cols={columns} gap={recipe.gap}>
        {props.options.map((option) => (
          <RadioGroupItem
            {...props}
            {...recipe}
            key={option.value}
            option={option}
            onNavigate={onNavigateCardOption}
            onOptionRef={onCardOptionRef}
          />
        ))}
      </Grid>
    </View>
  );
}

/*** Preserve ordinary radio wrapping independently of the icon-option grid. */
function RadioGroupInline<TValue extends string>(props: RadioGroupProps<TValue>) {
  return (
    <View accessibilityRole="radiogroup" testID={props.testID}>
      <View
        direction={props.orientation === 'horizontal' ? 'row' : 'column'}
        gap={props.gap}
        wrap="wrap"
      >
        {props.options.map((option) => (
          <RadioGroupItem key={option.value} {...props} option={option} />
        ))}
      </View>
    </View>
  );
}

/*** Delegate icon options to their composed radio boundary and ordinary options to Surface RadioButton. */
function RadioGroupItem<TValue extends string>(
  props: RadioGroupProps<TValue> & {
    option: RadioGroupProps<TValue>['options'][number];
    onNavigate?: (currentValue: TValue, direction: -1 | 1) => void;
    onOptionRef?: (
      value: TValue,
      element: null | ReactNativeComponentInstance<typeof Pressable>,
    ) => void;
  },
) {
  const { option, interactionPolicy, color, size, onNavigate, onOptionRef } = props;
  const selection = useSelection();
  const checked = selection.isSelected(option.value);
  const inactive = props.disabled === true || option.disabled === true;
  const readOnly = props.readOnly === true;
  const invalid = props.invalid === true;
  const onSelect = () => {
    if (!inactive && !readOnly) selection.select(option.value);
  };
  if (props.presentation === 'card') {
    return (
      <RadioButtonOptionControl
        {...props}
        checked={checked}
        disabled={inactive}
        invalid={invalid}
        layout={props.contentOrientation ?? 'horizontal'}
        readOnly={readOnly}
        onNavigate={(direction) => onNavigate?.(option.value, direction)}
        onOptionRef={(element) => onOptionRef?.(option.value, element)}
        onSelect={onSelect}
      />
    );
  }
  return (
    <RadioButton
      checked={checked}
      color={color}
      disabled={inactive}
      interactionPolicy={interactionPolicy}
      invalid={invalid}
      readOnly={readOnly}
      size={size}
      testID={option.testID}
      onCheckedChange={onSelect}
    >
      <View gap="xs">
        <Text>{option.label}</Text>
        {option.description ? (
          <Text emphasis="muted" variant="caption">
            {option.description}
          </Text>
        ) : null}
      </View>
    </RadioButton>
  );
}
