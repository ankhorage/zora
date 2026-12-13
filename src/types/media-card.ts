import type React from 'react';
import type { ImageSourcePropType } from 'react-native';

import type { ZoraBaseProps } from './base';
import type { ZoraCardTone } from './card';

interface MediaCardWithImageSource {
  imageSource: ImageSourcePropType;
  image?: never;
  imageLabel?: string;
}

interface MediaCardWithImageSlot {
  image: React.ReactNode;
  imageLabel?: never;
  imageSource?: never;
}

interface MediaCardWithoutImage {
  image?: never;
  imageLabel?: never;
  imageSource?: never;
}

export type MediaCardImageProps =
  MediaCardWithImageSlot | MediaCardWithImageSource | MediaCardWithoutImage;

interface MediaCardBaseProps extends ZoraBaseProps {
  title: React.ReactNode;
  actions?: React.ReactNode;
  badges?: React.ReactNode;
  children?: React.ReactNode;
  compact?: boolean;
  description?: React.ReactNode;
  eyebrow?: React.ReactNode;
  footer?: React.ReactNode;
  imageAspectRatio?: number;
  tone?: ZoraCardTone;
  onPress?: () => void;
}

export type MediaCardProps = MediaCardBaseProps & MediaCardImageProps;
