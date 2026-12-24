import { resolveSurfaceColor } from '@ankhorage/surface/theme';

import type { RatingProps } from '../../../../types/rating';
import { Icon } from '../../../icon/public';
import { resolveIconSize } from '../../../icon/utils/resolveIconSize';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { resolveRatingSegments } from '../../utils/resolveRatingSegments';

/*** Displays a read-only star rating with optional half steps. */
export const Rating = withZoraThemeScope(RatingInner);

/*** Resolves rating visuals from the active ZORA theme. */
function RatingInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy: _interactionPolicy,
  testID,
  value,
  max = 5,
  color = 'warning',
  size = 'm',
}: RatingProps) {
  const { theme } = useZoraTheme();
  const role = resolveSurfaceColor(theme, color);
  const segments = resolveRatingSegments({ value, max });
  const iconSize = resolveIconSize(size);

  return (
    <View align="center" direction="row" gap="xxs" testID={testID} wrap="nowrap">
      {segments.map((segment, index) => {
        const name =
          segment === 'full' ? 'star' : segment === 'half' ? 'star-half' : 'star-outline';
        const segmentColor = segment === 'empty' ? theme.semantics.content.muted : role.base;
        return (
          <Icon color={segmentColor} key={`${index}-${segment}`} name={name} size={iconSize} />
        );
      })}
    </View>
  );
}
