import React from 'react';
import { Linking, Pressable } from 'react-native';

import type { InteractionPolicy } from '@ankhorage/surface';

import type { DataTableCellSpec, DataTableProps } from '../../../../types/data-table';
import { Badge } from '../../../badge/public';
import { Button } from '../../../button/public';
import { Image } from '../../../image/public';
import { View } from '../../../layout/public';
import { ZORA_COLORS } from '../../../theme/colorModel';
import { Text } from '../../../typography/public';
import { formatDataTableDateTime } from '../../utils/formatDataTableDateTime';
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
      return (
        <Badge
          color={resolveCellColor(resolveCellField(row, cell.color ?? cell.label))}
          variant={cell.variant}
        >
          {label}
        </Badge>
      );
    }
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
/** Resolves a row-provided semantic color only when it is a supported ZORA color. */
function resolveCellColor(value: unknown): (typeof ZORA_COLORS)[number] | undefined {
  return typeof value === 'string' ? ZORA_COLORS.find((color) => color === value) : undefined;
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
