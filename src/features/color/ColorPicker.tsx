import React from 'react';
import { View as NativeView } from 'react-native';

import {
  COLOR_HARMONY_CATALOG,
  type ColorHarmony,
  generateHarmonyRoleColors,
  type HexColor,
  isHexColor,
} from '@ankhorage/color-theory';
import { Pressable } from '@ankhorage/surface/pressable';

import type { ColorPickerProps, ColorPickerTab, ColorToneDefinition } from '../../types/color';
import { IconButton } from '../button/public';
import { Card } from '../card/public';
import { Select } from '../form/select/public';
import { Gradient } from '../gradient/public';
import { Icon } from '../icon/public';
import { Divider, View } from '../layout/public';
import { withZoraThemeScope } from '../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../theme/composition/useZoraTheme';
import { Heading, Text } from '../typography/public';

import { ColorHexField } from './ColorHexField';
import { ColorWheel } from './ColorWheel';
import { resolveColorPickerGeometry } from './resolveColorPickerGeometry';
import { resolveOklchColor } from './utils/resolveOklchColor';
import { useNotifyOnChange } from './utils/useNotifyOnChange';

const DEFAULT_TABS: readonly ColorPickerTab[] = ['grid', 'wheel'];

/*** Replaces the former Tone/Hue picker with one controlled Grid/Wheel presentation. */
export const ColorPicker = withZoraThemeScope(ColorPickerInner);

/*** Coordinates the shared colour, tone and harmony state across both picker presentations. */
function ColorPickerInner({
  themeId: _themeId,
  mode: _mode,
  inverted: _inverted,
  tabs = DEFAULT_TABS,
  primaryColor,
  harmony,
  tone,
  tones = [],
  width = 560,
  height,
  infoLine,
  onInsufficientSpaceChange,
  activeTab,
  onValueChange = ignoreValueChange,
  onActiveTabChange,
  onDismiss,
  hideTabListWhenSingle = true,
  wheel,
  interactionPolicy,
  testID,
}: ColorPickerProps) {
  const { theme } = useZoraTheme();
  const [hostBounds, setHostBounds] = React.useState<{
    readonly height: number;
    readonly width: number;
  }>();
  const enabledTabs = resolveEnabledTabs(tabs);
  const firstTab = enabledTabs.at(0);
  if (!firstTab) throw new Error('ColorPicker requires at least one tab.');
  const [uncontrolledTab, setUncontrolledTab] = React.useState<ColorPickerTab>(firstTab);
  const resolvedTab =
    activeTab && enabledTabs.includes(activeTab)
      ? activeTab
      : enabledTabs.includes(uncontrolledTab)
        ? uncontrolledTab
        : firstTab;
  const geometry = resolveColorPickerGeometry({
    height,
    hostHeight: hostBounds && hostBounds.height > 0 ? hostBounds.height : undefined,
    hostWidth: hostBounds && hostBounds.width > 0 ? hostBounds.width : undefined,
    showTabs: enabledTabs.length > 1 || !hideTabListWhenSingle,
    width,
  });
  const selectedTone = tones.find((entry) => entry.id === tone);
  const emit = (next: {
    readonly harmony?: ColorHarmony;
    readonly primaryColor?: HexColor;
    readonly tone?: string;
  }) => {
    const nextHarmony = Object.hasOwn(next, 'harmony') ? next.harmony : harmony;
    const nextTone = Object.hasOwn(next, 'tone') ? next.tone : tone;
    // Cleared selections are omitted: Runtime rejects payloads that carry `undefined`.
    onValueChange({
      primaryColor: next.primaryColor ?? primaryColor,
      ...(nextHarmony ? { harmony: nextHarmony } : {}),
      ...(nextTone ? { tone: nextTone } : {}),
    });
  };
  const settings = (children: React.ReactNode) => (
    <PickerRow
      geometry={geometry}
      harmony={harmony}
      interactionPolicy={interactionPolicy}
      tone={tone}
      tones={tones}
      onHarmonyChange={(next) => emit({ harmony: next })}
      onToneChange={(next) => emit({ tone: next })}
    >
      {children}
    </PickerRow>
  );
  useNotifyOnChange(
    activeTab && activeTab !== resolvedTab ? resolvedTab : undefined,
    onActiveTabChange,
  );
  useNotifyOnChange(geometry.insufficientSpace, onInsufficientSpaceChange);
  return (
    <NativeView
      style={{
        alignSelf: 'stretch',
        flexShrink: 1,
        height: height ?? '100%',
        maxHeight: '100%',
        maxWidth: '100%',
        width: '100%',
      }}
      onLayout={(event) =>
        setHostBounds({
          height: event.nativeEvent.layout.height,
          width: event.nativeEvent.layout.width,
        })
      }
    >
      {!isHexColor(primaryColor) ? (
        <View
          accessibilityLabel="Color picker needs a hex color"
          testID={testID ? `${testID}-invalid-color` : undefined}
        />
      ) : !geometry.insufficientSpace ? (
        <View
          alignSelf="center"
          borderColor={theme.semantics.action.primary.base}
          borderWidth={geometry.border}
          radius="l"
          testID={testID}
          width={geometry.width}
        >
          <Gradient
            colors={[theme.semantics.surface.raised, theme.semantics.neutral.surface]}
            end={{ x: 0, y: 1 }}
            radius="l"
            start={{ x: 0, y: 0 }}
          >
            <View
              gap={geometry.footerGap}
              pb={geometry.footerInset}
              pt={geometry.padding}
              px={geometry.padding}
            >
              <View gap={geometry.mainGap}>
                <View
                  align="center"
                  direction="row"
                  justify="space-between"
                  minHeight={geometry.headerHeight}
                >
                  <Heading level={2}>Color</Heading>
                  <View align="center" direction="row" gap="s">
                    <View
                      bg={primaryColor}
                      borderColor={theme.semantics.border.default}
                      borderWidth={1}
                      height={36 * geometry.scale}
                      radius="s"
                      width={52 * geometry.scale}
                    />
                    {onDismiss ? (
                      <IconButton
                        iconName="close"
                        label="Close color picker"
                        onPress={() => onDismiss()}
                      />
                    ) : null}
                  </View>
                </View>
                {enabledTabs.length > 1 || !hideTabListWhenSingle ? (
                  <ColorPickerTabSelector
                    activeTab={resolvedTab}
                    geometry={geometry}
                    interactionPolicy={interactionPolicy}
                    tabs={enabledTabs}
                    onChange={(next) => {
                      setUncontrolledTab(next);
                      onActiveTabChange?.(next);
                    }}
                  />
                ) : null}
                {resolvedTab === 'grid'
                  ? settings(
                      <ColorGrid
                        disabled={interactionPolicy === 'passive'}
                        harmony={harmony}
                        palette={resolvePalette(selectedTone, primaryColor, harmony)}
                        primaryIndicatorColor={theme.semantics.action.primary.base}
                        selected={primaryColor}
                        selectionBorderColor={theme.semantics.content.default}
                        size={geometry.stage}
                        onSelect={(color) => emit({ primaryColor: color })}
                      />,
                    )
                  : settings(
                      <ColorWheel
                        {...wheel}
                        harmony={harmony ?? null}
                        interactionPolicy={interactionPolicy}
                        size={geometry.stage}
                        toneTarget={selectedTone?.accentTarget}
                        value={primaryColor}
                        onChange={(next) =>
                          emit({ primaryColor: next.color, harmony: next.harmony ?? undefined })
                        }
                      />,
                    )}
                <View height={geometry.infoLineHeight} justify="center">
                  {infoLine ? (
                    <Text accessibilityLabel={infoLine} numberOfLines={1} variant="caption">
                      {infoLine}
                    </Text>
                  ) : null}
                </View>
              </View>
              <View gap={geometry.footerGap}>
                <Divider />
                <View height={geometry.footerHeight} justify="center">
                  <ColorHexField
                    disabled={interactionPolicy === 'passive'}
                    value={primaryColor}
                    onChange={(color) => emit({ primaryColor: color })}
                  />
                </View>
              </View>
            </View>
          </Gradient>
        </View>
      ) : (
        <View
          accessibilityLabel="Color picker needs more space"
          testID={testID ? `${testID}-insufficient-space` : undefined}
        />
      )}
    </NativeView>
  );
}

/*** Keeps selection inert for manifest instances that have no value binding to own it. */
function ignoreValueChange() {
  return undefined;
}

/*** Renders the ColorPicker's primary-accent tab choices without inheriting generic panel surfaces. */
function ColorPickerTabSelector({
  activeTab,
  geometry,
  interactionPolicy,
  tabs,
  onChange,
}: {
  readonly activeTab: ColorPickerTab;
  readonly geometry: ReturnType<typeof resolveColorPickerGeometry>;
  readonly tabs: readonly ColorPickerTab[];
  readonly interactionPolicy?: ColorPickerProps['interactionPolicy'];
  readonly onChange: (tab: ColorPickerTab) => void;
}) {
  const { theme } = useZoraTheme();
  return (
    <View
      borderColor={theme.semantics.border.default}
      borderWidth={1}
      direction="row"
      overflow="hidden"
      radius="m"
    >
      {tabs.map((tab) => {
        const selected = tab === activeTab;
        return (
          <Pressable
            accessibilityLabel={`${tab === 'grid' ? 'Grid' : 'Wheel'} color picker tab`}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            disabled={interactionPolicy === 'passive'}
            key={tab}
            style={{ flex: 1 }}
            onPress={() => onChange(tab)}
          >
            <View
              align="center"
              bg={selected ? theme.semantics.action.primary.base : 'transparent'}
              direction="row"
              gap="xs"
              height={geometry.tabHeight - geometry.border * 2}
              justify="center"
              radius="s"
            >
              <Icon
                color={selected ? theme.semantics.action.primary.onSolidText : undefined}
                name={tab === 'grid' ? 'grid' : 'color-palette'}
                size={16 * geometry.scale}
              />
              <Text
                style={selected ? { color: theme.semantics.action.primary.onSolidText } : undefined}
                variant="label"
                weight="medium"
              >
                {tab === 'grid' ? 'Grid' : 'Wheel'}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

/*** Keeps the settings rail identical while the stage changes presentation. */
function PickerRow({
  children,
  geometry,
  tone,
  tones,
  harmony,
  interactionPolicy,
  onToneChange,
  onHarmonyChange,
}: {
  readonly children: React.ReactNode;
  readonly geometry: ReturnType<typeof resolveColorPickerGeometry>;
  readonly tones: readonly ColorToneDefinition[];
  readonly harmony?: ColorHarmony;
  readonly interactionPolicy?: ColorPickerProps['interactionPolicy'];
  readonly tone?: string;
  readonly onHarmonyChange: (harmony?: ColorHarmony) => void;
  readonly onToneChange: (tone?: string) => void;
}) {
  return (
    <View align="flex-start" direction="row" gap={geometry.gap}>
      <View gap={geometry.cardGap} width={geometry.rail}>
        <SettingCard
          geometry={geometry}
          icon="diamond"
          interactionPolicy={interactionPolicy}
          label="Tone"
          onClear={tone ? () => onToneChange(undefined) : undefined}
        >
          <Select
            compact
            interactionPolicy={interactionPolicy}
            options={resolveToneOptions(tones)}
            placeholder="Any tone"
            value={tone}
            onValueChange={onToneChange}
          />
        </SettingCard>
        <SettingCard
          geometry={geometry}
          icon="color-palette"
          interactionPolicy={interactionPolicy}
          label="Harmony"
          onClear={harmony ? () => onHarmonyChange(undefined) : undefined}
        >
          <Select
            compact
            interactionPolicy={interactionPolicy}
            options={COLOR_HARMONY_CATALOG.map((entry) => ({
              label: entry.label,
              value: entry.id,
            }))}
            placeholder="None"
            value={harmony}
            onValueChange={onHarmonyChange}
          />
        </SettingCard>
      </View>
      {children}
    </View>
  );
}

/*** Renders one compact, geometry-owned Tone or Harmony setting control. */
function SettingCard({
  children,
  geometry,
  icon,
  interactionPolicy,
  label,
  onClear,
}: {
  readonly children: React.ReactNode;
  readonly geometry: ReturnType<typeof resolveColorPickerGeometry>;
  readonly icon: 'color-palette' | 'diamond';
  readonly label: string;
  readonly interactionPolicy?: ColorPickerProps['interactionPolicy'];
  readonly onClear?: () => void;
}) {
  return (
    <Card compact minHeight={geometry.cardHeight} padding="s" radius="m" tone="subtle">
      <View align="center" direction="row" gap="xs" justify="space-between">
        <View align="center" direction="row" gap="xs">
          <Icon name={icon} size={20 * geometry.scale} />
          <Text numberOfLines={1} variant="label" weight="medium">
            {label}
          </Text>
        </View>
        {onClear ? (
          <IconButton
            disabled={interactionPolicy === 'passive'}
            iconName="close"
            label={`Clear ${label}`}
            size="s"
            onPress={onClear}
          />
        ) : null}
      </View>
      {children}
    </Card>
  );
}

/*** Renders all 64 deterministic OKLCH candidates without scrolling or virtualisation. */
function ColorGrid({
  palette,
  primaryIndicatorColor,
  selectionBorderColor,
  selected,
  size,
  onSelect,
  disabled = false,
  harmony,
}: {
  readonly palette: readonly HexColor[];
  readonly primaryIndicatorColor: string;
  readonly selected: HexColor;
  readonly selectionBorderColor: string;
  readonly size: number;
  readonly disabled?: boolean;
  readonly harmony?: ColorHarmony;
  readonly onSelect: (color: HexColor) => void;
}) {
  const gap = Math.max(3, Math.round(size / 68));
  const cell = (size - 7 * gap) / 8;
  const harmonyColors = new Set(
    harmony ? generateHarmonyRoleColors(selected, harmony).colors.map((role) => role.hex) : [],
  );
  return (
    <View accessibilityLabel="Color grid" direction="row" gap={gap} width={size} wrap="wrap">
      {palette.map((color) => (
        <Pressable
          accessibilityLabel={`Select ${color}`}
          bg={color}
          borderColor={
            color === selected
              ? selectionBorderColor
              : harmonyColors.has(color)
                ? primaryIndicatorColor
                : 'transparent'
          }
          borderWidth={color === selected ? 3 : harmonyColors.has(color) ? 1 : 0}
          disabled={disabled}
          height={cell}
          key={color}
          radius="s"
          width={cell}
          onPress={() => onSelect(color)}
        />
      ))}
    </View>
  );
}

/*** Samples hue, chroma and lightness deterministically into the 8-by-8 grid. */
function resolvePalette(
  tone: ColorToneDefinition | undefined,
  primaryColor: HexColor,
  harmony: ColorHarmony | undefined,
): readonly HexColor[] {
  const target = tone?.accentTarget;
  const candidates = Array.from({ length: 64 }, (_, index) =>
    resolveOklchColor(
      {
        chroma: target?.chroma ?? 0.08 + (index % 8) * 0.018,
        lightness: target?.lightness ?? 0.35 + Math.floor(index / 8) * 0.065,
      },
      (index * 137.508) % 360,
    ),
  );
  const roleColors = harmony
    ? generateHarmonyRoleColors(primaryColor, harmony).colors.map((role) => role.hex)
    : [];
  return Array.from(new Set([primaryColor, ...roleColors, ...candidates])).slice(0, 64);
}

/*** Preserves every catalog tone identity with a concise human-readable qualifier. */
function resolveToneOptions(tones: readonly ColorToneDefinition[]) {
  const accentCounts = new Map<string, number>();
  for (const tone of tones) {
    const accent = tone.accent.trim().toLocaleLowerCase();
    accentCounts.set(accent, (accentCounts.get(accent) ?? 0) + 1);
  }
  return tones.map((tone) => ({
    label:
      (accentCounts.get(tone.accent.trim().toLocaleLowerCase()) ?? 0) > 1
        ? `${tone.accent} · ${resolveToneQualifier(tone)}`
        : tone.accent,
    value: tone.id,
  }));
}

/*** Converts the consumer-owned catalog identity into its concise display qualifier. */
function resolveToneQualifier(tone: ColorToneDefinition) {
  const normalizedAccent = tone.accent.trim().toLocaleLowerCase().replaceAll(' ', '-');
  const qualifier = tone.id
    .replace(new RegExp(`^${escapeRegExp(normalizedAccent)}-on-`, 'i'), '')
    .replaceAll('-', ' ');
  return qualifier.replace(/\b\w/g, (character) => character.toLocaleUpperCase());
}

/*** Escapes a catalog-derived literal before it is used to remove an ID prefix. */
function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/*** Rejects empty and legacy tab configurations before they render focusable controls. */
function resolveEnabledTabs(tabs: readonly ColorPickerTab[]) {
  if (tabs.length === 0) throw new Error('ColorPicker requires at least one tab.');
  if (tabs.some((tab) => !isColorPickerTab(tab)))
    throw new Error('ColorPicker supports only Grid and Wheel tabs.');
  return tabs;
}

/*** Narrows a Surface tab value to the new ColorPicker vocabulary. */
function isColorPickerTab(value: string): value is ColorPickerTab {
  return value === 'grid' || value === 'wheel';
}
