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
      { key: 'one', source: '/original.jpg', alt: 'Image' },
      { key: 'two', source: '/deferred.jpg', alt: 'Deferred image' },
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

test('does not restart an ongoing fade when the incoming image becomes ready', async () => {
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
            enterDurationMs: 1_000,
            exitDurationMs: 1_000,
            showArrows: true,
            testID: 'carousel',
            transition: 'fade',
            renderImage,
          }),
        ),
      );
      await fireLoadAsync(host, browser, '0');
      await clickAsync(host, 'carousel-next');
      await waitAsync(250);
      const opacityBeforeLoad = layerOpacity(host, '1');
      expect(opacityBeforeLoad).toBeGreaterThan(0);

      await fireLoadAsync(host, browser, '1');

      expect(layerOpacity(host, '1')).toBeGreaterThanOrEqual(opacityBeforeLoad);
    } finally {
      await renderCarouselAsync(root, null);
    }
  });
});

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

/*** Let running animation frames progress while keeping React updates inside the act boundary. */
function waitAsync(milliseconds: number): Promise<void> {
  return act(() => new Promise<void>((resolve) => setTimeout(resolve, milliseconds)));
}

/*** Read the live opacity of the animated layer that wraps a consumer image. */
function layerOpacity(host: HTMLElement, index: string): number {
  const layer = host.querySelector<HTMLElement>(`[data-carousel-image="${index}"]`)?.parentElement;
  return Number.parseFloat(layer?.style.opacity ?? '0') || 0;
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
