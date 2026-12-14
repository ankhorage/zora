import React from 'react';
import { Image as ReactNativeImage } from 'react-native';

import type { HeadlessTabsIcon, HeadlessTabsItem } from '@ankhorage/navigator/tabs';
import type { IconProps } from '@ankhorage/surface/icon';
import { Tooltip } from '@ankhorage/surface/tooltip';

import type { ZoraNavigatorProps } from '../../../../types/navigator';
import { Icon } from '../../../icon/public';
import { View } from '../../../layout/public';
import { Pressable } from '../../../pressable/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Text } from '../../../typography/public';

type NamedHeadlessTabsIcon = Exclude<HeadlessTabsIcon, undefined | { readonly source: unknown }>;

/*** Render Navigator-owned routes through ZORA chrome without taking ownership of navigation state. */
export const ZoraNavigator = withZoraThemeScope(ZoraNavigatorInner);

/*** Select visual density from Navigator's selected presentation and controlled collapse state. */
function ZoraNavigatorInner({
  sidebarBackground,
  sidebarCollapse,
  orientation,
  presentation,
  renderItem,
  routes,
  testID,
}: ZoraNavigatorProps) {
  const { theme } = useZoraTheme();
  const compact =
    presentation === 'rail' || (presentation === 'sidebar' && sidebarCollapse?.collapsed);
  const showsLabels = !compact;
  const leftPresentation = presentation === 'sidebar' || presentation === 'rail';

  return (
    <View
      accessibilityRole="tablist"
      bg={theme.semantics.neutral.surface}
      borderColor={theme.semantics.neutral.divider}
      borderWidth={1}
      direction={orientation === 'horizontal' ? 'row' : 'column'}
      gap="xs"
      overflow="hidden"
      p="xs"
      position="relative"
      testID={testID}
    >
      {leftPresentation && sidebarBackground ? (
        <ReactNativeImage
          accessible={false}
          pointerEvents="none"
          source={toNativeImageSource(sidebarBackground)}
          style={{ bottom: 0, left: 0, opacity: 0.16, position: 'absolute', right: 0, top: 0 }}
        />
      ) : null}
      {presentation === 'sidebar' && sidebarCollapse ? (
        <Pressable
          accessibilityLabel={
            sidebarCollapse.collapsed ? 'Expand navigation' : 'Collapse navigation'
          }
          accessibilityRole="button"
          align="center"
          bg={theme.semantics.neutral.surface}
          p="xs"
          radius="m"
          testID={testID ? `${testID}-toggle` : undefined}
          onPress={sidebarCollapse.requestToggle}
        >
          <Icon name={sidebarCollapse.collapsed ? 'chevron-forward' : 'chevron-back'} size={20} />
        </Pressable>
      ) : null}
      {routes.map((route) =>
        renderItem(route, (item) => (
          <NavigatorItem
            item={item}
            key={item.name}
            orientation={orientation}
            showLabel={showsLabels}
            testID={testID ? `${testID}-${item.name}` : undefined}
          />
        )),
      )}
    </View>
  );
}

/*** Render one live Navigator tab item while preserving its supplied semantics and action. */
function NavigatorItem({
  item,
  orientation,
  showLabel,
  testID,
}: {
  item: HeadlessTabsItem;
  orientation: ZoraNavigatorProps['orientation'];
  showLabel: boolean;
  testID?: string;
}) {
  const { theme } = useZoraTheme();
  const background = item.active ? theme.semantics.selection.background : 'transparent';

  const control = (
    <Pressable
      accessibilityLabel={item.label}
      accessibilityRole="tab"
      accessibilityState={item.accessibilityState}
      align="center"
      bg={background}
      direction={orientation === 'horizontal' ? 'column' : 'row'}
      disabled={item.disabled}
      flex={orientation === 'horizontal' ? 1 : undefined}
      gap="xs"
      justify="center"
      p="s"
      radius="m"
      testID={testID}
      onPress={item.onPress}
    >
      <NavigatorIcon icon={item.icon} />
      {showLabel ? (
        <Text numberOfLines={1} variant="label">
          {item.label}
        </Text>
      ) : null}
      {item.badge}
    </Pressable>
  );

  return showLabel ? control : <Tooltip content={item.label}>{control}</Tooltip>;
}

/*** Render a Navigator portable icon when it resolves to a supported ZORA or native image source. */
function NavigatorIcon({ icon }: { icon?: HeadlessTabsIcon }) {
  if (!icon) return null;
  if ('source' in icon && isImageSource(icon.source)) {
    return (
      <ReactNativeImage
        accessible={false}
        source={toNativeImageSource(icon.source)}
        style={{ height: 20, width: 20 }}
      />
    );
  }
  if (isNamedIcon(icon) && isZoraIcon(icon)) return <Icon {...toZoraIcon(icon)} size={20} />;
  return null;
}

/*** Narrow resolved image values without interpreting Navigator route data. */
function isImageSource(source: unknown): source is number | string | { readonly uri: string } {
  return (
    typeof source === 'number' ||
    typeof source === 'string' ||
    (typeof source === 'object' && source !== null && 'uri' in source)
  );
}

/*** Identify named portable icons without interpreting their route identity. */
function isNamedIcon(icon: HeadlessTabsIcon): icon is NamedHeadlessTabsIcon {
  return icon !== undefined && 'name' in icon;
}

/*** Admit only the named icon providers exposed by ZORA's public icon boundary. */
function isZoraIcon(icon: NamedHeadlessTabsIcon): boolean {
  return (
    icon.provider === undefined ||
    icon.provider === 'Ionicons' ||
    icon.provider === 'FontAwesome' ||
    icon.provider === 'FontAwesome5' ||
    icon.provider === 'FontAwesome6' ||
    icon.provider === 'MaterialDesignIcons'
  );
}

/*** Adapt Navigator's verified portable named icon boundary to ZORA's public icon contract. */
function toZoraIcon(icon: NamedHeadlessTabsIcon): IconProps {
  return icon as IconProps;
}

/*** Convert ZORA's string-capable image source into React Native's image source shape. */
function toNativeImageSource(
  source: number | ZoraNavigatorProps['sidebarBackground'] | { readonly uri: string },
) {
  return typeof source === 'string' ? { uri: source } : source;
}
