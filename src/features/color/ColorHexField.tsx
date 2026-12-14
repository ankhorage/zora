import React from 'react';

import { type HexColor, isHexColor } from '@ankhorage/color-theory';
import { useClipboardWriter, writeClipboardTextAsync } from '@ankhorage/runtime';
import { TextInput } from '@ankhorage/surface/text-input';

import { IconButton } from '../button/public';
import { View } from '../layout/public';
import { useZoraTheme } from '../theme/composition/useZoraTheme';
import { Text } from '../typography/public';

/*** Edits one controlled HEX color and delegates copying to the host-owned clipboard capability. */
export function ColorHexField({
  disabled,
  onChange,
  value,
}: {
  readonly disabled: boolean;
  readonly value: HexColor;
  readonly onChange: (color: HexColor) => void;
}) {
  const [input, setInput] = React.useState<string>(value);
  const [previousValue, setPreviousValue] = React.useState(value);
  const [copyFeedback, setCopyFeedback] = React.useState<string>();
  const clipboardWriter = useClipboardWriter();
  const { theme } = useZoraTheme();
  if (value !== previousValue) {
    setPreviousValue(value);
    setInput(value);
  }

  return (
    <View>
      <TextInput
        accessibilityLabel="Color hex value"
        disabled={disabled}
        leadingAccessory={
          <View
            bg={value}
            borderColor={theme.semantics.border.default}
            borderWidth={1}
            height={30}
            radius="s"
            width={30}
          />
        }
        trailingAccessory={
          <IconButton
            disabled={disabled}
            iconName={
              copyFeedback === 'Color hex copied.'
                ? 'checkmark'
                : copyFeedback
                  ? 'warning'
                  : 'copy-outline'
            }
            label={copyFeedback ?? 'Copy color hex value'}
            variant="ghost"
            onPress={() => {
              void writeClipboardTextAsync(clipboardWriter, value).then((result) => {
                setCopyFeedback(
                  result === 'written'
                    ? 'Color hex copied.'
                    : result === 'denied'
                      ? 'Clipboard access was denied.'
                      : 'Clipboard is unavailable.',
                );
              });
            }}
          />
        }
        value={input}
        onChangeText={(nextValue) => {
          setInput(nextValue);
          if (isHexColor(nextValue)) onChange(nextValue);
        }}
      />
      {copyFeedback ? (
        <Text
          accessibilityLiveRegion="polite"
          emphasis="muted"
          style={{ position: 'absolute', opacity: 0 }}
          variant="caption"
        >
          {copyFeedback}
        </Text>
      ) : null}
    </View>
  );
}
