import type React from 'react';

export { ColorWheelPointerProxy } from './ColorWheelPointerProxy.native';

export interface ColorWheelPointerProxyProps {
  readonly children: React.ReactNode;
  readonly disabled: boolean;
  readonly height: number;
  readonly width: number;
  readonly renderedSize?: number;
  readonly onChange: (x: number, y: number) => void;
}
