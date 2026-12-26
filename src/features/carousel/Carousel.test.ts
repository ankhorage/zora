import { afterAll, expect, test } from 'bun:test';

import { Window } from 'happy-dom';
import React from 'react';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';

import type { CarouselProps } from '../../types/carousel';

const requestFrame = (callback: (time: number) => void): number =>
  setTimeout(() => callback(Date.now()), 0);
const cancelFrame = (handle: number): void => clearTimeout(handle);
const moduleBrowser = new Window();
Object.assign(moduleBrowser, {
  matchMedia: () => ({
    addEventListener: () => undefined,
    matches: false,
    removeEventListener: () => undefined,
  }),
});
const moduleGlobalKeys = [
  'window',
  'document',
  'Node',
  'navigator',
  'ShadowRoot',
  'requestAnimationFrame',
  'cancelAnimationFrame',
  'IS_REACT_ACT_ENVIRONMENT',
] as const;
const modulePreviousGlobals = moduleGlobalKeys.map(
  (key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)] as const,
);
Object.assign(globalThis, {
  IS_REACT_ACT_ENVIRONMENT: true,
  Node: moduleBrowser.Node,
  ShadowRoot: moduleBrowser.ShadowRoot,
  document: moduleBrowser.document,
  navigator: moduleBrowser.navigator,
  requestAnimationFrame: requestFrame,
  cancelAnimationFrame: cancelFrame,
  window: moduleBrowser,
});
const { Carousel } = await import('@ankhorage/zora/web/carousel');
const { ZoraProvider } = await import('@ankhorage/zora/web/runtime');

afterAll(() => {
  moduleBrowser.close();
  for (const [key, descriptor] of modulePreviousGlobals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else Reflect.deleteProperty(globalThis, key);
  }
});

/*** Render the published browser facade inside its real theme provider. */
function renderCarousel(props: CarouselProps): string {
  return renderToStaticMarkup(
    React.createElement(ZoraProvider, undefined, React.createElement(Carousel, props)),
  );
}

test('renders no slides or progress with an empty collection', () => {
  const html = renderCarousel({ slides: [] });
  expect(html).not.toContain('<img');
  expect(html).not.toContain('progress');
});

test('renders only the initial active image through the consumer renderer', () => {
  const html = renderCarousel({
    slides: [
      { alt: 'Image', key: 'one', source: '/original.jpg' },
      { alt: 'Deferred image', key: 'two', source: '/deferred.jpg' },
    ],
    renderImage: (slide) =>
      React.createElement('img', {
        src: typeof slide.source === 'string' ? slide.source : '',
        alt: '',
      }),
    showProgress: false,
    testID: 'carousel',
  });
  expect(html).toContain('/original.jpg');
  expect(html).not.toContain('/deferred.jpg');
  expect(html).not.toContain('carousel-progress');
});

test('renders the controlled initial content slide without mounting deferred content', () => {
  const html = renderCarousel({
    slides: [
      { key: 'one', content: React.createElement('span', undefined, 'Discover your next idea') },
      { key: 'two', content: React.createElement('span', undefined, 'Create what matters') },
    ],
    index: 0,
    defaultIndex: 1,
    transition: 'none',
  });
  expect(html).toContain('Discover your next idea');
  expect(html).not.toContain('Create what matters');
});

test('presents the controlled selection and following stable cards as a card pile', () => {
  const html = renderCarousel({
    index: 1,
    presentation: 'card-pile',
    slides: [
      { content: React.createElement('span', undefined, 'First card'), key: 'first' },
      { content: React.createElement('span', undefined, 'Selected card'), key: 'selected' },
      { content: React.createElement('span', undefined, 'Following card'), key: 'following' },
    ],
    testID: 'cards',
  });

  expect(html).not.toContain('First card');
  expect(html).toContain('Selected card');
  expect(html).toContain('Following card');
  expect(html).toContain('cards-pile-card-selected');
  expect(html).toContain('cards-pile-card-following');
});

test('covers following cards with an opaque surface clipped to the selected card', async () => {
  await withBrowserAsync(async (host) => {
    const root = createRoot(host);
    try {
      await renderCarouselAsync(
        root,
        React.createElement(
          ZoraProvider,
          undefined,
          React.createElement(Carousel, {
            autoPlay: false,
            presentation: 'card-pile',
            slides: [
              { content: React.createElement('span', undefined, 'Short'), key: 'front' },
              { content: React.createElement('span', undefined, 'Much longer'), key: 'back' },
            ],
            testID: 'cards',
          }),
        ),
      );
      const front = pileCard(host, 'front').style;
      const back = pileCard(host, 'back').style;

      expect(isOpaque(front.backgroundColor)).toBe(true);
      expect(back.backgroundColor).toBe(front.backgroundColor);
      const backClasses = pileCard(host, 'back').className;
      for (const clipping of ['r-position-', 'r-top-', 'r-bottom-', 'r-overflow-']) {
        expect(backClasses).toContain(clipping);
      }
      expect(pileCard(host, 'front').className).not.toContain('r-overflow-');
      expect(Number(front.zIndex)).toBeGreaterThan(Number(back.zIndex));
    } finally {
      await renderCarouselAsync(root, null);
    }
  });
});

test('renders explicitly keyed manifest children as stable Carousel slides', () => {
  const html = renderToStaticMarkup(
    React.createElement(
      ZoraProvider,
      undefined,
      React.createElement(
        Carousel,
        { autoPlay: false, index: 0, transition: 'none' },
        React.createElement('span', { key: 'intro' }, 'Manifest introduction'),
        React.createElement('span', { key: 'outro' }, 'Deferred manifest conclusion'),
      ),
    ),
  );

  expect(html).toContain('Manifest introduction');
  expect(html).not.toContain('Deferred manifest conclusion');
});

test('rejects manifest children without explicit stable React keys', () => {
  expect(() =>
    renderToStaticMarkup(
      React.createElement(
        ZoraProvider,
        undefined,
        React.createElement(
          Carousel,
          { autoPlay: false, index: 0, transition: 'none' },
          React.createElement('span', undefined, 'Unkeyed manifest child'),
        ),
      ),
    ),
  ).toThrow('Carousel manifest slide children require stable React keys.');
});

test('ignores null and boolean manifest children before validating stable keys', () => {
  const html = renderToStaticMarkup(
    React.createElement(
      ZoraProvider,
      undefined,
      React.createElement(
        Carousel,
        { autoPlay: false, index: 0, transition: 'none' },
        null,
        false,
        React.createElement('span', { key: 'intro' }, 'Manifest introduction'),
        true,
        React.createElement('span', { key: 'outro' }, 'Deferred manifest conclusion'),
      ),
    ),
  );

  expect(html).toContain('Manifest introduction');
  expect(html).not.toContain('Deferred manifest conclusion');
});

test('preserves normalized React keys for independently keyed nested child groups', () => {
  const html = renderToStaticMarkup(
    React.createElement(
      ZoraProvider,
      undefined,
      React.createElement(
        Carousel,
        { autoPlay: false, index: 0, transition: 'none' },
        [React.createElement('span', { key: 'slide' }, 'Nested first slide')],
        [React.createElement('span', { key: 'slide' }, 'Nested second slide')],
      ),
    ),
  );

  expect(html).toContain('Nested first slide');
  expect(html).not.toContain('Nested second slide');
});

test('renders configurable accessible arrows, indicators and progress', () => {
  const slides = [
    { key: 'one', source: '/one.jpg' },
    { key: 'two', source: '/two.jpg' },
  ];
  const html = renderCarousel({
    slides,
    showArrows: true,
    showIndicators: true,
    testID: 'carousel',
  });
  expect(html).toContain('carousel-previous');
  expect(html).toContain('carousel-next');
  expect(html).toContain('carousel-indicator-0');
  expect(html).toContain('carousel-indicator-1');
  expect(html).toContain('carousel-progress');
  expect(html).toContain('transform-origin:left center');
  expect(html).toContain('Go to slide 1 of 2');
  const minimal = renderCarousel({ slides, showProgress: false });
  expect(minimal).not.toContain('progress');
  expect(minimal).not.toContain('indicator-0');
});

test('preserves the numeric React index callback for existing consumers', async () => {
  await withBrowserAsync(async (host) => {
    const root = createRoot(host);
    const selected: number[] = [];
    try {
      await renderCarouselAsync(
        root,
        React.createElement(
          ZoraProvider,
          undefined,
          React.createElement(Carousel, {
            autoPlay: false,
            onIndexChange: (index) => selected.push(index),
            showArrows: true,
            slides: imageSlides,
            testID: 'carousel',
            transition: 'none',
          }),
        ),
      );

      await clickAsync(host, 'carousel-next');
      expect(selected).toEqual([1]);
    } finally {
      await renderCarouselAsync(root, null);
    }
  });
});

test('preloads a following image only after the active image reports readiness', async () => {
  await withBrowserAsync(async (host, browser) => {
    const root = createRoot(host);
    try {
      await renderCarouselAsync(
        root,
        React.createElement(
          ZoraProvider,
          undefined,
          React.createElement(Carousel, {
            slides: imageSlides,
            autoPlay: false,
            showArrows: true,
            testID: 'carousel',
            transition: 'none',
            renderImage,
          }),
        ),
      );
      expect(renderedImageIndices(host)).toEqual(['0']);

      await fireLoadAsync(host, browser, '0');
      expect(renderedImageIndices(host)).toEqual(['0', '1']);

      await clickAsync(host, 'carousel-next');
      expect(renderedImageIndices(host)).toEqual(['1']);

      await fireLoadAsync(host, browser, '1');
      expect(renderedImageIndices(host)).toEqual(['1', '2']);
    } finally {
      await renderCarouselAsync(root, null);
    }
  });
});

test('preloads the successor when a previously ready image becomes active', async () => {
  await withBrowserAsync(async (host, browser) => {
    const root = createRoot(host);
    try {
      await renderCarouselAsync(
        root,
        React.createElement(
          ZoraProvider,
          undefined,
          React.createElement(Carousel, {
            slides: imageSlides,
            autoPlay: false,
            showArrows: true,
            testID: 'carousel',
            transition: 'none',
            renderImage,
          }),
        ),
      );
      await fireLoadAsync(host, browser, '0');
      await fireLoadAsync(host, browser, '1');

      await clickAsync(host, 'carousel-next');

      expect(renderedImageIndices(host)).toEqual(['1', '2']);
    } finally {
      await renderCarouselAsync(root, null);
    }
  });
});

test('keeps outgoing layers mounted through rapid navigation', async () => {
  await withBrowserAsync(async (host, browser) => {
    const root = createRoot(host);
    try {
      await renderCarouselAsync(
        root,
        React.createElement(
          ZoraProvider,
          undefined,
          React.createElement(Carousel, {
            slides: imageSlides,
            autoPlay: false,
            enterDurationMs: 10_000,
            exitDurationMs: 10_000,
            showArrows: true,
            testID: 'carousel',
            transition: 'fade',
            renderImage,
          }),
        ),
      );
      await fireLoadAsync(host, browser, '0');
      await clickAsync(host, 'carousel-next');
      await clickAsync(host, 'carousel-next');

      expect(renderedImageIndices(host)).toEqual(['0', '1', '2']);
    } finally {
      await renderCarouselAsync(root, null);
    }
  });
});

test('keeps a running fade progressing when an image reports readiness', async () => {
  await withBrowserAsync(async (host, browser) => {
    const root = createRoot(host);
    try {
      await renderCarouselAsync(
        root,
        React.createElement(
          ZoraProvider,
          undefined,
          React.createElement(Carousel, {
            slides: imageSlides,
            autoPlay: false,
            animateOnMount: true,
            enterDurationMs: 10_000,
            exitDurationMs: 10_000,
            showArrows: true,
            testID: 'carousel',
            transition: 'fade',
            renderImage,
          }),
        ),
      );
      await clickAsync(host, 'carousel-next');
      await act(() => new Promise<void>((resolve) => setTimeout(resolve, 300)));
      const before = layerOpacity(host, '1');
      expect(before).toBeGreaterThan(0);

      await fireLoadAsync(host, browser, '1');

      expect(layerOpacity(host, '1')).toBeGreaterThanOrEqual(before);
    } finally {
      await renderCarouselAsync(root, null);
    }
  });
});

/*** Find one card in the pile by its stable slide key. */
function pileCard(host: HTMLElement, key: string): HTMLElement {
  const card = host.querySelector<HTMLElement>(`[data-testid="cards-pile-card-${key}"]`);
  if (!card) throw new Error(`Missing Carousel pile card ${key}`);
  return card;
}

/*** Recognize a painted background that hides whatever lies behind it. */
function isOpaque(color: string): boolean {
  return color !== '' && color !== 'transparent' && !/^rgba\(.*,\s*0(\.\d+)?\)$/.test(color);
}

/*** Read the animated opacity of the layer that owns a consumer image. */
function layerOpacity(host: HTMLElement, index: string): number {
  const image = host.querySelector<HTMLElement>(`[data-carousel-image="${index}"]`);
  return Number(image?.parentElement?.style.opacity ?? Number.NaN);
}

const imageSlides = [
  { key: 'one', source: '/one.jpg' },
  { key: 'two', source: '/two.jpg' },
  { key: 'three', source: '/three.jpg' },
] as const;

/*** Render a consumer-owned image so the focused test can observe its load lifecycle. */
function renderImage(_slide: (typeof imageSlides)[number], index: number): React.ReactNode {
  return React.createElement('img', { 'data-carousel-image': String(index), alt: '' });
}

/*** Flush a Carousel render through React's DOM test boundary. */
function renderCarouselAsync(
  root: ReturnType<typeof createRoot>,
  element: React.ReactNode,
): Promise<void> {
  return act(() => Promise.resolve().then(() => root.render(element)));
}

/*** Dispatch an image readiness signal through the consumer-owned image element. */
function fireLoadAsync(host: HTMLElement, browser: Window, index: string): Promise<void> {
  const image = host.querySelector<HTMLElement>(`[data-carousel-image="${index}"]`);
  if (!image) throw new Error(`Missing Carousel image ${index}`);
  return act(() =>
    Promise.resolve().then(() => image.dispatchEvent(new browser.Event('load', { bubbles: true }))),
  );
}

/*** Activate an existing Carousel control through the real DOM event boundary. */
function clickAsync(host: HTMLElement, testID: string): Promise<void> {
  const control = host.querySelector<HTMLElement>(`[data-testid="${testID}"]`);
  if (!control) throw new Error(`Missing Carousel control ${testID}`);
  return act(() => Promise.resolve().then(() => control.click()));
}

/*** Collect mounted consumer image layers in their source order. */
function renderedImageIndices(host: HTMLElement): string[] {
  return [...host.querySelectorAll<HTMLElement>('[data-carousel-image]')].map(
    (image) => image.dataset.carouselImage ?? '',
  );
}

/*** Execute a focused DOM test while restoring host globals afterward. */
async function withBrowserAsync(
  callback: (host: HTMLElement, browser: Window) => Promise<void>,
): Promise<void> {
  const browser = new Window();
  const keys = [
    'window',
    'document',
    'Node',
    'navigator',
    'ShadowRoot',
    'requestAnimationFrame',
    'cancelAnimationFrame',
    'IS_REACT_ACT_ENVIRONMENT',
  ] as const;
  const previous = keys.map(
    (key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)] as const,
  );
  Object.assign(globalThis, {
    IS_REACT_ACT_ENVIRONMENT: true,
    Node: browser.Node,
    ShadowRoot: browser.ShadowRoot,
    document: browser.document,
    navigator: browser.navigator,
    requestAnimationFrame: requestFrame,
    cancelAnimationFrame: cancelFrame,
    window: browser,
  });
  const host = document.createElement('div');
  document.body.append(host);
  try {
    await callback(host, browser);
  } finally {
    browser.close();
    for (const [key, descriptor] of previous) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    }
  }
}
