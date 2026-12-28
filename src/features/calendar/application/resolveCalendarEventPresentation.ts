import type { CalendarEventField, CalendarEventPresentation } from '../../../types/calendar';
import type { TemporalDataValue, TemporalEvent } from '../../../types/temporal';

/** Resolved serializable content for one Calendar time-grid event card. */
export interface ResolvedCalendarEventPresentation {
  readonly leadingImage: string | undefined;
  readonly provider: string | undefined;
  readonly status: string | undefined;
  readonly thumbnail: string | undefined;
  readonly title: string;
}

/** Resolves declarative Calendar presentation fields without exposing provider event structures. */
export function resolveCalendarEventPresentation(
  event: TemporalEvent,
  presentation: CalendarEventPresentation | undefined,
): ResolvedCalendarEventPresentation {
  return {
    leadingImage: resolveEventField(event, presentation?.leadingImage),
    provider: resolveEventField(event, presentation?.provider),
    status: resolveEventField(event, presentation?.status),
    thumbnail: resolveEventField(event, presentation?.thumbnail),
    title: resolveEventField(event, presentation?.title) ?? event.title,
  };
}

/** Reads one declared scalar event field, including nested serializable metadata. */
function resolveEventField(
  event: TemporalEvent,
  field: CalendarEventField | undefined,
): string | undefined {
  if (field === 'title') return event.title;
  if (field === 'status') return event.status;
  if (!field?.startsWith('metadata.')) return undefined;
  const value = field
    .slice('metadata.'.length)
    .split('.')
    .reduce<TemporalDataValue | undefined>(
      (current, key) =>
        isTemporalDataRecord(current) ? readMetadataValue(current, key) : undefined,
      event.metadata,
    );
  return typeof value === 'string' ? value : undefined;
}

/** Narrows serializable event metadata to an object before resolving one field segment. */
function isTemporalDataRecord(
  value: Readonly<Record<string, TemporalDataValue>> | TemporalDataValue | undefined,
): value is Readonly<Record<string, TemporalDataValue>> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Reads one metadata field without permitting computed-property writes. */
function readMetadataValue(
  metadata: Readonly<Record<string, TemporalDataValue>>,
  key: string,
): TemporalDataValue | undefined {
  return Object.entries(metadata).find(([candidate]) => candidate === key)?.[1];
}
