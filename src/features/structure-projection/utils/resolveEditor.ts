import type {
  StructureEditorHint,
  StructurePresentationHint,
  StructureProjectionDiagnostic,
  StructureProjectionPosition,
} from '../../../types/structure-projection';

interface ResolvedEditor {
  readonly diagnostics: readonly StructureProjectionDiagnostic[];
  readonly editor: StructureEditorHint | undefined;
}

const UNMAPPED_HINTS: ReadonlySet<string> = new Set(['color', 'media', 'url']);

/*** Accept an editor hint only for compatible structures; report unmapped or incompatible hints explicitly. */
export function resolveEditor(
  hint: StructurePresentationHint,
  compatible: readonly StructureEditorHint[],
  position: StructureProjectionPosition,
): ResolvedEditor {
  const requested = hint.editor;
  if (requested === undefined) return { editor: undefined, diagnostics: [] };
  if (UNMAPPED_HINTS.has(requested)) {
    return {
      editor: undefined,
      diagnostics: [
        {
          code: 'unsupported-editor',
          message: `Editor hint "${requested}" has no ZORA manifest control; the default control is used.`,
          path: position.path,
          severity: 'warning',
        },
      ],
    };
  }
  const editor = compatible.find((candidate) => candidate === requested);
  return editor === undefined
    ? {
        editor: undefined,
        diagnostics: [
          {
            code: 'incompatible-presentation',
            message: `Editor hint "${requested}" is not compatible with this structure; the default control is used.`,
            path: position.path,
            severity: 'warning',
          },
        ],
      }
    : { editor, diagnostics: [] };
}
