import React from 'react';
import { Platform, Text as ReactNativeText, type TextStyle } from 'react-native';

import { resolveResponsive } from '@ankhorage/surface/resolve-responsive';
import { useResponsiveRuntime } from '@ankhorage/surface/use-responsive-runtime';

import type { HeadingProps } from '../../../../types/heading';
import { View } from '../../../layout/adapters/inbound/View';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { useZoraThemeRecipe } from '../../../theme/composition/useZoraThemeRecipe';
import { headingThemeRecipeMeta } from '../../utils/headingThemeRecipeMeta';
import { resolveHeadingRecipe } from '../../utils/resolveHeadingRecipe';
import { resolveHeadingSizeFromLevel } from '../../utils/resolveHeadingSizeFromLevel';
import { resolveHeadingThemeRecipe } from '../../utils/resolveHeadingThemeRecipe';
import { resolveWebTextStyle } from '../../utils/resolveWebTextStyle';

import { HeadingSegmentContext } from './HeadingSegmentContext';

/***
 * Structured title primitive for accessible page, section, and card headings.
 *
 * `Heading` gives consumers a ZORA-owned title API with semantic levels,
 * responsive sizes, and theme-aware emphasis while preserving header semantics.
 * `Text` and `Link` children format parts of one heading; they inherit its
 * typography and override only what they set. Line breaks in the content are kept.
 *
 */
export const Heading = withZoraThemeScope(HeadingInner);

const headingLayoutStyle: TextStyle = {
  flexShrink: 1,
  maxWidth: '100%',
  minWidth: 0,
  ...(Platform.OS === 'web'
    ? {
        overflowWrap: 'break-word',
        whiteSpace: 'pre-line',
        wordBreak: 'normal',
      }
    : null),
};

const reactNativeWebDefaultFontFamily =
  '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif';

function resolveHeadingContent({
  children,
  text,
  i18nKey,
}: Pick<HeadingProps, 'children' | 'i18nKey' | 'text'>) {
  if (children !== undefined) return children;
  if (text !== undefined) return text;
  if (i18nKey === undefined || i18nKey === '') return null;
  return i18nKey;
}

function HeadingInner({
  themeId: _themeId,
  mode: _mode,
  children,
  text,
  i18nKey,
  level = 2,
  size,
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
  nativeID,
  selectionDecoration,
  testID,
  interactionPolicy: _interactionPolicy,
}: HeadingProps) {
  const { theme } = useZoraTheme();
  const { breakpoint } = useResponsiveRuntime();
  const themeRecipe = resolveHeadingThemeRecipe(useZoraThemeRecipe(headingThemeRecipeMeta));
  const content = resolveHeadingContent({ children, text, i18nKey });
  const resolvedSize =
    resolveResponsive(size ?? themeRecipe.size, breakpoint) ?? resolveHeadingSizeFromLevel(level);
  const resolvedAlign = resolveResponsive(align ?? themeRecipe.align, breakpoint);
  const resolvedWeight = resolveResponsive(weight ?? themeRecipe.weight, breakpoint);

  if (content === null) return null;

  const headingStyle = resolveHeadingRecipe(theme, {
    align: resolvedAlign,
    italic: italic ?? themeRecipe.italic ?? false,
    level,
    size: resolvedSize,
    color: color ?? themeRecipe.color,
    emphasis: emphasis ?? themeRecipe.emphasis,
    weight: resolvedWeight,
  });

  const rendered =
    Platform.OS === 'web' ? (
      React.createElement(
        `h${level}`,
        {
          'aria-label': accessibilityLabel,
          'data-testid': testID,
          id: nativeID,
          style: {
            fontFamily: reactNativeWebDefaultFontFamily,
            margin: 0,
            ...resolveWebTextStyle([headingLayoutStyle, headingStyle, style]),
            whiteSpace: 'pre-line',
          },
          title: accessibilityHint,
        },
        <HeadingSegmentContext.Provider value={headingStyle}>
          {content}
        </HeadingSegmentContext.Provider>,
      )
    ) : (
      <ReactNativeText
        accessibilityHint={accessibilityHint}
        accessibilityLabel={accessibilityLabel}
        accessibilityRole={accessibilityRole ?? 'header'}
        ellipsizeMode={ellipsizeMode}
        nativeID={nativeID}
        numberOfLines={numberOfLines}
        selectable={selectable}
        style={[headingLayoutStyle, headingStyle, style]}
        testID={testID}
      >
        <HeadingSegmentContext.Provider value={headingStyle}>
          {content}
        </HeadingSegmentContext.Provider>
      </ReactNativeText>
    );

  return selectionDecoration === undefined ? (
    rendered
  ) : (
    <View selectionDecoration={selectionDecoration}>{rendered}</View>
  );
}
