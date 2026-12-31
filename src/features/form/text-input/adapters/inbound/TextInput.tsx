import React from 'react';
import { View } from 'react-native';

import type { ButtonIconSpec, InteractionPolicy } from '@ankhorage/surface';
import { Icon as SurfaceIcon } from '@ankhorage/surface/icon';
import { TextInput as SurfaceTextInput } from '@ankhorage/surface/text-input';

import type { ZoraControlSize } from '../../../../../types/control';
import type { TextInputProps, TextInputTrailingAction } from '../../../../../types/text-input';
import { IconButton } from '../../../../button/public';
import { resolveIconSize } from '../../../../icon/utils/resolveIconSize';
import { withZoraThemeScope } from '../../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../../theme/composition/useZoraTheme';

/*** Composes input accessories and the optional clear action over the Surface TextInput. */
function TextInputInner({
  themeId: _themeId,
  mode: _mode,
  size = 'm',
  leadingIcon,
  leadingAction,
  trailingIcon,
  trailingAction,
  clearable = false,
  clearLabel = 'Clear input',
  onClear,
  onChangeText,
  value,
  defaultValue,
  disabled,
  readOnly,
  interactionPolicy,
  ...props
}: TextInputProps) {
  const [draft, setDraft] = React.useState(defaultValue ?? '');
  const currentValue = value ?? draft;
  const locked = disabled === true || readOnly === true;
  const accessory = { disabled: locked, interactionPolicy, size };
  const trailing = renderAccessory({ ...accessory, action: trailingAction, icon: trailingIcon });

  /*** Tracks the value of an uncontrolled clearable input while forwarding the change. */
  const changeText = (nextValue: string) => {
    setDraft(nextValue);
    onChangeText?.(nextValue);
  };

  /*** Empties the input through its ordinary change event, then reports the clear. */
  const clear = () => {
    if (locked || interactionPolicy === 'passive') return;
    changeText('');
    onClear?.();
  };

  const clearAction =
    clearable && currentValue.length > 0
      ? renderAccessory({
          ...accessory,
          action: { icon: { name: 'close-circle' }, label: clearLabel, onPress: clear },
        })
      : undefined;

  return (
    <SurfaceTextInput
      {...props}
      defaultValue={clearable ? undefined : defaultValue}
      disabled={disabled}
      interactionPolicy={interactionPolicy}
      leadingAccessory={renderAccessory({
        ...accessory,
        action: leadingAction,
        icon: leadingIcon,
      })}
      readOnly={readOnly}
      size={size}
      trailingAccessory={
        trailing && clearAction ? (
          <View style={{ alignItems: 'center', flexDirection: 'row' }}>
            {trailing}
            {clearAction}
          </View>
        ) : (
          (clearAction ?? trailing)
        )
      }
      trailingAccessoryWidth={
        clearable
          ? resolveButtonWidth(size) + resolveAccessoryWidth(size, trailingAction, trailingIcon)
          : undefined
      }
      value={clearable ? currentValue : value}
      onChangeText={clearable ? changeText : onChangeText}
    />
  );
}

/*** Renders one accessory slot as either an interactive action or a decorative icon. */
function renderAccessory({
  action,
  icon,
  disabled,
  interactionPolicy,
  size,
}: {
  disabled: boolean;
  interactionPolicy: InteractionPolicy | undefined;
  size: ZoraControlSize;
  action?: TextInputTrailingAction;
  icon?: ButtonIconSpec;
}): React.ReactNode {
  if (action) {
    return (
      <IconButton
        color="neutral"
        disabled={disabled}
        icon={action.icon}
        interactionPolicy={interactionPolicy}
        label={action.label}
        size={resolveAccessorySize(size)}
        variant="ghost"
        onPress={action.onPress}
      />
    );
  }
  return icon ? <ThemedIcon icon={icon} size={size} /> : undefined;
}

/*** Renders a decorative accessory icon in the muted content color. */
function ThemedIcon({ icon, size }: { icon: ButtonIconSpec; size: ZoraControlSize }) {
  const { theme } = useZoraTheme();
  return (
    <SurfaceIcon {...icon} color={theme.semantics.content.muted} size={resolveIconSize(size)} />
  );
}

/*** Steps an in-input icon button down so it paints inside the control without resizing it. */
function resolveAccessorySize(size: ZoraControlSize): ZoraControlSize {
  return size === 'l' ? 'm' : 's';
}

/*** Resolves the width reserved for an in-input icon button and its separation. */
function resolveButtonWidth(size: ZoraControlSize): number {
  return size === 's' ? 32 : 40;
}

/*** Resolves the width the consumer accessory occupies beside the clear action. */
function resolveAccessoryWidth(
  size: ZoraControlSize,
  action: TextInputTrailingAction | undefined,
  icon: ButtonIconSpec | undefined,
): number {
  if (action) return resolveButtonWidth(size);
  return icon ? resolveIconSize(size) : 0;
}

/***
 * Theme-aware text input with semantic sizing, leading/trailing icons or actions, and an optional
 * clear action.
 *
 * Use `TextInput` for single-line, multiline, and password form controls with ZORA styling. A
 * `clearable` input keeps its outer width whether or not the clear action is visible.
 *
 */
export const TextInput = withZoraThemeScope(TextInputInner);
