import { resolveControlSize } from '@ankhorage/surface/geometry';

import type { SelectOption, SelectProps } from '../../../../types/select';
import { Icon } from '../../../icon/public';
import { Image } from '../../../image/public';
import { ListItem } from '../../../list/public';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';

/*** Renders one Select option with shared web/native selection semantics. */
export function SelectOptionRow<TValue extends string>({
  interactionPolicy,
  onSelect,
  option,
  selected,
  testID,
}: SelectOptionRowProps<TValue>) {
  const { theme } = useZoraTheme();
  const control = resolveControlSize(theme);

  return (
    <ListItem
      compact
      accessibilityLabel={option.label}
      disabled={option.disabled}
      interactionPolicy={interactionPolicy}
      leading={
        option.leadingMedia ? (
          <Image alt="" height={28} radius="s" source={option.leadingMedia} width={28} />
        ) : undefined
      }
      selected={selected}
      testID={testID ? `${testID}-option-${option.value}` : undefined}
      title={option.label}
      trailing={
        selected ? (
          <Icon
            color={theme.semantics.action.primary.base}
            name="checkmark"
            size={control.iconSize}
          />
        ) : undefined
      }
      onPress={() => onSelect(option.value)}
    />
  );
}

interface SelectOptionRowProps<TValue extends string> {
  interactionPolicy: SelectProps<TValue>['interactionPolicy'];
  option: SelectOption<TValue>;
  selected: boolean;
  testID: string | undefined;
  onSelect: (value: TValue) => void;
}
