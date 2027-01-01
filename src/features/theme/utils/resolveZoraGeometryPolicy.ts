import { NAVIGATION_GEOMETRY } from '@ankhorage/navigator/geometry';
import {
  type ControlContent,
  type ControlSize,
  type Density,
  resolveControlSize,
  resolveDensityRecipe,
  resolveInteractionTarget,
  resolvePageGutter,
} from '@ankhorage/surface/geometry';
import type { SurfaceTheme } from '@ankhorage/surface/theme';

import type {
  ZoraComponentGeometry,
  ZoraDimensions,
  ZoraGeometryPolicy,
} from '../../../types/geometry';
import { resolvePageMaxWidth } from '../../layout/utils/resolvePageMaxWidth';

const CONTROL_SIZES = ['s', 'm', 'l'] as const;

/***
 * Resolves the geometry ZORA's default recipes apply under one theme, for consumers and policy
 * evaluators. Every value comes from the Surface, Navigator or ZORA owner of that geometry.
 *
 */
export function resolveZoraGeometryPolicy(theme: SurfaceTheme): ZoraGeometryPolicy {
  const comfort = resolveInteractionTarget('unknown');

  return {
    components: { ...resolveControlRoles(theme), ...resolveNavigationRoles() },
    gutters: resolveGutterBands(theme),
    spacing: { ...theme.spacing },
    targets: {
      comfort: comfort.size,
      fineComfort: resolveInteractionTarget('fine').size,
      floor: comfort.floor,
    },
    version: 1,
  };
}

/*** Resolves the roles painted from Surface control, density and card geometry. */
function resolveControlRoles(theme: SurfaceTheme): Record<string, ZoraComponentGeometry> {
  const controls = resolveSizedRole(theme, 'label');
  const fields = resolveSizedRole(theme, 'input');
  const standard = resolveControlSize(theme);
  const row: ZoraDimensions = {
    height: { min: standard.minHeight },
    radius: { equals: standard.borderRadius },
  };

  return {
    button: controls,
    'icon-button': resolveIconButtonRole(theme),
    'text-input': fields,
    'search-input': fields,
    select: {
      ...controls,
      densities: {
        comfortable: { size: resolveDensityRecipe(theme, 'comfortable').controlSize },
        compact: { size: resolveDensityRecipe(theme, 'compact').controlSize },
      },
    },
    card: {
      densities: {
        comfortable: { dimensions: resolveCardDimensions(theme, 'comfortable') },
        compact: { dimensions: resolveCardDimensions(theme, 'compact') },
      },
    },
    tab: { dimensions: row },
    'menu-item': { dimensions: row },
  };
}

/*** Resolves the S/M/L dimensions of a labeled control or field. */
function resolveSizedRole(theme: SurfaceTheme, content: ControlContent): ZoraComponentGeometry {
  return resolveSizes((size) => {
    const control = resolveControlSize(theme, size, content);
    return {
      height: { min: control.minHeight },
      paddingInline: { equals: control.paddingHorizontal },
      radius: { equals: control.borderRadius },
      borderWidth: { equals: control.borderWidth },
      iconSize: { equals: control.iconSize },
      iconGap: { equals: control.iconGap },
    };
  });
}

/*** Resolves the square S/M/L dimensions of an icon-only control. */
function resolveIconButtonRole(theme: SurfaceTheme): ZoraComponentGeometry {
  return resolveSizes((size) => {
    const control = resolveControlSize(theme, size);
    return {
      height: { equals: control.minHeight },
      width: { equals: control.minHeight },
      radius: { equals: control.borderRadius },
      iconSize: { equals: control.iconSize },
    };
  });
}

/*** Builds a role whose default size is Surface's comfortable control size. */
function resolveSizes(resolve: (size: ControlSize) => ZoraDimensions): ZoraComponentGeometry {
  return {
    defaultSize: 'm',
    sizes: Object.fromEntries(CONTROL_SIZES.map((size) => [size, resolve(size)])),
  };
}

/*** Resolves the card padding and radius of one density. */
function resolveCardDimensions(theme: SurfaceTheme, density: Density): ZoraDimensions {
  const recipe = resolveDensityRecipe(theme, density);
  return { padding: { equals: recipe.cardPadding }, radius: { equals: recipe.cardRadius } };
}

/*** Maps Navigator-owned navigation chrome geometry onto policy roles. */
function resolveNavigationRoles(): Record<string, ZoraComponentGeometry> {
  const { appBar, bottomBar, rail, sidebar, topTabs } = NAVIGATION_GEOMETRY;
  return {
    'app-bar': { dimensions: { height: { min: appBar.minHeight } } },
    'bottom-bar': { dimensions: { height: { min: bottomBar.minHeight } } },
    'top-tabs': { dimensions: { height: { min: topTabs.minHeight } } },
    rail: { dimensions: { width: { equals: rail.width } } },
    sidebar: { dimensions: { width: { equals: sidebar.width } } },
    'sidebar-item': { dimensions: { height: { min: sidebar.itemMinHeight } } },
  };
}

/***
 * Lists the page gutter bands by asking Surface's resolver for every width a ZORA page can take,
 * so the breakpoints stay owned by Surface.
 */
function resolveGutterBands(theme: SurfaceTheme): ZoraGeometryPolicy['gutters'] {
  const widths = Array.from({ length: resolvePageMaxWidth('wide') + 1 }, (_, width) => width);
  return widths
    .map((minWidth) => ({ inline: resolvePageGutter(theme, minWidth), minWidth }))
    .filter((band, index, bands) => bands[index - 1]?.inline !== band.inline);
}
