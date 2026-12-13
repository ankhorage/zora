import React from 'react';

/*** Resolve a stable native virtualization key from a manifest child or its position. */
export function getListItemKey(item: React.ReactNode, index: number): string {
  return React.isValidElement(item) && item.key !== null ? String(item.key) : String(index);
}
