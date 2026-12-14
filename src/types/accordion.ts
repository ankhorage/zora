import type React from 'react';

import type {
  AccordionMode,
  ButtonIconSpec,
  AccordionItemProps as SurfaceAccordionItemProps,
  AccordionMultipleProps as SurfaceAccordionMultipleProps,
  AccordionSingleProps as SurfaceAccordionSingleProps,
} from '@ankhorage/surface';

import type { ZoraBaseProps } from './base';

export type { AccordionMode } from '@ankhorage/surface';

export type AccordionSingleProps = ZoraBaseProps &
  Omit<SurfaceAccordionSingleProps, 'children'> & {
    children?: React.ReactNode;
  };

export type AccordionMultipleProps = ZoraBaseProps &
  Omit<SurfaceAccordionMultipleProps, 'children'> & {
    children?: React.ReactNode;
  };

export type AccordionProps = AccordionMultipleProps | AccordionSingleProps;

export type AccordionItemProps = ZoraBaseProps &
  Omit<SurfaceAccordionItemProps, 'children'> & {
    title: React.ReactNode;
    actions?: React.ReactNode;
    children?: React.ReactNode;
    description?: React.ReactNode;
    icon?: ButtonIconSpec;
  };

export interface AccordionPresentationContextValue {
  mode: AccordionMode;
  openValues: readonly string[];
}
