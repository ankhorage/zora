import React from 'react';
import type { TextStyle } from 'react-native';

import type { LinkProps } from '../../../../types/link';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraThemeRecipe } from '../../../theme/composition/useZoraThemeRecipe';
import { Text } from '../../../typography/public';
import { resolveTextThemeRecipe } from '../../../typography/utils/resolveTextThemeRecipe';
import { linkThemeRecipeMeta } from '../../utils/linkThemeRecipeMeta';

const linkTextStyle: TextStyle = { textDecorationLine: 'underline' };

/*** Renders a semantic browser anchor for internal navigation, external URLs, and downloads. */
export const Link = withZoraThemeScope(LinkInner);

/*** Connects the web anchor to host press handling without replacing browser navigation semantics. */
function LinkInner({
  themeId: _themeId,
  mode: _mode,
  children,
  href,
  target,
  download = false,
  disabled = false,
  interactionPolicy,
  color,
  variant,
  weight,
  accessibilityLabel,
  onPress,
}: LinkProps) {
  const themeRecipe = resolveTextThemeRecipe(useZoraThemeRecipe(linkThemeRecipeMeta));
  const inactive = disabled || interactionPolicy === 'passive';
  const handleClick = React.useCallback(
    (event: { preventDefault: () => void }) => {
      if (inactive) {
        event.preventDefault();
        return;
      }

      onPress?.({ download, href, target });
    },
    [download, href, inactive, onPress, target],
  );

  return React.createElement(
    'a',
    {
      'aria-disabled': inactive || undefined,
      'aria-label': accessibilityLabel,
      download: download || undefined,
      href,
      onClick: handleClick,
      rel: target === '_blank' ? 'noopener noreferrer' : undefined,
      tabIndex: inactive ? -1 : undefined,
      target,
    },
    <Text
      color={color ?? themeRecipe.color ?? 'primary'}
      style={linkTextStyle}
      variant={variant ?? themeRecipe.variant}
      weight={weight ?? themeRecipe.weight}
    >
      {children}
    </Text>,
  );
}
