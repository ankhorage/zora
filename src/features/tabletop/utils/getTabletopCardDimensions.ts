import type { TabletopCardSize } from '../../../types/tabletop';

interface TabletopCardDimensions {
  readonly height: number;
  readonly radius: number;
  readonly rankFontSize: number;
  readonly suitFontSize: number;
  readonly width: number;
}

const cardDimensions: Readonly<Record<TabletopCardSize, TabletopCardDimensions>> = {
  large: {
    height: 80,
    radius: 8,
    rankFontSize: 20,
    suitFontSize: 16,
    width: 56,
  },
  medium: {
    height: 56,
    radius: 6,
    rankFontSize: 15,
    suitFontSize: 12,
    width: 40,
  },
  small: {
    height: 40,
    radius: 5,
    rankFontSize: 11,
    suitFontSize: 9,
    width: 28,
  },
};

/*** Returns the published dimensions for a tabletop card size. */
export function getTabletopCardDimensions(size: TabletopCardSize): TabletopCardDimensions {
  switch (size) {
    case 'small':
      return cardDimensions.small;
    case 'large':
      return cardDimensions.large;
    case 'medium':
      return cardDimensions.medium;
  }
}
