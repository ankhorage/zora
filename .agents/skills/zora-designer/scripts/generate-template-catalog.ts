#!/usr/bin/env bun

import { readdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

import { loadContractsApi } from './owner-api.ts';
import { pathExistsAsync } from './utils/pathExistsAsync.ts';

const CATEGORY_ROOT = 'src/templates/categories';

interface TemplateDefinitionSource {
  category: string;
  categoryDirectory: string;
  slug: string;
}

/*** Regenerate the portable template catalog from canonical template directories. */
export async function generateTemplateCatalog(
  targetDirectory = process.cwd(),
  appCategories?: readonly string[],
): Promise<{ outputPath: string; templateCount: number }> {
  const root = resolve(targetDirectory);
  const canonicalAppCategories = appCategories ?? (await loadContractsApi(root)).APP_CATEGORIES;
  const categoriesRoot = join(root, CATEGORY_ROOT);
  const definitions: TemplateDefinitionSource[] = [];

  for (const categoryEntry of await readDirectories(categoriesRoot)) {
    const category = categoryEntry.name.replaceAll('-', '_');
    if (!canonicalAppCategories.includes(category)) {
      throw new Error(`Unknown app category directory: ${categoryEntry.name}`);
    }

    const categoryRoot = join(categoriesRoot, categoryEntry.name);
    for (const templateEntry of await readDirectories(categoryRoot)) {
      const manifestPath = join(categoryRoot, templateEntry.name, 'createAppManifest.ts');
      if (!(await pathExistsAsync(manifestPath))) continue;
      definitions.push({
        category,
        categoryDirectory: categoryEntry.name,
        slug: templateEntry.name,
      });
    }
  }

  definitions.sort((left, right) =>
    `${left.category}/${left.slug}`.localeCompare(`${right.category}/${right.slug}`),
  );

  const imports = definitions
    .map(
      (definition, index) =>
        `import createAppManifest${index} from './categories/${definition.categoryDirectory}/${definition.slug}/createAppManifest';`,
    )
    .join('\n');
  const entries = definitions
    .map(
      (definition, index) => `  {
    category: '${definition.category}',
    slug: '${definition.slug}',
    sourceRoot: '${CATEGORY_ROOT}/${definition.categoryDirectory}/${definition.slug}',
    createAppManifest: createAppManifest${index},
  },`,
    )
    .join('\n');
  const definitionsSource = definitions.length === 0 ? '[]' : `[\n${entries}\n]`;

  const source = `${imports}${imports ? '\n\n' : ''}import type { TemplateDefinition } from './catalog';

export const TEMPLATE_DEFINITIONS: readonly TemplateDefinition[] = ${definitionsSource};
`;

  const outputPath = join(root, 'src/templates/catalog.generated.ts');
  await writeFile(outputPath, source, 'utf8');
  return { outputPath, templateCount: definitions.length };
}

/*** Read child directories in stable lexical order. */
async function readDirectories(directory: string) {
  return (await readdir(directory, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .sort((left, right) => left.name.localeCompare(right.name));
}

if (import.meta.main) {
  const targetDirectory = process.argv[2] ?? process.cwd();
  const result = await generateTemplateCatalog(targetDirectory);
  console.log(`Generated ${result.templateCount} template catalog entries.`);
}
