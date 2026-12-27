import React from 'react';
import { Platform, Text as ReactNativeText, type TextStyle } from 'react-native';

import { resolveResponsive } from '@ankhorage/surface/resolve-responsive';
import { useResponsiveRuntime } from '@ankhorage/surface/use-responsive-runtime';

import type { TextProps } from '../../../../types/text';
import { View } from '../../../layout/adapters/inbound/View';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { useZoraThemeRecipe } from '../../../theme/composition/useZoraThemeRecipe';
import { resolveHeadingSegmentStyle } from '../../utils/resolveHeadingSegmentStyle';
import { resolveTextStyle } from '../../utils/resolveTextStyle';
import { resolveTextThemeRecipe } from '../../utils/resolveTextThemeRecipe';
import { resolveWebTextStyle } from '../../utils/resolveWebTextStyle';
import { textThemeRecipeMeta } from '../../utils/textThemeRecipeMeta';

import { HeadingSegmentContext } from './HeadingSegmentContext';
/***
 * Structured copy primitive for theme-aware app text.
 *
 * `Text` owns normal body, caption, label, code, and supporting-copy variants so
 * consumers do not need to import lower-level Surface typography directly.
 * Inside a `Heading` it is an inline segment which inherits the heading typography
 * and overrides only the typography props set on it.
 *
 */
export const Text = withZoraThemeScope(TextInner);

const textLayoutStyle: TextStyle = {
  flexShrink: 1,
  maxWidth: '100%',
  minWidth: 0,
  ...(Platform.OS === 'web'
    ? {
        overflowWrap: 'break-word',
        whiteSpace: 'normal',
        wordBreak: 'normal',
      }
    : null),
};

function resolveTextContent({
  children,
  text,
  i18nKey,
}: {
  children: TextProps['children'];
  i18nKey: TextProps['i18nKey'];
  text: TextProps['text'];
}): React.ReactNode {
  if (children !== undefined) return children;
  if (text !== undefined) return text;
  if (i18nKey === undefined || i18nKey === '') return null;
  return i18nKey;
}

function TextInner({
  themeId: _themeId,
  mode: _mode,
  children,
  text,
  i18nKey,
  variant,
  color,
  emphasis,
  align,
  weight,
  italic,
  numberOfLines,
  ellipsizeMode,
  selectable,
  style,
  accessibilityLabel,
  accessibilityHint,
  accessibilityRole,
  accessibilityLiveRegion,
  nativeID,
  selectionDecoration,
  testID,
  interactionPolicy: _interactionPolicy,
}: TextProps) {
  const { theme } = useZoraTheme();
  const { breakpoint } = useResponsiveRuntime();
  const themeRecipe = resolveTextThemeRecipe(useZoraThemeRecipe(textThemeRecipeMeta));
  const content = resolveTextContent({ children, text, i18nKey });
  const headingStyle = React.useContext(HeadingSegmentContext);
  const resolvedVariant = resolveResponsive(variant ?? themeRecipe.variant, breakpoint) ?? 'body';
  const resolvedStyle = resolveTextStyle({
    theme,
    breakpoint,
    variant: resolvedVariant,
    color: color ?? themeRecipe.color,
    emphasis: emphasis ?? themeRecipe.emphasis,
    align: align ?? themeRecipe.align,
    weight: weight ?? themeRecipe.weight,
    italic: italic ?? themeRecipe.italic ?? false,
  });

  if (content === null || content === undefined) return null;

  // A heading segment is inline text: block layout and the View-based decoration do not apply.
  const segmentStyle =
    headingStyle === null
      ? null
      : resolveHeadingSegmentStyle({
          theme,
          breakpoint,
          headingStyle,
          variant,
          color,
          emphasis,
          weight,
          italic,
        });

  if (headingStyle !== null && Platform.OS === 'web')
    return (
      <span
        aria-label={accessibilityLabel}
        data-testid={testID}
        id={nativeID}
        role={accessibilityRole}
        style={resolveWebTextStyle([segmentStyle, style])}
        title={accessibilityHint}
      >
        {content}
      </span>
    );

  const rendered = (
    <ReactNativeText
      accessibilityHint={accessibilityHint}
      accessibilityLabel={accessibilityLabel}
      accessibilityLiveRegion={accessibilityLiveRegion}
      accessibilityRole={accessibilityRole}
      ellipsizeMode={ellipsizeMode}
      nativeID={nativeID}
      numberOfLines={numberOfLines}
      selectable={selectable}
      style={
        segmentStyle === null ? [textLayoutStyle, resolvedStyle, style] : [segmentStyle, style]
      }
      testID={testID}
    >
      {content}
    </ReactNativeText>
  );

  return selectionDecoration === undefined || headingStyle !== null ? (
    rendered
  ) : (
    <View selectionDecoration={selectionDecoration}>{rendered}</View>
  );
}
