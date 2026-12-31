import { resolveControlSize } from '@ankhorage/surface/geometry';
import { useInteractionTarget } from '@ankhorage/surface/geometry-hooks';
import { Pressable } from '@ankhorage/surface/pressable';

import type { SelectOption, SelectProps } from '../../../../types/select';
import { Button } from '../../../button/public';
import { Icon } from '../../../icon/public';
import { Image } from '../../../image/public';
import { View } from '../../../layout/public';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Text } from '../../../typography/public';

const SELECTED_ICON = { name: 'checkmark' } as const;

/*** Renders one Select option with shared web/native selection semantics. */
export function SelectOptionRow<TValue extends string>({
  interactionPolicy,
  onSelect,
  option,
  selected,
  testID,
}: SelectOptionRowProps<TValue>) {
  const { theme } = useZoraTheme();
  const target = useInteractionTarget();
  const control = resolveControlSize(theme);

  if (option.leadingMedia) {
    return (
      <Pressable
        accessibilityLabel={option.label}
        disabled={option.disabled}
        interactionPolicy={interactionPolicy}
        style={{ alignSelf: 'stretch', justifyContent: 'center', minHeight: target.size }}
        testID={testID ? `${testID}-option-${option.value}` : undefined}
        onPress={() => onSelect(option.value)}
      >
        <View
          align="center"
          bg={selected ? theme.semantics.action.primary.softBg : 'transparent'}
          direction="row"
          gap="s"
          minHeight={control.minHeight}
          px={control.paddingHorizontal}
          radius="m"
        >
          <Image alt="" height={28} radius="s" source={option.leadingMedia} width={28} />
          <View flex={1}>
            <Text color={selected ? 'primary' : undefined} numberOfLines={1} variant="label">
              {option.label}
            </Text>
          </View>
          {selected ? (
            <Icon
              color={theme.semantics.action.primary.base}
              name="checkmark"
              size={control.iconSize}
            />
          ) : null}
        </View>
      </Pressable>
    );
  }

  return (
    <Button
      fullWidth
      color={selected ? 'primary' : 'neutral'}
      disabled={option.disabled}
      interactionPolicy={interactionPolicy}
      testID={testID ? `${testID}-option-${option.value}` : undefined}
      trailingIcon={selected ? SELECTED_ICON : undefined}
      variant={selected ? 'soft' : 'ghost'}
      onPress={() => onSelect(option.value)}
    >
      {option.label}
    </Button>
  );
}

interface SelectOptionRowProps<TValue extends string> {
  interactionPolicy: SelectProps<TValue>['interactionPolicy'];
  option: SelectOption<TValue>;
  selected: boolean;
  testID: string | undefined;
  onSelect: (value: TValue) => void;
}
