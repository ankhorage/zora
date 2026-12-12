import type { ReactNode } from 'react';

type VisibleChildren = Exclude<ReactNode, boolean | null | undefined>;

/*** Narrow children to content Surface accepts without an explicit accessible name. */
function hasVisibleChildren(children: ReactNode): children is VisibleChildren {
  return children !== null && children !== undefined && typeof children !== 'boolean';
}

/*** Resolve the children and accessible-name props required by Surface's Button contract. */
export function resolveSurfaceButtonName(
  children: ReactNode,
  accessibilityLabel: string | undefined,
):
  | { readonly children: VisibleChildren; readonly accessibilityLabel?: string }
  | { readonly children: ReactNode; readonly accessibilityLabel: string } {
  if (accessibilityLabel !== undefined) return { children, accessibilityLabel };
  if (hasVisibleChildren(children)) return { children };
  return { children, accessibilityLabel: '' };
}
