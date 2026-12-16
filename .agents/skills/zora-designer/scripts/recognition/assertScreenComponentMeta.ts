import type { ScreenComponentMeta } from '../types/screenRecognition.ts';
import { assertNonEmptyString } from '../utils/assertNonEmptyString.ts';
import { assertRecord } from '../utils/assertRecord.ts';
import { isRecord } from '../utils/isRecord.ts';

const COMPONENT_CATEGORIES = ['component', 'foundation', 'layout', 'pattern'] as const;

/*** Validate the owner metadata fields the recognition matcher reads, preserving the full entry. */
export function assertScreenComponentMeta(
  value: unknown,
  label: string,
): asserts value is ScreenComponentMeta {
  assertRecord(value, label);
  assertNonEmptyString(value.name, `${label}.name`);
  if (!COMPONENT_CATEGORIES.some((category) => category === value.category)) {
    throw new Error(`${label}.category must be a current ZORA component category.`);
  }
  if (typeof value.directManifestNode !== 'boolean') {
    throw new Error(`${label}.directManifestNode must be a boolean.`);
  }
  assertStringArray(value.allowedChildren, `${label}.allowedChildren`);
  assertRecord(value.props, `${label}.props`);
  Object.entries(value.props).forEach(([name, schema]) => {
    assertScreenPropSchema(schema, `${label}.props.${name}`);
  });
  assertOptionalRecord(value.events, `${label}.events`);
  assertOptionalRecord(value.bindings, `${label}.bindings`);
  assertOptionalRecord(
    isRecord(value.bindings) ? value.bindings.events : undefined,
    `${label}.bindings.events`,
  );
  assertOptionalRecord(value.blueprint, `${label}.blueprint`);
  assertOptionalRecord(
    isRecord(value.blueprint) ? value.blueprint.defaultProps : undefined,
    `${label}.blueprint.defaultProps`,
  );
  assertOptionalRecord(value.manifestPolicy, `${label}.manifestPolicy`);
  assertOptionalI18n(value.i18n, `${label}.i18n`);
  assertOptionalChildrenSlot(value.slots, `${label}.slots`);
  if (value.description !== undefined && typeof value.description !== 'string') {
    throw new Error(`${label}.description must be a string.`);
  }
}

/*** Validate one prop schema, including nested array item schemas. */
function assertScreenPropSchema(value: unknown, label: string): void {
  assertRecord(value, label);
  assertNonEmptyString(value.type, `${label}.type`);
  if (value.category !== undefined && typeof value.category !== 'string') {
    throw new Error(`${label}.category must be a string.`);
  }
  if (value.enum !== undefined && !Array.isArray(value.enum)) {
    throw new Error(`${label}.enum must be an array.`);
  }
  if (value.itemSchema === undefined) return;
  if (!Array.isArray(value.itemSchema)) throw new Error(`${label}.itemSchema must be an array.`);
  value.itemSchema.forEach((entry: unknown, index) => {
    assertRecord(entry, `${label}.itemSchema[${index}]`);
    assertNonEmptyString(entry.key, `${label}.itemSchema[${index}].key`);
    assertScreenPropSchema(entry.schema, `${label}.itemSchema[${index}].schema`);
  });
}

/*** Validate optional component i18n text-prop declarations. */
function assertOptionalI18n(value: unknown, label: string): void {
  if (value === undefined) return;
  assertRecord(value, label);
  if (!Array.isArray(value.fields)) throw new Error(`${label}.fields must be an array.`);
  value.fields.forEach((field: unknown, index) => {
    assertRecord(field, `${label}.fields[${index}]`);
    assertNonEmptyString(field.defaultTextProp, `${label}.fields[${index}].defaultTextProp`);
  });
}

/*** Validate an optional children slot declaration. */
function assertOptionalChildrenSlot(value: unknown, label: string): void {
  if (value === undefined) return;
  assertRecord(value, label);
  if (value.children === undefined) return;
  assertRecord(value.children, `${label}.children`);
  if (value.children.allowedChildren !== undefined) {
    assertStringArray(value.children.allowedChildren, `${label}.children.allowedChildren`);
  }
}

/*** Require a record when the optional value is present. */
function assertOptionalRecord(value: unknown, label: string): void {
  if (value !== undefined) assertRecord(value, label);
}

/*** Require an array containing only strings. */
function assertStringArray(value: unknown, label: string): asserts value is string[] {
  if (!Array.isArray(value) || value.some((entry) => typeof entry !== 'string')) {
    throw new Error(`${label} must be a string array.`);
  }
}
