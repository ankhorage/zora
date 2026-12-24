import type { UiComponentPropFieldSchema } from '@ankhorage/contracts';

import { avatarMeta } from '../avatarMeta';

/** Data fields of a structured avatar value, derived from the canonical Avatar props. */
export const AVATAR_PROP_FIELDS: readonly UiComponentPropFieldSchema[] = Object.entries(
  avatarMeta.props,
).map(([key, schema]) => ({ key, schema }));
