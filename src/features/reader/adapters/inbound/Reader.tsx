import React from 'react';

import { ReaderView } from '@ankhorage/reader';

import type { ReaderProps, ReaderStatus } from '../../../../types/reader';
import { AppBar } from '../../../app-bar/public';
import { IconButton } from '../../../button/public';
import { EmptyState } from '../../../empty-state/public';
import { View } from '../../../layout/public';
import { ProgressBar } from '../../../progress/public';
import { Surface } from '../../../surface/public';
import { withZoraThemeScope } from '../../../theme/adapters/inbound/withZoraThemeScope';
import { useZoraTheme } from '../../../theme/composition/useZoraTheme';
import { Text } from '../../../typography/public';
import { useReaderController } from '../../composition/useReaderController';
import { resolveReaderProgress } from '../../utils/resolveReaderProgress';

function resolvePageLabel(page: number | undefined, pageCount: number | undefined): null | string {
  if (page === undefined || !Number.isFinite(page)) return null;
  if (pageCount === undefined || !Number.isFinite(pageCount)) return `Page ${page}`;
  return `Page ${page} of ${pageCount}`;
}

function resolveCanGoPrevious({
  canGoPrevious,
  page,
}: Pick<ReaderProps, 'canGoPrevious' | 'page'>): boolean {
  if (canGoPrevious !== undefined) return canGoPrevious;
  return page === undefined || page > 1;
}

function resolveCanGoNext({
  canGoNext,
  page,
  pageCount,
}: Pick<ReaderProps, 'canGoNext' | 'page' | 'pageCount'>): boolean {
  if (canGoNext !== undefined) return canGoNext;
  return page === undefined || pageCount === undefined || page < pageCount;
}

function ReaderEmptyState({
  status,
  loadingLabel,
  errorTitle,
  unavailableTitle,
}: {
  errorTitle: string;
  loadingLabel: string;
  status: ReaderStatus;
  unavailableTitle: string;
}) {
  const title =
    status === 'loading' ? loadingLabel : status === 'error' ? errorTitle : unavailableTitle;

  return (
    <View align="center" flex={1} justify="center" minHeight={360} p="l">
      <EmptyState align="center" title={title} variant="inline" />
    </View>
  );
}

function invokeReaderAction(action: (() => Promise<void> | void) | undefined): void {
  void action?.();
}

function ReaderHeader({
  interactionPolicy,
  title,
  subtitle,
  contentsLabel,
  appearanceLabel,
  highlightLabel,
  highlighted,
  headerActions,
  onOpenContents,
  onOpenAppearance,
  onToggleHighlight,
}: Pick<
  ReaderProps,
  | 'appearanceLabel'
  | 'contentsLabel'
  | 'headerActions'
  | 'highlighted'
  | 'highlightLabel'
  | 'interactionPolicy'
  | 'onOpenAppearance'
  | 'onOpenContents'
  | 'onToggleHighlight'
  | 'subtitle'
  | 'title'
>) {
  const actions =
    onOpenContents || onOpenAppearance || onToggleHighlight || headerActions ? (
      <View align="center" direction="row" gap="xs" wrap="nowrap">
        {onOpenContents ? (
          <IconButton
            icon={{ name: 'list-outline' }}
            interactionPolicy={interactionPolicy}
            label={contentsLabel ?? 'Table of contents'}
            size="l"
            onPress={() => invokeReaderAction(onOpenContents)}
          />
        ) : null}
        {onOpenAppearance ? (
          <IconButton
            icon={{ name: 'text-outline' }}
            interactionPolicy={interactionPolicy}
            label={appearanceLabel ?? 'Reading appearance'}
            size="l"
            onPress={() => invokeReaderAction(onOpenAppearance)}
          />
        ) : null}
        {onToggleHighlight ? (
          <IconButton
            color={highlighted ? 'primary' : 'neutral'}
            icon={{ name: highlighted ? 'bookmark' : 'bookmark-outline' }}
            interactionPolicy={interactionPolicy}
            label={highlightLabel ?? 'Toggle highlight'}
            size="l"
            onPress={() => invokeReaderAction(onToggleHighlight)}
          />
        ) : null}
        {headerActions}
      </View>
    ) : undefined;

  return (
    <AppBar
      divider
      safeAreaTop
      actions={actions}
      interactionPolicy={interactionPolicy}
      subtitle={subtitle}
      title={title}
    />
  );
}

function ReaderFooter({
  interactionPolicy,
  status,
  page,
  pageCount,
  progress,
  canGoPrevious,
  canGoNext,
  chapterLabel,
  pageLabel,
  previousPageLabel,
  nextPageLabel,
  footerActions,
  onPreviousPage,
  onNextPage,
}: Pick<
  ReaderProps,
  | 'canGoNext'
  | 'canGoPrevious'
  | 'chapterLabel'
  | 'footerActions'
  | 'interactionPolicy'
  | 'nextPageLabel'
  | 'onNextPage'
  | 'onPreviousPage'
  | 'page'
  | 'pageCount'
  | 'pageLabel'
  | 'previousPageLabel'
  | 'progress'
  | 'status'
>) {
  const { theme } = useZoraTheme();
  const resolvedProgress = resolveReaderProgress({ progress, page, pageCount });
  const resolvedPageLabel = pageLabel ?? resolvePageLabel(page, pageCount);
  const previousEnabled =
    status === 'ready' && Boolean(onPreviousPage) && resolveCanGoPrevious({ canGoPrevious, page });
  const nextEnabled =
    status === 'ready' && Boolean(onNextPage) && resolveCanGoNext({ canGoNext, page, pageCount });

  return (
    <View
      bg={theme.semantics.surface.raised}
      borderColor={theme.semantics.neutral.divider}
      borderWidth={1}
      gap="s"
      p="m"
    >
      <ProgressBar max={1} size="s" value={resolvedProgress} />
      <View align="center" direction="row" gap="m" justify="space-between" wrap="nowrap">
        <IconButton
          disabled={!previousEnabled}
          icon={{ name: 'chevron-back' }}
          interactionPolicy={interactionPolicy}
          label={previousPageLabel ?? 'Previous page'}
          size="l"
          onPress={() => invokeReaderAction(onPreviousPage)}
        />
        <View flex={1} minWidth={0}>
          <View align="center" gap="xs">
            {chapterLabel ? (
              <Text
                align="center"
                ellipsizeMode="tail"
                numberOfLines={1}
                variant="label"
                weight="semiBold"
              >
                {chapterLabel}
              </Text>
            ) : null}
            {resolvedPageLabel ? (
              <Text
                accessibilityLiveRegion="polite"
                align="center"
                emphasis="muted"
                variant="caption"
              >
                {resolvedPageLabel}
              </Text>
            ) : null}
          </View>
        </View>
        <IconButton
          disabled={!nextEnabled}
          icon={{ name: 'chevron-forward' }}
          interactionPolicy={interactionPolicy}
          label={nextPageLabel ?? 'Next page'}
          size="l"
          onPress={() => invokeReaderAction(onNextPage)}
        />
      </View>
      {footerActions ? <View>{footerActions}</View> : null}
    </View>
  );
}

function ReaderInner({
  themeId: _themeId,
  mode: _mode,
  interactionPolicy,
  source,
  format,
  location,
  status: statusOverride,
  page: pageOverride,
  pageCount: pageCountOverride,
  progress: progressOverride,
  canGoPrevious: canGoPreviousOverride,
  canGoNext: canGoNextOverride,
  title,
  subtitle,
  chapterLabel,
  pageLabel,
  previousPageLabel = 'Previous page',
  nextPageLabel = 'Next page',
  contentsLabel = 'Table of contents',
  appearanceLabel = 'Reading appearance',
  highlightLabel = 'Toggle highlight',
  loadingLabel = 'Loading document…',
  errorTitle = 'Unable to open this document.',
  unavailableTitle = 'Reader preview unavailable.',
  showChrome = true,
  readerColorScheme = 'system',
  fontScale = 1,
  lineHeight = 'normal',
  highlighted = false,
  headerActions,
  footerActions,
  onPreviousPage,
  onNextPage,
  onLocationChange,
  onOpenContents,
  onOpenAppearance,
  onToggleHighlight,
  onOpenExternalLink,
  onReaderError,
  testID,
}: ReaderProps) {
  const { theme } = useZoraTheme();
  const reader = useReaderController({
    source,
    format,
    location,
    readerColorScheme,
    fontScale,
    lineHeight,
    onNextPage,
    onPreviousPage,
    onLocationChange,
    onOpenExternalLink,
    onReaderError,
  });
  const status =
    reader.sourceUri === undefined
      ? 'idle'
      : reader.error === undefined
        ? (statusOverride ?? reader.state.status)
        : 'error';
  const page = pageOverride ?? reader.state.page;
  const pageCount = pageCountOverride ?? reader.state.pageCount;
  const progress = progressOverride ?? reader.state.progress;
  const canGoPrevious = canGoPreviousOverride ?? reader.state.canGoPrevious;
  const canGoNext = canGoNextOverride ?? reader.state.canGoNext;
  const chapter = chapterLabel ?? reader.state.location?.chapterTitle;

  const viewportContent =
    reader.sourceUri !== undefined && status !== 'error' ? (
      <ReaderView
        appearance={reader.appearance}
        command={reader.command}
        format={format}
        initialLocation={location}
        key={`${reader.sourceUri}:${format}`}
        sourceUri={reader.sourceUri}
        onError={reader.handleError}
        onOpenExternalLink={reader.handleOpenExternalLink}
        onStateChange={reader.handleStateChange}
      />
    ) : (
      <ReaderEmptyState
        errorTitle={errorTitle}
        loadingLabel={loadingLabel}
        status={status}
        unavailableTitle={unavailableTitle}
      />
    );

  return (
    <Surface
      radius="l"
      style={{ minHeight: 480, overflow: 'hidden' }}
      testID={testID}
      variant="default"
    >
      <View flex={1} gap={0}>
        {showChrome ? (
          <ReaderHeader
            appearanceLabel={appearanceLabel}
            contentsLabel={contentsLabel}
            headerActions={headerActions}
            highlighted={highlighted}
            highlightLabel={highlightLabel}
            interactionPolicy={interactionPolicy}
            subtitle={subtitle}
            title={title}
            onOpenAppearance={onOpenAppearance}
            onOpenContents={onOpenContents}
            onToggleHighlight={onToggleHighlight}
          />
        ) : null}

        <View bg={theme.semantics.surface.default} flex={1} minHeight={360} overflow="hidden">
          {viewportContent}
        </View>

        {showChrome ? (
          <ReaderFooter
            canGoNext={canGoNext}
            canGoPrevious={canGoPrevious}
            chapterLabel={chapter}
            footerActions={footerActions}
            interactionPolicy={interactionPolicy}
            nextPageLabel={nextPageLabel}
            page={page}
            pageCount={pageCount}
            pageLabel={pageLabel}
            previousPageLabel={previousPageLabel}
            progress={progress}
            status={status}
            onNextPage={reader.goNext}
            onPreviousPage={reader.goPrevious}
          />
        ) : null}
      </View>
    </Surface>
  );
}

/***
 * The themed EPUB/PDF Reader composed around the independent ReaderView engine.
 *
 * Rendering, pagination and navigation remain owned by @ankhorage/reader.
 */
export const Reader = withZoraThemeScope(ReaderInner);
