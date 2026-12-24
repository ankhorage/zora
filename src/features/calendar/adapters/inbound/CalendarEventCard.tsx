import type { CalendarEventPresentation } from '../../../../types/calendar';
import type { TemporalEvent } from '../../../../types/temporal';
import { Badge } from '../../../badge/public';
import { Image } from '../../../image/public';
import { View } from '../../../layout/public';
import { Text } from '../../../typography/public';
import { resolveCalendarEventPresentation } from '../../application/resolveCalendarEventPresentation';

/** Renders one Calendar event inside its TimeGrid-assigned interval without changing its geometry. */
export function CalendarEventCard({
  condensed,
  event,
  intervalId,
  presentation: configuredPresentation,
  testID,
  view,
}: {
  /** Short intervals show media beside the title so the title stays visible. */
  readonly condensed: boolean;
  readonly event: TemporalEvent;
  readonly intervalId: string;
  readonly presentation: CalendarEventPresentation | undefined;
  readonly testID: string | undefined;
  readonly view: 'day' | 'week';
}) {
  const presentation = resolveCalendarEventPresentation(event, configuredPresentation);
  const leadingImage = condensed ? undefined : presentation.leadingImage;
  const thumbnail = condensed
    ? (presentation.thumbnail ?? presentation.leadingImage)
    : presentation.thumbnail;
  return (
    <View
      bg="subtle"
      borderColor="primary"
      borderWidth={1}
      gap="xxs"
      overflow="hidden"
      p="xs"
      radius="s"
    >
      {leadingImage ? (
        <Image
          accessibilityLabel={presentation.title}
          aspectRatio={2}
          source={leadingImage}
          testID={withTestId(testID, `${view}-leading-image-${intervalId}`)}
          width="100%"
        />
      ) : null}
      <View align="center" direction="row" gap="xxs">
        {thumbnail ? (
          <Image
            accessibilityLabel={presentation.title}
            aspectRatio={1}
            source={thumbnail}
            testID={withTestId(testID, `${view}-thumbnail-${intervalId}`)}
            width={24}
          />
        ) : null}
        <View flex={1}>
          <Text numberOfLines={1} variant="caption" weight="semiBold">
            {presentation.title}
          </Text>
        </View>
        {presentation.status ? <Badge size="s">{presentation.status}</Badge> : null}
      </View>
    </View>
  );
}

/** Resolves a test identifier suffix only when a test root is provided. */
function withTestId(testID: string | undefined, suffix: string): string | undefined {
  return testID === undefined ? undefined : `${testID}-${suffix}`;
}
