import { expect, test } from 'bun:test';

const SOURCE_PATH = new URL('./ZoraNavigator.tsx', import.meta.url);

/*** Read the presentation module as the unit boundary for its Navigator delegation contract. */
async function readZoraNavigatorSource(): Promise<string> {
  return Bun.file(SOURCE_PATH).text();
}

test('delegates controlled sidebar collapse and route rendering to Navigator', async () => {
  const source = await readZoraNavigatorSource();

  expect(source).toContain('sidebarCollapse?.collapsed');
  expect(source).toContain('onPress={sidebarCollapse.requestToggle}');
  expect(source).toContain('renderItem(route, (item) =>');
  expect(source).not.toContain('useState');
  expect(source).not.toContain('useBreakpoint');
});

test('keeps the optional background limited to left presentations and preserves tab semantics', async () => {
  const source = await readZoraNavigatorSource();

  expect(source).toContain("presentation === 'sidebar' || presentation === 'rail'");
  expect(source).toContain('accessibilityRole="tab"');
  expect(source).toContain('accessibilityState={item.accessibilityState}');
  expect(source).toContain('disabled={item.disabled}');
});
