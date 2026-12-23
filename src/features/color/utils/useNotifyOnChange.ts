import React from 'react';

/***
 * Reports a value once per change. Owners may pass a new callback on every render, as manifest
 * event wrapping does, so callback identity alone never repeats a notification.
 */
export function useNotifyOnChange<T>(value: T | undefined, notify?: (value: T) => void): void {
  const notified = React.useRef<T>(undefined);
  React.useEffect(() => {
    if (value === undefined) {
      notified.current = undefined;
      return;
    }
    if (!notify || Object.is(notified.current, value)) return;
    notified.current = value;
    notify(value);
  }, [value, notify]);
}
