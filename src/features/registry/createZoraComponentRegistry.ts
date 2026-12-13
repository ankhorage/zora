import type { ZoraComponentRegistry } from '../../types/registry';

/*** Build a runtime component registry from exactly the components selected by an application manifest. */
export function createZoraComponentRegistry(
  components: ZoraComponentRegistry,
): ZoraComponentRegistry {
  return { ...components };
}
