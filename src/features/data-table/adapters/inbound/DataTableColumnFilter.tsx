import React from 'react';
import { View as NativeView, useWindowDimensions } from 'react-native';

import type { InteractionPolicy } from '@ankhorage/surface';

import type { DataTableFilterOption } from '../../../../types/data-table';
import { Button, IconButton } from '../../../button/public';
import { Checkbox } from '../../../form/checkbox/public';
import { ScrollView, View } from '../../../layout/public';
import { Popover } from '../../../popover/public';
import { Surface } from '../../../surface/public';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { useZoraThemeRuntime } from '../../../theme/composition/ZoraThemeRuntimeContext';

import { useCanHover } from './useCanHover';

/***
 * Header trigger and multi-selection popover of one column filter. On hover-capable devices the inactive
 * trigger appears while its header is hovered or focused; touch devices and active filters always show it.
 */
export function DataTableColumnFilter({
  hovered,
  interactionPolicy,
  label,
  onChange,
  options,
  selected,
  testID,
}: {
  hovered: boolean;
  label: string;
  options: readonly DataTableFilterOption[];
  selected: readonly string[];
  interactionPolicy?: InteractionPolicy;
  testID?: string;
  onChange: (values: readonly string[]) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const canHover = useCanHover();
  const { mode } = useZoraTheme();
  const { themeId } = useZoraThemeRuntime();
  const { height } = useWindowDimensions();
  const active = selected.length > 0;
  const visible = active || open || hovered || focused || !canHover;

  return (
    <NativeView
      style={{ opacity: visible ? 1 : 0 }}
      onBlur={() => setFocused(false)}
      onFocus={() => setFocused(true)}
    >
      <Popover
        anchor={({ toggle }) => (
          <IconButton
            color={active ? 'primary' : 'neutral'}
            icon={{ name: active ? 'funnel' : 'funnel-outline' }}
            interactionPolicy={interactionPolicy}
            label={active ? `Filter ${label}, ${selected.length} selected` : `Filter ${label}`}
            size="s"
            testID={testID}
            variant={active ? 'soft' : 'ghost'}
            onPress={toggle}
          />
        )}
        interactionPolicy={interactionPolicy}
        open={open}
        onOpenChange={setOpen}
      >
        <Surface mode={mode} themeId={themeId} variant="raised">
          <ScrollView maxHeight={height / 2}>
            <View gap="s" mode={mode} p="m" themeId={themeId}>
              {options.map((option) => {
                const optionLabel = option.label ?? option.value;
                return (
                  <Checkbox
                    accessibilityLabel={`${label}: ${optionLabel}`}
                    checked={selected.includes(option.value)}
                    interactionPolicy={interactionPolicy}
                    key={option.value}
                    onCheckedChange={(checked) =>
                      onChange(
                        checked
                          ? [...selected, option.value]
                          : selected.filter((value) => value !== option.value),
                      )
                    }
                  >
                    {optionLabel}
                  </Checkbox>
                );
              })}
              <Button
                disabled={!active}
                interactionPolicy={interactionPolicy}
                size="s"
                variant="ghost"
                onPress={() => onChange([])}
              >
                Clear filter
              </Button>
            </View>
          </ScrollView>
        </Surface>
      </Popover>
    </NativeView>
  );
}
