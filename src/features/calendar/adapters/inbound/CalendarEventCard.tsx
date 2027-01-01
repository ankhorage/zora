import type { CalendarEventPresentation } from '../../../../types/calendar';
import type { TemporalEvent } from '../../../../types/temporal';
import { Badge } from '../../../badge/public';
import { Icon } from '../../../icon/public';
import { Image } from '../../../image/public';
import { View } from '../../../layout/public';
import { readZoraColorValue } from '../../../theme/utils/readZoraColorValue';
import { Text } from '../../../typography/public';
import { resolveCalendarEventPresentation } from '../../application/resolveCalendarEventPresentation';

/** Renders one Calendar event inside its TimeGrid-assigned interval without changing its geometry. */
// Deliberately not composed from Card: the event must clip to its absolute TimeGrid interval with a
// primary border, subtle background and xxs/xs padding. Card only offers Surface variants (default
// border, raised shadow) and applies theme recipe padding/radius plus content wrappers, which would
// change that geometry.
export function CalendarEventCard({
  condensed,
  event,
  intervalId,
  narrow = false,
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
  /** Narrow lanes show the title alone, without media or status. */
  readonly narrow?: boolean;
}) {
  const presentation = resolveCalendarEventPresentation(event, configuredPresentation);
  const leadingImage = condensed ? undefined : presentation.leadingImage;
  const thumbnail = condensed
    ? (presentation.thumbnail ?? presentation.leadingImage)
    : presentation.thumbnail;
  const providerIcon = resolvePresentationValueEntry(
    presentation.provider,
    configuredPresentation?.providerIcons,
  );
  const providerLabel =
    resolvePresentationValueLabel(presentation.provider, configuredPresentation?.providerLabels) ??
    presentation.provider;
  const statusLabel =
    resolvePresentationValueLabel(presentation.status, configuredPresentation?.statusLabels) ??
    presentation.status;
  const statusColor = readZoraColorValue(
    resolvePresentationValueEntry(presentation.status, configuredPresentation?.statusColors),
  );
  if (narrow)
    return (
      <View bg="subtle" borderColor="primary" borderWidth={1} overflow="hidden" p="xxs" radius="s">
        <Text numberOfLines={condensed ? 1 : 2} variant="caption" weight="semiBold">
          {presentation.title}
        </Text>
      </View>
    );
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
      <View align="center" direction="row" gap="xs">
        {providerIcon ? (
          <View accessible accessibilityLabel={providerLabel} accessibilityRole="image">
            <Icon {...providerIcon} />
          </View>
        ) : null}
        <View flex={1}>
          <Text numberOfLines={1} variant="caption" weight="semiBold">
            {presentation.title}
          </Text>
        </View>
      </View>
      {statusLabel || thumbnail ? (
        <View align="center" direction="row" gap="xs">
          {statusLabel ? (
            <Badge color={statusColor} size="s">
              {statusLabel}
            </Badge>
          ) : null}
          {thumbnail ? (
            <Image
              accessibilityLabel={presentation.title}
              aspectRatio={1}
              source={thumbnail}
              testID={withTestId(testID, `${view}-thumbnail-${intervalId}`)}
              width={condensed ? 24 : 56}
            />
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

/*** Reads a closed presentation map only for scalar event values. */
function resolvePresentationValueEntry<TEntry>(
  value: unknown,
  entries: Readonly<Record<string, TEntry>> | undefined,
): TEntry | undefined {
  if (entries === undefined) return undefined;
  if (typeof value !== 'string' && typeof value !== 'number' && typeof value !== 'boolean')
    return undefined;
  return Object.getOwnPropertyDescriptor(entries, String(value))?.value as TEntry | undefined;
}

/*** Reads a string presentation label from a closed value map. */
function resolvePresentationValueLabel(
  value: unknown,
  labels: Readonly<Record<string, string>> | undefined,
): string | undefined {
  const label = resolvePresentationValueEntry(value, labels);
  return typeof label === 'string' ? label : undefined;
}

/** Resolves a test identifier suffix only when a test root is provided. */
function withTestId(testID: string | undefined, suffix: string): string | undefined {
  return testID === undefined ? undefined : `${testID}-${suffix}`;
}
