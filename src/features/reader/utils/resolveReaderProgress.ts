import { clamp } from '@ankhorage/utility/number';

export function resolveReaderProgress({
  progress,
  page,
  pageCount,
}: {
  page?: number;
  pageCount?: number;
  progress?: number;
}): number {
  if (progress !== undefined && Number.isFinite(progress)) {
    return clamp(progress, 0, 1);
  }

  if (
    page === undefined ||
    pageCount === undefined ||
    !Number.isFinite(page) ||
    !Number.isFinite(pageCount) ||
    pageCount < 1
  ) {
    return 0;
  }

  if (pageCount === 1) {
    return 1;
  }

  return clamp((page - 1) / (pageCount - 1), 0, 1);
}
