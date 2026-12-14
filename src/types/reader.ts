import type React from 'react';

import type {
  ReaderDocumentFormat,
  ReaderErrorEvent,
  ReaderLocationChangeEvent,
  ReaderStatus,
} from '@ankhorage/reader';

export type {
  ReaderDocumentFormat,
  ReaderErrorCode,
  ReaderErrorEvent,
  ReaderLocationChangeEvent,
  ReaderNavigationTrigger,
  ReaderStatus,
} from '@ankhorage/reader';

import type { ZoraBaseProps } from './base';

export type ReaderColorScheme = 'dark' | 'light' | 'sepia' | 'system';

export type ReaderLineHeight = 'compact' | 'normal' | 'relaxed';

export type ReaderResolvedSource = number | string | { readonly uri: string };

export interface ReaderExternalLinkEvent {
  url: string;
}

export interface ReaderProps extends ZoraBaseProps {
  format: ReaderDocumentFormat;
  appearanceLabel?: string;
  canGoNext?: boolean;
  canGoPrevious?: boolean;
  chapterLabel?: string;
  contentsLabel?: string;
  errorTitle?: string;
  fontScale?: number;
  footerActions?: React.ReactNode;
  headerActions?: React.ReactNode;
  highlighted?: boolean;
  highlightLabel?: string;
  lineHeight?: ReaderLineHeight;
  loadingLabel?: string;
  location?: string;
  nextPageLabel?: string;
  page?: number;
  pageCount?: number;
  pageLabel?: string;
  previousPageLabel?: string;
  progress?: number;
  readerColorScheme?: ReaderColorScheme;
  showChrome?: boolean;
  source?: null | ReaderResolvedSource;
  status?: ReaderStatus;
  subtitle?: string;
  title?: string;
  unavailableTitle?: string;
  onLocationChange?: (event: ReaderLocationChangeEvent) => Promise<void> | void;
  onNextPage?: () => Promise<void> | void;
  onOpenAppearance?: () => Promise<void> | void;
  onOpenContents?: () => Promise<void> | void;
  onOpenExternalLink?: (event: ReaderExternalLinkEvent) => Promise<void> | void;
  onPreviousPage?: () => Promise<void> | void;
  onReaderError?: (event: ReaderErrorEvent) => Promise<void> | void;
  onToggleHighlight?: () => Promise<void> | void;
}
