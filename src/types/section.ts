import type React from 'react';

import type { ZoraBaseProps } from './base';

export interface SectionHeaderProps extends ZoraBaseProps {
  title: React.ReactNode;
  actions?: React.ReactNode;
  description?: React.ReactNode;
  eyebrow?: React.ReactNode;
}

export interface ScreenSectionProps extends ZoraBaseProps {
  actions?: React.ReactNode;
  children?: React.ReactNode;
  description?: React.ReactNode;
  title?: React.ReactNode;
}
