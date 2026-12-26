import React from 'react';
import { Linking, Pressable } from 'react-native';

import type { InteractionPolicy } from '@ankhorage/surface';

import type { DataTableCellSpec, DataTableProps } from '../../../../types/data-table';
import { Badge } from '../../../badge/public';
import { Button } from '../../../button/public';
import { Icon } from '../../../icon/public';
import { Image } from '../../../image/public';
import { View } from '../../../layout/public';
import { readZoraColorValue } from '../../../theme/utils/readZoraColorValue';
import { Text } from '../../../typography/public';
import { formatDataTableDateTime } from '../../utils/formatDataTableDateTime';
import { resolveDataTableValueEntry } from '../../utils/resolveDataTableValueEntry';
import { resolveDataTableValueLabel } from '../../utils/resolveDataTableValueLabel';

/** Renders one serializable manifest cell specification with canonical ZORA primitives. */
export function renderDataTableCell<TRow extends object>(
  cell: DataTableCellSpec<TRow>,
  row: TRow,
  rowId: string,
  onAction: DataTableProps<TRow>['onAction'],
  interactionPolicy: InteractionPolicy | undefined,
  timeZone: string | undefined,
): React.ReactNode {
  switch (cell.kind) {
    case 'action': {
      const label = resolveCellString(resolveCellField(row, cell.label)) ?? '—';
      return (
        <Button
          color={cell.color}
          interactionPolicy={interactionPolicy}
          size="s"
          variant={cell.variant ?? 'ghost'}
          onPress={(event) => {
            event.stopPropagation();
            onAction?.({ actionId: cell.actionId, rowId });
          }}
        >
          {label}
        </Button>
      );
    }
    case 'badge': {
      const value = resolveCellField(row, cell.label);
      const label =
        resolveDataTableValueLabel(value, cell.labels) ?? resolveCellString(value) ?? '—';
      const colorValue = resolveCellField(row, cell.color ?? cell.label);
      return (
        <Badge
          color={readZoraColorValue(
            resolveDataTableValueEntry(colorValue, cell.colors) ?? colorValue,
          )}
          variant={cell.variant}
        >
          {label}
        </Badge>
      );
    }
    case 'icon':
      return renderIconCell(cell, row);
    case 'image':
      return (
        <Image
          alt={resolveCellString(resolveCellField(row, cell.alt ?? cell.source))}
          height={32}
          radius="s"
          source={resolveCellString(resolveCellField(row, cell.source))}
          width={32}
        />
      );
    case 'text': {
      const value = resolveCellField(row, cell.value);
      return (
        <Text variant={cell.variant ?? 'bodySmall'} weight={cell.weight}>
          {resolveDataTableValueLabel(value, cell.labels) ?? renderDefaultCell(value)}
        </Text>
      );
    }
    case 'dateTime':
      return (
        <Text variant={cell.variant ?? 'bodySmall'} weight={cell.weight}>
          {formatDataTableDateTime(resolveCellField(row, cell.value), cell.locale, {
            dateStyle: cell.dateStyle ?? 'medium',
            timeStyle: cell.timeStyle ?? 'short',
            timeZone,
          })}
        </Text>
      );
    case 'link':
      return renderLinkCell(cell, row);
    case 'stack':
      return (
        <View align={cell.align} direction={cell.direction} gap={cell.gap}>
          {cell.children.map((child, index) => (
            <React.Fragment key={`cell-${index}`}>
              {renderDataTableCell(child, row, rowId, onAction, interactionPolicy, timeZone)}
            </React.Fragment>
          ))}
        </View>
      );
  }
}

/** Reads a manifest cell field without accepting executable accessor behavior. */
function resolveCellField<TRow extends object>(row: TRow, field: keyof TRow): unknown {
  return Object.getOwnPropertyDescriptor(row, field)?.value;
}
/** Resolves a row value into a string suitable for portable text and URL presentation. */
function resolveCellString(value: unknown): string | undefined {
  return typeof value === 'string' || typeof value === 'number' ? String(value) : undefined;
}
/*** Renders the icon mapped to a row value as a named image, or the value as text when unmapped. */
function renderIconCell<TRow extends object>(
  cell: Extract<DataTableCellSpec<TRow>, { kind: 'icon' }>,
  row: TRow,
): React.ReactNode {
  const value = resolveCellField(row, cell.value);
  const icon = resolveDataTableValueEntry(value, cell.icons);
  const label = resolveDataTableValueLabel(value, cell.labels);
  return icon ? (
    <View accessible accessibilityLabel={label ?? String(value)} accessibilityRole="image">
      <Icon {...icon} />
    </View>
  ) : (
    <Text variant="bodySmall">{label ?? renderDefaultCell(value)}</Text>
  );
}
/** Renders a portable HTTP(S) link cell without allowing row activation. */
function renderLinkCell<TRow extends object>(
  cell: Extract<DataTableCellSpec<TRow>, { kind: 'link' }>,
  row: TRow,
): React.ReactNode {
  const href = resolveCellString(resolveCellField(row, cell.href));
  const label = resolveCellString(resolveCellField(row, cell.label ?? cell.href)) ?? href;
  const externalUrl = href ? resolveExternalWebsiteUrl(href) : undefined;
  return externalUrl ? (
    <Pressable
      accessibilityRole="link"
      onPress={(event) => {
        event.stopPropagation();
        void Linking.openURL(externalUrl);
      }}
    >
      <Text color="primary" variant={cell.variant ?? 'bodySmall'} weight="medium">
        {label}
      </Text>
    </Pressable>
  ) : (
    <Text variant="bodySmall">—</Text>
  );
}
/** Resolves an untrusted row value to the HTTP(S) URL accepted by the platform navigation boundary. */
function resolveExternalWebsiteUrl(url: string): string | undefined {
  try {
    const parsedUrl = new URL(url);
    return parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:' ? url : undefined;
  } catch {
    return undefined;
  }
}
function renderDefaultCell(value: unknown): React.ReactNode {
  if (value === null || value === undefined) return '—';
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean')
    return String(value);
  if (typeof value === 'bigint') return value.toString();
  return value instanceof Date ? value.toLocaleDateString() : '—';
}
