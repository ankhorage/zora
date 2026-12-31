import React from 'react';
import { Image as ReactNativeImage } from 'react-native';

import { NAVIGATION_GEOMETRY } from '@ankhorage/navigator/geometry';
import type { HeadlessTabsIcon, HeadlessTabsItem } from '@ankhorage/navigator/tabs';
import type { IconProps } from '@ankhorage/surface/icon';

import type { NavigatorViewProps } from '../../../../types/navigator';
import { Icon } from '../../../icon/public';
import { View } from '../../../layout/public';
import { Pressable } from '../../../pressable/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Tooltip } from '../../../tooltip/public';
import { Text } from '../../../typography/public';
import { resolveNavigationItemGeometry } from '../../utils/resolveNavigationItemGeometry';

type NamedHeadlessTabsIcon = Exclude<HeadlessTabsIcon, undefined | { readonly source: unknown }>;

/*** Render Navigator-owned routes through ZORA chrome without taking ownership of navigation state. */
export const NavigatorView = withZoraThemeScope(NavigatorViewInner);

/*** Select visual density from Navigator's selected presentation and controlled collapse state. */
function NavigatorViewInner({
  sidebarBackground,
  sidebarCollapse,
  orientation,
  presentation,
  renderItem,
  routes,
  testID,
}: NavigatorViewProps) {
  const { theme } = useZoraTheme();
  const compact =
    presentation === 'rail' || (presentation === 'sidebar' && sidebarCollapse?.collapsed);
  const showsLabels = !compact;
  const leftPresentation = presentation === 'sidebar' || presentation === 'rail';
  const geometry = resolveNavigationItemGeometry(presentation, orientation);

  return (
    <View
      accessibilityRole="tablist"
      bg={theme.semantics.neutral.surface}
      borderColor={theme.semantics.neutral.divider}
      borderWidth={NAVIGATION_GEOMETRY.borderWidth}
      direction={orientation === 'horizontal' ? 'row' : 'column'}
      gap="xs"
      minHeight={geometry.barMinHeight}
      overflow="hidden"
      position="relative"
      px="xs"
      py={orientation === 'horizontal' ? 'none' : 'xs'}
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
          justify="center"
          minHeight={NAVIGATION_GEOMETRY.minTargetSize}
          p="xs"
          style={{ borderRadius: NAVIGATION_GEOMETRY.itemRadius }}
          testID={testID ? `${testID}-toggle` : undefined}
          onPress={sidebarCollapse.requestToggle}
        >
          <Icon
            name={sidebarCollapse.collapsed ? 'chevron-forward' : 'chevron-back'}
            size={NAVIGATION_GEOMETRY.sidebar.iconSize}
          />
        </Pressable>
      ) : null}
      {routes.map((route) =>
        renderItem(route, (item) => (
          <NavigatorItem
            geometry={geometry}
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
  geometry,
  item,
  orientation,
  showLabel,
  testID,
}: {
  geometry: ReturnType<typeof resolveNavigationItemGeometry>;
  item: HeadlessTabsItem;
  orientation: NavigatorViewProps['orientation'];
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
      gap={geometry.iconLabelGap}
      justify="center"
      minHeight={geometry.minHeight}
      p="xs"
      style={{ borderRadius: NAVIGATION_GEOMETRY.itemRadius }}
      testID={testID}
      onPress={item.onPress}
    >
      <NavigatorIcon icon={item.icon} size={geometry.iconSize} />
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
function NavigatorIcon({ icon, size }: { size: number; icon?: HeadlessTabsIcon }) {
  if (!icon) return null;
  if ('source' in icon && isImageSource(icon.source)) {
    return (
      <ReactNativeImage
        accessible={false}
        source={toNativeImageSource(icon.source)}
        style={{ height: size, width: size }}
      />
    );
  }
  if (isNamedIcon(icon) && isZoraIcon(icon)) return <Icon {...toZoraIcon(icon)} size={size} />;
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
  source: NavigatorViewProps['sidebarBackground'] | number | { readonly uri: string },
) {
  return typeof source === 'string' ? { uri: source } : source;
}
