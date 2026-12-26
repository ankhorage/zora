import React from 'react';

import type { LinkProps } from '../../../../types/link';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';

import { LinkContent } from './LinkContent';

/*** Renders a semantic browser anchor for internal navigation, external URLs, and downloads. */
export const Link = withZoraThemeScope(LinkInner);

/*** Connects the web anchor to host press handling without replacing browser navigation semantics. */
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
  const inactive = disabled || interactionPolicy === 'passive';
  const handleClick = React.useCallback(
    (event: { preventDefault: () => void }) => {
      if (inactive) {
        event.preventDefault();
        return;
      }

      onPress?.({ download, downloadFilename, href, target });
    },
    [download, downloadFilename, href, inactive, onPress, target],
  );

  return React.createElement(
    'a',
    {
      'aria-disabled': inactive || undefined,
      'aria-label': accessibilityLabel,
      download: download ? (downloadFilename ?? true) : undefined,
      href,
      onClick: handleClick,
      rel: target === '_blank' ? 'noopener noreferrer' : undefined,
      tabIndex: inactive ? -1 : undefined,
      target,
    },
    <LinkContent
      color={props.color}
      leading={leading}
      trailing={trailing}
      variant={props.variant}
      weight={props.weight}
    >
      {children}
    </LinkContent>,
  );
}
