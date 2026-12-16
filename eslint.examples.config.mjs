// This file is managed by @ankhorage/devtools.
import { existsSync } from 'node:fs';

import { createConfig } from '@ankhorage/devtools/eslint';
import localConfig from './eslint.local.config.mjs';

const exampleFiles = ['examples/**/*.{ts,tsx}'];
const localEntries = Array.isArray(localConfig) ? localConfig : [localConfig];
function hasExistingProject(project) {
  return existsSync(new URL(project, import.meta.url));
}
const rootProjectCandidates = ['./tsconfig.eslint.json', './tsconfig.json'];
const rootProjects = rootProjectCandidates.filter(hasExistingProject);

export default [
  ...createConfig({
    files: exampleFiles,
    project: [...rootProjects, './examples/**/tsconfig.json'],
    tsconfigRootDir: import.meta.dirname,
  }),
  ...localEntries,
];
