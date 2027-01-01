import React from 'react';
import { BackHandler, Platform } from 'react-native';

import type { ButtonIconSpec } from '@ankhorage/surface';
import { AppBar as SurfaceAppBar } from '@ankhorage/surface/app-bar';
import { useContainerBreakpoint } from '@ankhorage/surface/geometry-hooks';

import { COMPACT_BREAKPOINTS } from '../../../../constants/breakpoints';
import type { AppBarMode, AppBarOverflowMenu, AppBarProps } from '../../../../types/app-bar';
import { IconButton } from '../../../button/public';
import { SearchPresentationContext } from '../../../form/search-input/composition/SearchPresentationContext';
import { View } from '../../../layout/public';
import { PopoverMenu } from '../../../popover-menu/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Heading, Text } from '../../../typography/public';

import { AppBarSearchReveal } from './AppBarSearchReveal';

const DEFAULT_BACK_ICON = { name: 'arrow-back' } satisfies ButtonIconSpec;
const DEFAULT_CANCEL_ICON = { name: 'close-outline' } satisfies ButtonIconSpec;
const DEFAULT_OVERFLOW_ICON = { name: 'ellipsis-vertical' } satisfies ButtonIconSpec;
const DEFAULT_SEARCH_ICON = { name: 'search-outline' } satisfies ButtonIconSpec;

/***
 * Renders a top app bar with title/subtitle, back and leading actions, search, and trailing actions.
 * On compact widths the search slot collapses to a trailing button and expands inside the bar.
 */
export const AppBar = withZoraThemeScope(AppBarInner);

/*** Composes the opinionated ZORA AppBar over the Surface layout primitive. */
function AppBarInner({
  themeId: _themeId,
  mode: _mode,
  title,
  subtitle,
  leading,
  branding,
  workspace,
  search,
  searchExpanded,
  searchLabel = 'Search',
  searchDismissLabel = 'Close search',
  onSearchExpandedChange,
  showBack = false,
  backLabel = 'Back',
  onBack,
  actions,
  overflow,
  appMode,
  children,
  safeAreaTop = true,
  divider = true,
  testID,
  interactionPolicy,
}: AppBarProps) {
  const { theme } = useZoraTheme();
  const resolvedMode = resolveMode(appMode);
  const isSelectionMode = resolvedMode.type === 'selection';
  const container = useContainerBreakpoint();
  const searchState = useAppBarSearch({
    available: search !== undefined && !isSelectionMode,
    breakpoint: container.breakpoint,
    expanded: searchExpanded,
    interactionPolicy,
    onExpandedChange: onSearchExpandedChange,
  });
  const resolvedLeading = searchState.expanded ? (
    <IconButton
      color="neutral"
      icon={DEFAULT_BACK_ICON}
      interactionPolicy={interactionPolicy}
      label={searchDismissLabel}
      size="m"
      variant="ghost"
      onPress={searchState.dismiss}
    />
  ) : (
    resolveLeading(
      branding,
      leading ??
        resolveSelectionLeading(resolvedMode, interactionPolicy) ??
        (showBack ? (
          <IconButton
            color="neutral"
            icon={DEFAULT_BACK_ICON}
            interactionPolicy={interactionPolicy}
            label={backLabel}
            size="m"
            variant="ghost"
            onPress={onBack}
          />
        ) : undefined),
    )
  );
  const overflowMenu = resolveOverflowMenu(overflow, interactionPolicy, testID);
  const searchTrigger =
    searchState.collapsible && !searchState.expanded ? (
      <IconButton
        color="neutral"
        icon={DEFAULT_SEARCH_ICON}
        interactionPolicy={interactionPolicy}
        label={searchLabel}
        size="m"
        variant="ghost"
        onPress={searchState.expand}
      />
    ) : null;
  const resolvedTrailing = resolveTrailing(searchTrigger, actions, overflowMenu);
  const resolvedCenter = searchState.expanded ? (
    <AppBarSearchReveal>
      <SearchPresentationContext.Provider
        value={{ autoFocus: true, onDismiss: searchState.dismiss }}
      >
        {search}
      </SearchPresentationContext.Provider>
    </AppBarSearchReveal>
  ) : (
    resolveCenter({
      children,
      isSelectionMode,
      resolvedMode,
      search: searchState.collapsible ? undefined : search,
      subtitle,
      title,
      workspace,
    })
  );

  return (
    <SurfaceAppBar
      bg={isSelectionMode ? theme.semantics.action.primary.softBg : undefined}
      divider={divider}
      leading={resolvedLeading}
      safeAreaTop={safeAreaTop}
      testID={testID}
      trailing={resolvedTrailing}
      onLayout={container.onLayout}
    >
      {resolvedCenter ? <View style={{ minWidth: 0 }}>{resolvedCenter}</View> : null}
    </SurfaceAppBar>
  );
}

/*** Owns the compact search expansion, controlled or internal, and its platform back handling. */
function useAppBarSearch({
  available,
  breakpoint,
  expanded,
  interactionPolicy,
  onExpandedChange,
}: {
  available: boolean;
  breakpoint: string;
  expanded: boolean | undefined;
  interactionPolicy: AppBarProps['interactionPolicy'];
  onExpandedChange: AppBarProps['onSearchExpandedChange'];
}) {
  const [draft, setDraft] = React.useState(false);
  const collapsible = available && COMPACT_BREAKPOINTS.has(breakpoint);
  const isExpanded = collapsible && (expanded ?? draft);

  /*** Applies one expansion change unless interaction is passive. */
  const change = (next: boolean) => {
    if (interactionPolicy === 'passive') return;
    setDraft(next);
    onExpandedChange?.(next);
  };
  const dismiss = () => change(false);
  const dismissRef = React.useRef(dismiss);

  React.useEffect(() => {
    dismissRef.current = dismiss;
  });

  React.useEffect(() => {
    // The web has no hardware back button; Escape in the search field dismisses it there.
    if (!isExpanded || Platform.OS === 'web') return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      dismissRef.current();
      return true;
    });
    return () => subscription.remove();
  }, [isExpanded]);

  return { collapsible, expanded: isExpanded, dismiss, expand: () => change(true) };
}

/*** Keeps the leading action before the branding so neither suppresses the other. */
function resolveLeading(branding: React.ReactNode, action: React.ReactNode): React.ReactNode {
  if (!branding) return action;
  if (!action) return branding;
  return (
    <View align="center" direction="row" gap="s" wrap="nowrap">
      {action}
      {branding}
    </View>
  );
}

/*** Resolves the effective AppBar mode. */
function resolveMode(mode: AppBarMode | undefined): AppBarMode {
  return mode ?? { type: 'default' };
}

/*** Formats the active selection label with its optional count. */
function resolveSelectionLabel({ count, label }: { label: string; count?: number }): string {
  if (count === undefined) return label;
  return `${label} (${count})`;
}

/*** Resolves the accessible label for the overflow menu trigger. */
function resolveOverflowLabel(overflow: AppBarOverflowMenu): string {
  return overflow.label ?? 'More options';
}

/*** Resolves the accessible label for leaving selection mode. */
function resolveCancelLabel(mode: Extract<AppBarMode, { type: 'selection' }>): string {
  return mode.cancelLabel ?? 'Cancel selection';
}

/*** Resolves the selection action shown at the leading edge. */
function resolveSelectionLeading(
  mode: AppBarMode,
  interactionPolicy: AppBarProps['interactionPolicy'],
): React.ReactNode | undefined {
  if (mode.type !== 'selection') return undefined;

  return (
    <IconButton
      color="neutral"
      icon={mode.cancelIcon ?? DEFAULT_CANCEL_ICON}
      interactionPolicy={interactionPolicy}
      label={resolveCancelLabel(mode)}
      size="m"
      variant="ghost"
      onPress={mode.onCancel}
    />
  );
}

/*** Resolves the optional AppBar overflow action menu. */
function resolveOverflowMenu(
  overflow: AppBarOverflowMenu | undefined,
  interactionPolicy: AppBarProps['interactionPolicy'],
  testID: string | undefined,
): React.ReactNode {
  if (overflow === undefined || overflow.actions.length === 0) return null;

  return (
    <PopoverMenu
      actions={overflow.actions}
      closeOnSelect={overflow.closeOnSelect}
      interactionPolicy={interactionPolicy}
      testID={testID ? `${testID}-overflow` : undefined}
      trigger={({ toggle }) => (
        <IconButton
          color="neutral"
          disabled={overflow.disabled}
          icon={overflow.icon ?? DEFAULT_OVERFLOW_ICON}
          interactionPolicy={interactionPolicy}
          label={resolveOverflowLabel(overflow)}
          size="m"
          variant="ghost"
          onPress={toggle}
        />
      )}
      onDismiss={overflow.onDismiss}
    />
  );
}

/*** Composes the compact search trigger, trailing actions, and overflow controls. */
function resolveTrailing(
  searchTrigger: React.ReactNode,
  actions: React.ReactNode,
  overflowMenu: React.ReactNode,
): React.ReactNode {
  if (!searchTrigger && !actions && !overflowMenu) return undefined;
  return (
    <View align="center" direction="row" gap="s" wrap="nowrap">
      {searchTrigger}
      {actions}
      {overflowMenu}
    </View>
  );
}

/*** Resolves the center content for default and selection modes. */
function resolveCenter({
  children,
  isSelectionMode,
  resolvedMode,
  search,
  subtitle,
  title,
  workspace,
}: {
  children: React.ReactNode;
  isSelectionMode: boolean;
  resolvedMode: AppBarMode;
  search: React.ReactNode;
  subtitle: React.ReactNode;
  title: React.ReactNode;
  workspace: React.ReactNode;
}): React.ReactNode {
  if (workspace !== undefined || search !== undefined) {
    return (
      <View align="center" direction="row" flex={1} gap="s" minWidth={0} wrap="nowrap">
        {workspace}
        {search !== undefined ? (
          <View flex={1} minWidth={0}>
            {search}
          </View>
        ) : null}
        {children}
      </View>
    );
  }
  if (children !== undefined) return children;
  if (isSelectionMode && resolvedMode.type === 'selection') {
    return (
      <Text emphasis="default" numberOfLines={1} variant="label" weight="semiBold">
        {resolveSelectionLabel(resolvedMode)}
      </Text>
    );
  }
  if (title == null && subtitle == null) return null;

  return (
    <View gap="xs">
      {title != null ? (
        <Heading ellipsizeMode="tail" level={3} numberOfLines={1} size="h5">
          {title}
        </Heading>
      ) : null}
      {subtitle != null ? (
        <Text ellipsizeMode="tail" emphasis="muted" numberOfLines={1} variant="bodySmall">
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}
