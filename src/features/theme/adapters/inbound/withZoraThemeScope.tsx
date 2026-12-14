import React from 'react';

import type { ZoraBaseProps } from '../../../../types/base';

import { ZoraThemeScope } from './ZoraThemeScope';

/*** Applies optional theme and polarity overrides to any ZORA component. */
export function withZoraThemeScope<P extends ZoraBaseProps>(
  Component: (props: P) => null | React.ReactElement,
): (props: P) => null | React.ReactElement {
  const Wrapped = (props: P) => {
    const componentProps = { ...props };
    delete componentProps.themeId;
    delete componentProps.mode;
    delete componentProps.inverted;
    if (props.mode === undefined && props.themeId === undefined && props.inverted === undefined) {
      return React.createElement(Component, componentProps);
    }

    return (
      <ZoraThemeScope inverted={props.inverted} mode={props.mode} themeId={props.themeId}>
        {React.createElement(Component, componentProps)}
      </ZoraThemeScope>
    );
  };

  const name =
    (Component as { displayName?: string }).displayName ?? (Component.name || 'Component');
  (Wrapped as { displayName?: string }).displayName = `withZoraThemeScope(${name})`;

  return Wrapped;
}
