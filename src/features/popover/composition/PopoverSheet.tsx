import React from 'react';
import { useWindowDimensions } from 'react-native';

import { BottomSheetScrollView, useBottomSheet } from '../../bottom-sheet/public';

import { PopoverSheetContext } from './PopoverSheetContext';

// Leaves the status bar and part of the backdrop reachable above a sheet with long content.
const SHEET_MAX_HEIGHT_RATIO = 0.85;

/***
 * Holds the shared bottom-sheet host while mounted. Unmounting releases the sheet without reporting
 * a dismissal, so only the user's own gestures call `onDismiss`.
 */
export function PopoverSheet({ children, onDismiss }: PopoverSheetProps) {
  const { dismiss, present } = useBottomSheet();
  const { height: viewportHeight } = useWindowDimensions();
  const maxHeight = Math.round(viewportHeight * SHEET_MAX_HEIGHT_RATIO);
  const mounted = React.useRef(false);
  const dismissed = React.useRef(false);
  const onDismissRef = React.useRef(onDismiss);

  React.useEffect(() => {
    onDismissRef.current = onDismiss;
  });

  React.useEffect(() => {
    mounted.current = true;
    dismissed.current = false;
    return () => {
      mounted.current = false;
      dismiss();
    };
  }, [dismiss]);

  React.useEffect(() => {
    if (dismissed.current) return;
    present({
      contentMode: 'direct',
      maxDynamicContentSize: maxHeight,
      content: (
        <BottomSheetScrollView
          automaticallyAdjustKeyboardInsets
          keyboardShouldPersistTaps="handled"
          style={{ maxHeight }}
        >
          <PopoverSheetContext value>{children}</PopoverSheetContext>
        </BottomSheetScrollView>
      ),
      onDismiss: () => {
        if (!mounted.current) return;
        dismissed.current = true;
        onDismissRef.current();
      },
    });
  }, [children, maxHeight, present]);

  return null;
}

interface PopoverSheetProps {
  readonly children: React.ReactNode;
  readonly onDismiss: () => void;
}
