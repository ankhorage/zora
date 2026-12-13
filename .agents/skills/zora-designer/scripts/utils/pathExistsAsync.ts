import { access } from 'node:fs/promises';

/*** Return whether a path is accessible to the portable skill scripts. */
export async function pathExistsAsync(filePath: string): Promise<boolean> {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}
