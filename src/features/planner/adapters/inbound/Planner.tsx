import React from 'react';

import type { PlannerProps, PlannerWorkItem } from '../../../../types/planner';
import { Button } from '../../../button/public';
import { GridInteractions } from '../../../grid-interactions/public';
import { View } from '../../../layout/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { Text } from '../../../typography/public';
import { createPlannerPresentation } from '../../application/createPlannerPresentation';

/** Presents serializable scheduled work and backlog work without assuming a Scheduler owner. */
export const Planner = withZoraThemeScope(PlannerInner);

/** Emits selection and caller-controlled scheduling proposals from the Planner work-item boundary. */
function PlannerInner({
  filter,
  groupBy = 'scheduled',
  items,
  onBacklogDrag,
  onScheduleProposal,
  onSelectedWorkItemIdsChange,
  schedulingTarget,
  selectedWorkItemIds = [],
  testID,
  interactionPolicy,
}: PlannerProps) {
  const groups = React.useMemo(
    () => createPlannerPresentation({ filter, groupBy, items }),
    [filter, groupBy, items],
  );
  const selectedIds = React.useMemo(() => new Set(selectedWorkItemIds), [selectedWorkItemIds]);
  return (
    <View accessibilityLabel="Planner" gap="m" testID={testID}>
      {groups.map((group) => (
        <View gap="xs" key={group.id}>
          <Text accessibilityRole="header" variant="label" weight="semiBold">
            {group.label}
          </Text>
          {group.items.map((item) => (
            <PlannerWorkItemRow
              canSchedule={schedulingTarget !== undefined}
              interactionPolicy={interactionPolicy}
              item={item}
              key={item.id}
              selected={selectedIds.has(item.id)}
              testID={testID === undefined ? undefined : `${testID}-item-${item.id}`}
              onBacklogDrag={onBacklogDrag}
              onSchedule={() => {
                if (schedulingTarget !== undefined)
                  onScheduleProposal?.({
                    resourceIds: schedulingTarget.resourceIds,
                    schedule: schedulingTarget.range,
                    workItemId: item.id,
                  });
              }}
              onSelect={() => onSelectedWorkItemIdsChange?.({ selectedWorkItemIds: [item.id] })}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

/** Renders one work item with semantic schedule details and only exposes a proposal action to backlog items. */
function PlannerWorkItemRow({
  canSchedule,
  interactionPolicy,
  item,
  onBacklogDrag,
  onSchedule,
  onSelect,
  selected,
  testID,
}: {
  readonly canSchedule: boolean;
  readonly interactionPolicy: PlannerProps['interactionPolicy'];
  readonly item: PlannerWorkItem;
  readonly onBacklogDrag: PlannerProps['onBacklogDrag'];
  readonly selected: boolean;
  readonly testID: string | undefined;
  readonly onSchedule: () => void;
  readonly onSelect: () => void;
}) {
  const details = [item.status, item.priority, item.dueDate, item.estimate].filter(
    (value): value is string => value !== undefined,
  );
  return (
    <View align="center" direction="row" gap="s" testID={testID}>
      {item.schedule === undefined && onBacklogDrag !== undefined ? (
        <GridInteractions
          dragSource={{ id: item.id }}
          interactionPolicy={interactionPolicy}
          items={[]}
          viewport={backlogDragViewport}
          onExternalDrag={onBacklogDrag}
          onIntent={() => undefined}
        >
          <Button
            accessibilityState={{ selected }}
            interactionPolicy={interactionPolicy}
            size="s"
            variant={selected ? 'solid' : 'ghost'}
            onPress={onSelect}
          >
            {item.title}
          </Button>
        </GridInteractions>
      ) : (
        <Button
          accessibilityState={{ selected }}
          interactionPolicy={interactionPolicy}
          size="s"
          variant={selected ? 'solid' : 'ghost'}
          onPress={onSelect}
        >
          {item.title}
        </Button>
      )}
      {details.length > 0 ? <Text variant="caption">{details.join(' · ')}</Text> : null}
      {item.schedule === undefined && canSchedule ? (
        <Button interactionPolicy={interactionPolicy} size="s" variant="ghost" onPress={onSchedule}>
          Schedule
        </Button>
      ) : null}
    </View>
  );
}

const backlogDragViewport = {
  height: 1,
  offsetX: 0,
  offsetY: 0,
  pixelsPerUnitX: 1,
  pixelsPerUnitY: 1,
  width: 1,
} as const;
