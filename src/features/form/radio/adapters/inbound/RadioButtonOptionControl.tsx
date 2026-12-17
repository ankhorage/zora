import React from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';

import { useTheme } from '@ankhorage/surface/use-theme';

import type { RadioGroupProps } from '../../../../../types/radio';
import type { ReactNativeComponentInstance } from '../../../../../types/react-native';
import { Icon } from '../../../../icon/public';
import { Text } from '../../../../typography/public';
import { handleRadioOptionKeyDown } from '../../utils/handleRadioOptionKeyDown';
import { resolveRadioOptionColors } from '../../utils/resolveRadioOptionColors';

/*** Render a selectable icon radio option with one accessible radio target and a trailing check. */
export function RadioButtonOptionControl<TValue extends string>(
  props: RadioButtonOptionControlProps<TValue>,
) {
  const { theme } = useTheme();
  const {
    option,
    checked,
    disabled,
    readOnly,
    interactionPolicy,
    onNavigate,
    onOptionRef,
    onSelect,
  } = props;
  const colors = resolveRadioOptionColors(theme, props);
  const [focused, setFocused] = React.useState(false);
  const keyboardProps =
    Platform.OS === 'web' && !readOnly && !disabled && interactionPolicy !== 'passive'
      ? {
          onKeyDown: (event: RadioButtonOptionKeyboardEvent) =>
            handleRadioOptionKeyDown(
              event.nativeEvent?.key ?? event.key ?? '',
              () => event.preventDefault(),
              onSelect,
              onNavigate,
            ),
        }
      : {};
  const controlStyle = {
    flex: 1,
    width: '100%' as const,
    minHeight: props.size === 'l' ? 84 : 44,
    borderWidth: checked || focused ? 2 : 1,
    borderColor: focused ? theme.semantics.border.focus : checked ? colors.accent : colors.border,
    borderRadius: theme.radii.l,
    backgroundColor: colors.surface,
  };
  return (
    <Pressable
      {...keyboardProps}
      accessibilityRole="radio"
      accessibilityState={{ checked, disabled }}
      aria-checked={checked}
      aria-disabled={disabled}
      aria-readonly={readOnly}
      disabled={disabled}
      ref={onOptionRef}
      style={controlStyle}
      testID={option.testID}
      onBlur={() => setFocused(false)}
      onFocus={() => setFocused(true)}
      onPress={readOnly || interactionPolicy === 'passive' ? undefined : onSelect}
    >
      {(state) => <RadioButtonOptionControlBody {...props} pressed={state.pressed} />}
    </Pressable>
  );
}

/*** Arrange the icon, label and passive indicator within the native radio press target. */
function RadioButtonOptionControlBody<TValue extends string>(
  props: RadioButtonOptionControlProps<TValue> & { pressed: boolean },
) {
  const { theme } = useTheme();
  const colors = resolveRadioOptionColors(theme, props);
  const contentStyle = {
    padding: props.size === 's' ? theme.spacing.s : props.size === 'm' ? 12 : theme.spacing.m,
    gap:
      props.layout === 'vertical' || !props.option.iconSource ? theme.spacing.s : theme.spacing.m,
    ...(!props.option.iconSource ? { flexDirection: 'row-reverse' as const } : {}),
    opacity: props.disabled ? 0.5 : props.pressed ? 0.7 : 1,
  };
  return (
    <View
      style={[
        styles.content,
        props.layout === 'vertical' ? styles.vertical : styles.horizontal,
        contentStyle,
      ]}
    >
      <RadioButtonOptionControlContent {...props} />
      {props.option.iconSource || props.checked ? (
        <View style={props.layout === 'vertical' ? styles.corner : undefined}>
          <RadioButtonOptionControlIndicator
            accent={colors.accent}
            checked={props.checked}
            onAccent={colors.onAccent}
          />
        </View>
      ) : null}
    </View>
  );
}

interface RadioButtonOptionControlProps<TValue extends string> extends Pick<
  RadioGroupProps<TValue>,
  'color' | 'interactionPolicy' | 'size'
> {
  checked: boolean;
  disabled: boolean;
  invalid: boolean;
  layout: 'horizontal' | 'vertical';
  option: RadioGroupProps<TValue>['options'][number];
  readOnly: boolean;
  onNavigate: (direction: -1 | 1) => void;
  onOptionRef: (element: null | ReactNativeComponentInstance<typeof Pressable>) => void;
  onSelect: () => void;
}

interface RadioButtonOptionKeyboardEvent {
  readonly key?: string;
  readonly nativeEvent?: { readonly key?: string };
  preventDefault(): void;
}

/*** Keep decoration passive while allowing labels to wrap at narrow widths and large text sizes. */
function RadioButtonOptionControlContent<TValue extends string>({
  option,
  layout,
  size,
  color,
  invalid,
  disabled,
}: RadioButtonOptionControlProps<TValue>) {
  const { theme } = useTheme();
  const colors = resolveRadioOptionColors(theme, { color, invalid, disabled });
  return (
    <>
      {option.iconSource ? (
        <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <Icon color={colors.accent} size={size === 'l' ? 36 : 28} source={option.iconSource} />
        </View>
      ) : null}
      <View style={layout === 'horizontal' ? styles.label : styles.centerLabel}>
        <Text
          align={layout === 'vertical' || !option.iconSource ? 'center' : 'left'}
          variant={size === 'l' ? 'body' : 'bodySmall'}
          weight="semiBold"
        >
          {option.label}
        </Text>
        {option.description ? (
          <Text
            align={layout === 'vertical' || !option.iconSource ? 'center' : 'left'}
            emphasis="muted"
            variant="bodySmall"
          >
            {option.description}
          </Text>
        ) : null}
      </View>
    </>
  );
}

/*** Draw a passive check using themed geometry without requiring an application media asset. */
function RadioButtonOptionControlIndicator({
  checked,
  accent,
  onAccent,
}: {
  accent: string;
  checked: boolean;
  onAccent: string;
}) {
  const indicatorStyle = { backgroundColor: checked ? accent : 'transparent' };
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.indicator, indicatorStyle]}
    >
      {checked ? <View style={[styles.check, { borderColor: onAccent }]} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, gap: 16, minWidth: 0 },
  horizontal: { alignItems: 'center', flexDirection: 'row' },
  vertical: {
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'center',
    paddingTop: 24,
  },
  label: { flex: 1, gap: 4, minWidth: 0 },
  centerLabel: { alignSelf: 'stretch', gap: 4 },
  corner: { position: 'absolute', right: 8, top: 8 },
  indicator: {
    alignItems: 'center',
    borderRadius: 12,
    height: 24,
    justifyContent: 'center',
    width: 24,
  },
  check: {
    width: 7,
    height: 12,
    borderRightWidth: 2.5,
    borderBottomWidth: 2.5,
    transform: [{ rotate: '45deg' }, { translateY: -2 }],
  },
});
