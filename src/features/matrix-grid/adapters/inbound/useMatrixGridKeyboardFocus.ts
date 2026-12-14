import React from 'react';

import { useRovingFocusState } from '../../../accessibility/utils/useRovingFocusState';
import type { MatrixGridSparseIndex } from '../../application/createMatrixGridSparseIndex';
import { getMatrixGridNextFocusId } from '../../application/getMatrixGridNextFocusId';

/*** Keep one roving focus target and restore it after GridView virtualizes a sparse cell. */
export function useMatrixGridKeyboardFocus(
  index: MatrixGridSparseIndex,
  disabled: boolean,
  visibleIds: readonly string[],
  isNavigable: (id: string) => boolean,
  onNavigate: (targetId: string, originId: string, shiftKey: boolean) => void,
) {
  const {
    focusedId,
    focusedRef,
    nodeRefs: cellRefs,
    pendingFocusRef,
    setFocusedId,
  } = useRovingFocusState<FocusableCell>();
  const visibleIdSet = React.useMemo(() => new Set(visibleIds), [visibleIds]);
  const tabStopId =
    focusedId !== null && visibleIdSet.has(focusedId) && isNavigable(focusedId)
      ? focusedId
      : visibleIds.find((id) => index.positionById.has(id) && isNavigable(id));

  React.useEffect(() => {
    if (focusedRef.current !== null && !isNavigable(focusedRef.current)) {
      focusedRef.current = null;
      setFocusedId(null);
    }
    if (pendingFocusRef.current !== null && !isNavigable(pendingFocusRef.current)) {
      pendingFocusRef.current = null;
    }
  }, [focusedRef, isNavigable, pendingFocusRef, setFocusedId]);

  const onFocus = React.useCallback(
    (id: string) => {
      pendingFocusRef.current = null;
      focusedRef.current = id;
      setFocusedId(id);
    },
    [focusedRef, pendingFocusRef, setFocusedId],
  );

  const registerCell = React.useCallback(
    (id: string, node: FocusableCell | null) => {
      if (node === null) {
        cellRefs.current.delete(id);
        return;
      }
      cellRefs.current.set(id, node);
      if (pendingFocusRef.current === id) {
        pendingFocusRef.current = null;
        node.focus();
      }
    },
    [cellRefs, pendingFocusRef],
  );

  const onKeyDown = React.useCallback(
    (id: string, key: string, shiftKey: boolean): boolean => {
      if (disabled || !['ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowUp'].includes(key)) {
        return false;
      }
      const originId = focusedRef.current ?? id;
      const nextId = resolveNextNavigableId(index, originId, key, isNavigable);
      if (nextId === null || nextId === originId) return true;

      focusedRef.current = nextId;
      pendingFocusRef.current = nextId;
      setFocusedId(nextId);
      onNavigate(nextId, originId, shiftKey);

      const mounted = cellRefs.current.get(nextId);
      if (mounted) {
        pendingFocusRef.current = null;
        mounted.focus();
      }
      return true;
    },
    [cellRefs, disabled, focusedRef, index, isNavigable, onNavigate, pendingFocusRef, setFocusedId],
  );

  return { focusedId, onFocus, onKeyDown, registerCell, tabStopId };
}

/*** Skip protected sparse cells while retaining the nearest deterministic directional navigation. */
function resolveNextNavigableId(
  index: MatrixGridSparseIndex,
  originId: string,
  key: string,
  isNavigable: (id: string) => boolean,
): null | string {
  let candidate = getMatrixGridNextFocusId(index, originId, key);
  while (candidate !== null && candidate !== originId && !isNavigable(candidate)) {
    const nextCandidate = getMatrixGridNextFocusId(index, candidate, key);
    if (nextCandidate === candidate) return originId;
    candidate = nextCandidate;
  }
  return candidate;
}

interface FocusableCell {
  focus: () => void;
}
