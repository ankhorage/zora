/*** The presentation key of a value or pattern path: URI-encoded segments, keeping `*` wildcards. */
export function createPresentationKey(path: readonly string[]): string {
  return path.map((segment) => (segment === '*' ? segment : encodeURIComponent(segment))).join('/');
}
