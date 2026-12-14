import type { ZoraBaseProps } from './base';

export interface MissingElementProps extends ZoraBaseProps {
  reason: string;
  requestedCapability: string;
  evidenceId?: string;
  minimumHeight?: number;
  minimumWidth?: number;
}
