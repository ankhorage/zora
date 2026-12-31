import type { ThemeRecipeOverrideValue } from '@ankhorage/contracts';

import type { ZoraCardTone } from '../../../types/card';

export function resolveCardThemeRecipe(input: {
  readonly themeFields: Readonly<Record<string, ThemeRecipeOverrideValue>>;
  readonly compact?: boolean;
  readonly padding?: string;
  readonly radius?: string;
  readonly tone?: ZoraCardTone;
}) {
  const tone = input.tone ?? readTone(input.themeFields.tone) ?? 'default';
  const compact = input.compact ?? readBoolean(input.themeFields.compact) ?? false;
  return {
    tone,
    compact,
    padding: input.padding ?? readString(input.themeFields.padding) ?? (compact ? 'sm' : 'm'),
    radius: input.radius ?? readString(input.themeFields.radius) ?? (compact ? 'm' : 'l'),
  };
}

function readTone(value: ThemeRecipeOverrideValue | undefined): undefined | ZoraCardTone {
  if (value === 'default' || value === 'subtle' || value === 'outline') return value;
  return undefined;
}

function readBoolean(value: ThemeRecipeOverrideValue | undefined): boolean | undefined {
  return typeof value === 'boolean' ? value : undefined;
}

function readString(value: ThemeRecipeOverrideValue | undefined): string | undefined {
  return typeof value === 'string' ? value : undefined;
}
