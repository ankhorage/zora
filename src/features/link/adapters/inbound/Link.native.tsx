import { Pressable } from '@ankhorage/surface/pressable';
import React from 'react';
import { Linking, type TextStyle } from 'react-native';

import type { LinkProps } from '../../../../types/link';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraThemeRecipe } from '../../../theme/composition/useZoraThemeRecipe';
import { Text } from '../../../typography/public';
import { resolveTextThemeRecipe } from '../../../typography/utils/resolveTextThemeRecipe';
import { linkThemeRecipeMeta } from '../../utils/linkThemeRecipeMeta';

const linkTextStyle: TextStyle = { textDecorationLine: 'underline' };

/*** Renders a platform link and delegates internal navigation to the host press handler. */
export const Link = withZoraThemeScope(LinkInner);

/*** Connects native link activation to an app-owned route handler or the platform URL boundary. */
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
  const handlePress = React.useCallback(() => {
    const event = { download, href, target };
    if (onPress !== undefined) {
      onPress(event);
      return;
    }

    void Linking.openURL(href);
  }, [download, href, onPress, target]);

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="link"
      disabled={disabled}
      interactionPolicy={interactionPolicy}
      onPress={handlePress}
    >
      <Text
        color={color ?? themeRecipe.color ?? 'primary'}
        style={linkTextStyle}
        variant={variant ?? themeRecipe.variant}
        weight={weight ?? themeRecipe.weight}
      >
        {children}
      </Text>
    </Pressable>
  );
}
