import React from 'react';
import { View } from 'react-native';

import type { ButtonIconSpec, InteractionPolicy } from '@ankhorage/surface';
import { resolveIconSize } from '@ankhorage/surface/geometry';
import { Icon as SurfaceIcon } from '@ankhorage/surface/icon';
import { TextInput as SurfaceTextInput } from '@ankhorage/surface/text-input';

import type { ZoraControlSize } from '../../../../../types/control';
import type { TextInputProps, TextInputTrailingAction } from '../../../../../types/text-input';
import { useInFieldButtonSlot } from '../../../../button/composition/useInFieldButtonSlot';
import { IconButton } from '../../../../button/public';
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
  const { theme } = useZoraTheme();
  const buttonSlot = useInFieldButtonSlot(size);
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
          ? buttonSlot.width +
            (trailingAction ? buttonSlot.width : trailingIcon ? resolveIconSize(theme, size) : 0)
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
      <AccessoryButton
        disabled={disabled}
        icon={action.icon}
        interactionPolicy={interactionPolicy}
        label={action.label}
        size={size}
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
    <SurfaceIcon
      {...icon}
      color={theme.semantics.content.muted}
      size={resolveIconSize(theme, size)}
    />
  );
}

/*** Renders one in-field action as the icon button that fits the field size. */
function AccessoryButton({
  size,
  ...props
}: Omit<React.ComponentProps<typeof IconButton>, 'color' | 'size' | 'variant'> & {
  size: ZoraControlSize;
}) {
  const slot = useInFieldButtonSlot(size);
  return <IconButton {...props} color="neutral" size={slot.size} variant="ghost" />;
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
