import React from 'react';
import { Linking } from 'react-native';

import { Pressable } from '@ankhorage/surface/pressable';

import type { LinkProps } from '../../../../types/link';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';

import { LinkContent } from './LinkContent';

/*** Renders a platform link and delegates internal navigation to the host press handler. */
export const Link = withZoraThemeScope(LinkInner);

/*** Connects native link activation to an app-owned route handler or the platform URL boundary. */
function LinkInner(props: LinkProps) {
  const {
    children,
    href,
    target,
    download = false,
    downloadFilename,
    disabled = false,
    interactionPolicy,
    accessibilityLabel,
    onPress,
    leading,
    trailing,
  } = props;
  const handlePress = React.useCallback(() => {
    const event = { download, downloadFilename, href, target };
    if (onPress !== undefined) {
      onPress(event);
      return;
    }

    void Linking.openURL(href);
  }, [download, downloadFilename, href, onPress, target]);

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="link"
      disabled={disabled}
      interactionPolicy={interactionPolicy}
      onPress={handlePress}
    >
      <LinkContent
        color={props.color}
        leading={leading}
        trailing={trailing}
        variant={props.variant}
        weight={props.weight}
      >
        {children}
      </LinkContent>
    </Pressable>
  );
}
