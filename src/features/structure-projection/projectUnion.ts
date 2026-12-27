import { createUnionVariantValue, validateValue } from '@ankhorage/structure';
import type {
  StructureDescriptor,
  StructureObjectDescriptor,
  StructureUnionDescriptor,
  StructureValue,
} from '@ankhorage/structure';
import { isRecord, readOwnProperty } from '@ankhorage/utility/object';

import type {
  StructureProjectChild,
  StructureProjectionContext,
  StructureProjectionDiagnostic,
  StructureProjectionFragment,
  StructureProjectionPosition,
} from '../../types/structure-projection';

import { projectObjectFields } from './projectObjectFields';
import { projectUnionChoices } from './projectUnionChoices';
import { collectFragments } from './utils/collectFragments';
import { createBindingEntry } from './utils/createBindingEntry';
import { createContainerFragment } from './utils/createContainerFragment';
import { createEventValue } from './utils/createEventValue';
import { createFieldNode } from './utils/createFieldNode';
import { createLiteral } from './utils/createLiteral';
import { createMutationEvent } from './utils/createMutationEvent';
import { createNodeId } from './utils/createNodeId';
import { createPathExpression } from './utils/createPathExpression';
import { createReadOnlyValue } from './utils/createReadOnlyValue';
import { createStateValue } from './utils/createStateValue';
import { dereferenceDescriptor } from './utils/dereferenceDescriptor';
import { isEditable } from './utils/isEditable';
import { resolveHint } from './utils/resolveHint';

interface Variant {
  readonly descriptor: StructureObjectDescriptor;
  readonly literal: string;
}

/***
 * Project a union through its active variant. Discriminated unions add a variant Select; open unions
 * add one over the owner-declared choices.
 */
export function projectUnion(
  context: StructureProjectionContext,
  descriptor: StructureUnionDescriptor,
  value: StructureValue,
  position: StructureProjectionPosition,
  project: StructureProjectChild,
): StructureProjectionFragment {
  if (descriptor.discriminator !== undefined) {
    return projectDiscriminatedUnion(
      context,
      descriptor,
      descriptor.discriminator,
      value,
      position,
      project,
    );
  }
  const offersChoices =
    context.mutationCapability !== undefined &&
    resolveHint(context, position).choices !== undefined;
  return offersChoices
    ? projectUnionChoices(context, descriptor, value, position, (memberContext) =>
        projectOpenUnion(memberContext, descriptor, value, position, project),
      )
    : projectOpenUnion(context, descriptor, value, position, project);
}

/***
 * A union without a discriminator is edited through the only variant that validates the value, like
 * Structure mutations; an ambiguous value shows its first match read-only.
 */
function projectOpenUnion(
  context: StructureProjectionContext,
  descriptor: StructureUnionDescriptor,
  value: StructureValue,
  position: StructureProjectionPosition,
  project: StructureProjectChild,
): StructureProjectionFragment {
  const matches = descriptor.variants.filter(
    (variant) => validateValue(variant, value, { resolveReference: context.resolveReference }).ok,
  );
  const [active] = matches;
  if (active === undefined) {
    return failure(context, position, 'Value matches none of the union variants.');
  }
  if (matches.length === 1) return project(context, active, value, position);
  const readOnlyContext = { ...context, mutationCapability: undefined };
  const fragment = project(readOnlyContext, active, value, position);
  return context.mutationCapability === undefined
    ? fragment
    : {
        ...fragment,
        diagnostics: [
          ...fragment.diagnostics,
          {
            code: 'unsupported-editing',
            message: 'Value matches more than one union variant and is displayed read-only.',
            path: position.path,
            severity: 'warning',
          },
        ],
      };
}

/*** Variant Select plus the fields of the active variant, minus the discriminator it already shows. */
function projectDiscriminatedUnion(
  context: StructureProjectionContext,
  descriptor: StructureUnionDescriptor,
  discriminator: string,
  value: StructureValue,
  position: StructureProjectionPosition,
  project: StructureProjectChild,
): StructureProjectionFragment {
  const variants = resolveVariants(context, descriptor, discriminator, position);
  if (!variants.ok) return failure(context, position, variants.message);

  const current = isRecord(value)
    ? readOwnProperty<StructureValue>(value, discriminator)
    : undefined;
  const active = variants.variants.find((variant) => variant.literal === current);
  if (active === undefined)
    return failure(context, position, 'The active union variant is unknown.');

  const selector = createVariantSelector(
    context,
    descriptor,
    variants.variants,
    discriminator,
    active.literal,
    value,
    position,
  );
  const fields = projectObjectFields(context, active.descriptor, value, position, project, [
    discriminator,
  ]);
  const collected = collectFragments([selector]);
  return createContainerFragment(context, position, [...collected.nodes, ...fields.nodes], {
    bindings: { ...collected.bindings, ...fields.bindings },
    diagnostics: [...collected.diagnostics, ...fields.diagnostics],
  });
}

/*** Name a read-only variant, or select it; switching writes the value Structure builds for it, keeping identical shared fields. */
function createVariantSelector(
  context: StructureProjectionContext,
  descriptor: StructureUnionDescriptor,
  variants: readonly Variant[],
  discriminator: string,
  active: string,
  value: StructureValue,
  position: StructureProjectionPosition,
): StructureProjectionFragment {
  const hint = resolveHint(context, position);
  const editable = isEditable(context, position);
  const id = createNodeId(context, position.path, 'variant');
  const controlId = `${id}:control`;
  const cases = variants.flatMap((variant) => {
    const next = createUnionVariantValue(descriptor, variant.literal, value, {
      resolveReference: context.resolveReference,
    });
    return next.ok ? [{ key: variant.literal, value: createLiteral(next.value) }] : [];
  });
  const diagnostics: readonly StructureProjectionDiagnostic[] =
    cases.length === variants.length
      ? []
      : [
          {
            code: 'unsupported-editing',
            message:
              'Some union variants cannot be created from the current value and are not selectable.',
            path: position.path,
            severity: 'warning',
          },
        ];
  const fieldPosition = { ...position, label: discriminator };
  const fieldHint = hint.helperText === undefined ? {} : { helperText: hint.helperText };
  const current = createStateValue(context, [...position.path, discriminator]);
  if (!editable) {
    return { ...createReadOnlyValue(id, fieldPosition, fieldHint, current), diagnostics };
  }
  const path = createPathExpression(position.path);
  const selectable = new Set(cases.map((entry) => entry.key));
  const options = variants
    .filter((variant) => selectable.has(variant.literal) || variant.literal === active)
    .map((variant) => ({ label: variant.literal, value: variant.literal }));
  return {
    node: createFieldNode(id, fieldPosition, fieldHint, false, {
      id: controlId,
      type: 'Select',
      props: { options, readOnly: false },
    }),
    bindings: createBindingEntry(
      controlId,
      'Select',
      { value: { value: current } },
      {
        valueChange: createMutationEvent(context, {
          kind: 'set',
          path,
          value: {
            kind: 'lookup',
            source: createEventValue('select.valueChange', 'value'),
            cases,
            // An unknown option keeps the current owner value.
            fallback: createStateValue(context, position.path),
          },
        }),
      },
    ),
    diagnostics,
  };
}

type ResolvedVariants =
  | { readonly message: string; readonly ok: false }
  | { readonly ok: true; readonly variants: readonly Variant[] };

/*** Resolve each variant to an object carrying one required string literal discriminator. */
function resolveVariants(
  context: StructureProjectionContext,
  descriptor: StructureUnionDescriptor,
  discriminator: string,
  position: StructureProjectionPosition,
): ResolvedVariants {
  const resolved = descriptor.variants.map((variant) =>
    resolveVariant(context, variant, discriminator, position),
  );
  const failed = resolved.find((entry) => 'message' in entry);
  if (failed !== undefined && 'message' in failed) return { ok: false, message: failed.message };
  const variants = resolved.filter((entry): entry is Variant => 'literal' in entry);
  return new Set(variants.map((variant) => variant.literal)).size === variants.length
    ? { ok: true, variants }
    : { ok: false, message: `Union discriminator "${discriminator}" values must be unique.` };
}

/*** Resolve one variant, failing closed instead of guessing. */
function resolveVariant(
  context: StructureProjectionContext,
  variant: StructureDescriptor,
  discriminator: string,
  position: StructureProjectionPosition,
): Variant | { readonly message: string } {
  const object = dereferenceDescriptor(variant, context.resolveReference, position.path);
  if (!object.ok) return { message: object.diagnostic.message };
  if (object.descriptor.kind !== 'object') {
    return { message: 'Discriminated union variants must be objects.' };
  }
  const field = readOwnProperty<StructureObjectDescriptor['fields'][string]>(
    object.descriptor.fields,
    discriminator,
  );
  const literal =
    field === undefined
      ? undefined
      : dereferenceDescriptor(field.value, context.resolveReference, position.path);
  if (
    field === undefined ||
    field.optional === true ||
    literal === undefined ||
    !literal.ok ||
    literal.descriptor.kind !== 'enum' ||
    literal.descriptor.values.length !== 1 ||
    typeof literal.descriptor.values[0] !== 'string'
  ) {
    return {
      message: `Union variants must require "${discriminator}" as one string literal to be projected.`,
    };
  }
  return { descriptor: object.descriptor, literal: literal.descriptor.values[0] };
}

/*** Build an error fragment; the projection fails as a whole. */
function failure(
  context: StructureProjectionContext,
  position: StructureProjectionPosition,
  message: string,
): StructureProjectionFragment {
  return {
    node: {
      id: createNodeId(context, position.path),
      type: 'Text',
      props: { text: position.label },
    },
    bindings: {},
    diagnostics: [
      { code: 'unsupported-structure', message, path: position.path, severity: 'error' },
    ],
  };
}
