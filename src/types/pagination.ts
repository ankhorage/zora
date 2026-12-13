import type { ZoraBaseProps } from './base';

export interface PaginationProps extends ZoraBaseProps {
  page: number;
  pageCount: number;
  boundaryCount?: number;
  compact?: boolean;
  disabled?: boolean;
  firstLabel?: string;
  lastLabel?: string;
  nextLabel?: string;
  previousLabel?: string;
  showFirstLast?: boolean;
  siblingCount?: number;
  onPageChange?: (page: number) => void;
}
