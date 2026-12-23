import type { ZoraThemeRecipeTokenFieldMeta } from '../../../types/theme-recipe';

/***
 * List the token references selectable for one theme recipe token field.
 *
 * Pass a Surface-resolved theme, such as the active `useZoraTheme().theme` or a compiled
 * `compileZoraTheme(config).light.surfaceTheme`, so inherited defaults and authored tokens are
 * included. Persist the returned token reference, not its resolved value.
 *
 * Only the `spacing` and `radii` families are supported. Every other family throws a `RangeError`.
 */
export function resolveZoraThemeRecipeTokenOptions(
  theme: { readonly radii: object; readonly spacing: object },
  field: Pick<ZoraThemeRecipeTokenFieldMeta, 'tokenFamily'>,
): readonly string[] {
  if (field.tokenFamily === 'spacing') return Object.keys(theme.spacing);
  if (field.tokenFamily === 'radii') return Object.keys(theme.radii);
  throw new RangeError(`Unsupported theme recipe token family: ${field.tokenFamily}.`);
}
