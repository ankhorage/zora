import React from 'react';

/*** Keep one virtualized roving-focus target and the mounted nodes that can receive it. */
export function useRovingFocusState<TNode extends { focus: () => void }>() {
  const [focusedId, setFocusedId] = React.useState<null | string>(null);
  const focusedRef = React.useRef<null | string>(null);
  const pendingFocusRef = React.useRef<null | string>(null);
  const nodeRefs = React.useRef(new Map<string, TNode>());
  return { focusedId, focusedRef, nodeRefs, pendingFocusRef, setFocusedId };
}
