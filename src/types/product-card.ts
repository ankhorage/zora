import type { ZoraBaseProps } from './base';

export interface ProductCardProps extends ZoraBaseProps {
  title: string;
  badges?: readonly string[];
  brand?: string;
  currency?: string;
  description?: string;
  imageAlt?: string;
  imageUrl?: string;
  meta?: readonly {
    label: string;
    value: string;
  }[];
  price?: string;
  primaryActionLabel?: string;
  secondaryActionLabel?: string;
  subtitle?: string;
  vendor?: string;
  onPress?: () => void;
  onPrimaryAction?: () => void;
  onSecondaryAction?: () => void;
}
