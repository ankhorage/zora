import React from 'react';
import { View as NativeView } from 'react-native';

import { resolveControlSize } from '@ankhorage/surface/geometry';

import type { TextInputProps } from '../../../../types/text-input';
import { TextInput } from '../../../form/text-input/public';
import { Grid, View } from '../../../layout/public';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Text } from '../../../typography/public';

/*** Shows one code value as digit slots while a single TextInput owns editing, paste and autofill. */
export function OtpCodeInput({ length, ...inputProps }: OtpCodeInputProps) {
  const { theme } = useZoraTheme();
  const [focused, setFocused] = React.useState(false);
  const value = inputProps.value ?? '';
  const slotHeight = resolveControlSize(theme).minHeight;
  const activeIndex = focused ? Math.min(value.length, length - 1) : -1;

  return (
    <View style={{ opacity: inputProps.disabled ? 0.72 : 1 }}>
      {/* The slots only mirror the input value, so assistive technology reads the input alone. */}
      <NativeView
        accessibilityElementsHidden
        aria-hidden
        importantForAccessibility="no-hide-descendants"
      >
        <Grid cols={length} gap="s">
          {Array.from({ length }, (_, index) => {
            const digit = value.charAt(index);
            return (
              <View
                align="center"
                borderColor={
                  inputProps.invalid
                    ? theme.colors.error
                    : index === activeIndex
                      ? theme.semantics.border.focus
                      : theme.semantics.border.default
                }
                borderWidth={index === activeIndex ? 2 : 1}
                height={slotHeight}
                justify="center"
                key={index}
                radius="m"
              >
                <Text variant="lead" weight="semiBold">
                  {digit && inputProps.secureTextEntry ? '•' : digit}
                </Text>
              </View>
            );
          })}
        </Grid>
      </NativeView>
      {/* Nearly transparent rather than hidden: iOS drops touches and autofill below 0.01. */}
      <View style={{ bottom: 0, left: 0, opacity: 0.02, position: 'absolute', right: 0, top: 0 }}>
        <TextInput
          {...inputProps}
          onBlur={() => setFocused(false)}
          onFocus={() => setFocused(true)}
        />
      </View>
    </View>
  );
}

type OtpCodeInputProps = TextInputProps & {
  /** Number of visible code slots. */
  length: number;
};
