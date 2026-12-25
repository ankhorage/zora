export const PROGRESS_BAR_BORDER_WIDTH = 1;

/** How often a native host is asked whether an animated ProgressBar has come into view. */
export const PROGRESS_BAR_VISIBILITY_POLL_MS = 100;

/** The opt-in fill width transition; the control points are the CSS `ease-in-out` keyword. */
export const PROGRESS_BAR_TRANSITION = {
  bezier: [0.42, 0, 0.58, 1],
  durationMs: 1000,
} as const;

export const PROGRESS_BAR_HEIGHTS = { l: 8, m: 6, s: 4 } as const;
