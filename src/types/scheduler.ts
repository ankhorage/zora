import type { ZoraBaseProps } from './base';
import type { GridInteractionExternalDrag } from './grid-interactions';
import type {
  TemporalAvailability,
  TemporalDate,
  TemporalEvent,
  TemporalRange,
  TemporalTimeZone,
} from './temporal';

/** Scheduler presentations share the date-focused and resource-focused time-grid modes. */
export type SchedulerView = 'day' | 'days' | 'resourceDay' | 'resourceWeek' | 'week';

/** A displayable scheduling resource without provider-specific identity state. */
export interface SchedulerResource {
  readonly id: string;
  readonly label: string;
  readonly availability?: readonly SchedulerAvailabilityInterval[];
}

/** A resource or calendar availability interval which deliberately omits event details. */
export interface SchedulerAvailabilityInterval {
  readonly availability: TemporalAvailability;
  readonly range: TemporalRange;
  readonly resourceId?: string;
}

/** Serializable proposal emitted for create, move, and resize operations. */
export interface SchedulerEventChangeEvent {
  readonly eventId: string;
  readonly range: TemporalRange;
  readonly resourceId?: string;
}

/** Serializable proposal emitted from an empty time slot. */
export interface SchedulerCreateEvent {
  readonly range: TemporalRange;
  readonly resourceId?: string;
}

/** Serializable Scheduler destination for a Planner backlog work item. */
export interface SchedulerBacklogDropEvent extends SchedulerCreateEvent {
  readonly workItemId: string;
}

/** Serializable conflict result; callers decide whether a proposal may be persisted. */
export interface SchedulerConflictEvent {
  readonly conflictEventIds: readonly string[];
  readonly eventId: string;
  readonly resourceIds: readonly string[];
}

/** Serializable direct-manifest Scheduler inputs. */
export interface SchedulerManifestProps {
  readonly allDayEvents?: readonly TemporalEvent[];
  readonly days?: number;
  readonly defaultDisplayedDate?: TemporalDate;
  readonly events?: readonly TemporalEvent[];
  readonly readOnly?: boolean;
  readonly resources?: readonly SchedulerResource[];
  readonly slotMinutes?: 5 | 10 | 15 | 30 | 60;
  readonly timeZone?: TemporalTimeZone;
  readonly view?: SchedulerView;
  readonly visibleEndMinute?: number;
  readonly visibleStartMinute?: number;
  readonly workingEndMinute?: number;
  readonly workingStartMinute?: number;
}

/** Controlled Scheduler composition over ZORA's existing TimeGrid and GridInteractions owners. */
export interface SchedulerProps extends ZoraBaseProps, SchedulerManifestProps {
  readonly backlogDrag?: GridInteractionExternalDrag;
  readonly displayedDate?: TemporalDate;
  readonly selectedEventId?: string;
  readonly onBacklogDrop?: (event: SchedulerBacklogDropEvent) => void;
  readonly onConflict?: (event: SchedulerConflictEvent) => void;
  readonly onCreate?: (event: SchedulerCreateEvent) => void;
  readonly onEventMove?: (event: SchedulerEventChangeEvent) => void;
  readonly onEventResize?: (event: SchedulerEventChangeEvent) => void;
  readonly onSelectedEventIdChange?: (eventId: string) => void;
}
