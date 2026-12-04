import type { GridViewport } from '@ankhorage/grid-view';

import type { FlowViewport } from '../../../types/flow';

/*** Map the public flow pan/zoom shape onto the canonical grid viewport at the single boundary. */
export function flowViewportToGrid(
  viewport: FlowViewport,
  size: { readonly width: number; readonly height: number },
): GridViewport {
  return {
    height: size.height,
    offsetX: -viewport.pan.x / viewport.zoom,
    offsetY: -viewport.pan.y / viewport.zoom,
    pixelsPerUnitX: viewport.zoom,
    pixelsPerUnitY: viewport.zoom,
    width: size.width,
  };
}

/*** Map a canonical grid viewport back to the public flow pan/zoom shape. */
export function gridViewportToFlow(viewport: GridViewport): FlowViewport {
  return {
    pan: {
      x: viewport.offsetX === 0 ? 0 : -viewport.offsetX * viewport.pixelsPerUnitX,
      y: viewport.offsetY === 0 ? 0 : -viewport.offsetY * viewport.pixelsPerUnitY,
    },
    zoom: viewport.pixelsPerUnitX,
  };
}
