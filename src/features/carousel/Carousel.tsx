import React from 'react';
import { Animated, Easing, Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { CarouselProps, CarouselSlide, CarouselTransition } from '../../types/carousel';
import { useZoraTheme } from '../theme/composition/useZoraTheme';
import { resolvePaint } from '../theme/utils/resolvePaint';

import { CarouselSwipe } from './CarouselSwipe';
import { useCarouselPlayback } from './useCarouselPlayback';

/***
 * Present images, arbitrary React content, or both as a cross-platform slideshow.
 * A published web artifact exposes the same API without consumer source imports.
 */
export function Carousel({
  slides: providedSlides,
  children,
  interactionPolicy,
  index,
  defaultIndex,
  onIndexChange,
  autoPlay,
  paused,
  presentation = 'slide',
  loop,
  intervalMs,
  transition = 'fade',
  enterDurationMs = 1200,
  exitDurationMs = 800,
  initialScale = 1.06,
  animateOnMount = false,
  reducedMotion,
  showProgress = true,
  progressHeight = 4,
  progressTrackColor,
  progressIndicatorColor,
  progressTrackStyle,
  progressIndicatorStyle,
  showArrows = false,
  showIndicators = false,
  previousLabel = 'Previous slide',
  nextLabel = 'Next slide',
  controlColor,
  controlBackgroundColor,
  controlsStyle,
  activeIndicatorColor,
  inactiveIndicatorColor,
  indicatorsStyle,
  resizeMode = 'cover',
  imageStyle,
  style,
  renderImage,
  testID,
}: CarouselProps) {
  const slides = resolveCarouselSlides(providedSlides, children);
  const { theme } = useZoraTheme();
  const [width, setWidth] = React.useState(0);
  const initialIndex = normalizeSlideIndex(index ?? defaultIndex ?? 0, slides.length);
  const initialSlide = slides.at(initialIndex);
  const [mountedSlideKeys, setMountedSlideKeys] = React.useState<ReadonlySet<string>>(() =>
    initialSlide ? new Set([initialSlide.key]) : new Set(),
  );
  const [readySlideKeys, setReadySlideKeys] = React.useState<ReadonlySet<string>>(() => new Set());
  const [completedSlideKeys, setCompletedSlideKeys] = React.useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const {
    activeIndex,
    controlledWithoutHandler,
    direction,
    loop: enabledLoop,
    navigate,
    progress,
    shouldReduceMotion,
  } = useCarouselPlayback({
    slides,
    index,
    defaultIndex,
    onIndexChange,
    autoPlay,
    paused,
    loop,
    intervalMs,
    interactionPolicy,
    reducedMotion,
  });

  const activeSlide = slides.at(activeIndex);
  const nextIndex = getNextSlideIndex(activeIndex, slides.length, enabledLoop);
  const nextSlide = nextIndex === undefined ? undefined : slides.at(nextIndex);
  const activeSlideKey = activeSlide?.key;
  const nextSlideKey = nextSlide?.key;
  const mountedKeys = ensureMountedSlide(
    ensureMountedSlide(mountedSlideKeys, activeSlideKey),
    getPreloadedSlideKey(activeSlideKey, nextSlideKey, readySlideKeys),
  );

  const markSlideLoaded = React.useCallback(
    (slideKey: string) => {
      setReadySlideKeys((current) => ensureMountedSlide(current, slideKey));
      if (slideKey === activeSlideKey) {
        setMountedSlideKeys((current) => ensureMountedSlide(current, nextSlideKey));
      }
    },
    [activeSlideKey, nextSlideKey],
  );

  const transitionStateRef = React.useRef({ activeSlideKey, nextSlideKey, readySlideKeys });
  React.useLayoutEffect(() => {
    transitionStateRef.current = { activeSlideKey, nextSlideKey, readySlideKeys };
  }, [activeSlideKey, nextSlideKey, readySlideKeys]);

  // Stable identity: layers run animations from effects, so a changing callback would restart them.
  const completeTransition = React.useCallback((completedSlideKey: string, immediate: boolean) => {
    const {
      activeSlideKey: currentKey,
      nextSlideKey: currentNextKey,
      readySlideKeys: ready,
    } = transitionStateRef.current;
    if (!currentKey || completedSlideKey !== currentKey) return;
    if (!immediate && !ready.has(currentKey)) {
      setCompletedSlideKeys((current) => ensureMountedSlide(current, currentKey));
      return;
    }
    const transitionRetentionKeys = [currentKey, currentNextKey].filter(
      (slideKey): slideKey is string => slideKey !== undefined,
    );
    setMountedSlideKeys(
      (current) =>
        new Set(
          transitionRetentionKeys.filter(
            (slideKey) => slideKey === currentKey || current.has(slideKey) || ready.has(currentKey),
          ),
        ),
    );
    setCompletedSlideKeys((current) => {
      if (!current.has(currentKey)) return current;
      return new Set([...current].filter((slideKey) => slideKey !== currentKey));
    });
  }, []);

  React.useLayoutEffect(() => {
    if (
      !activeSlideKey ||
      !completedSlideKeys.has(activeSlideKey) ||
      !readySlideKeys.has(activeSlideKey)
    ) {
      return;
    }
    completeTransition(activeSlideKey, false);
  }, [activeSlideKey, completedSlideKeys, completeTransition, readySlideKeys]);

  const canPrevious = enabledLoop || activeIndex > 0;
  const canNext = enabledLoop || activeIndex < slides.length - 1;
  const markerColor = resolvePaint(theme, activeIndicatorColor) ?? theme.colors.primary;
  const idleMarkerColor =
    resolvePaint(theme, inactiveIndicatorColor) ?? theme.semantics.neutral.divider;
  return renderCarouselPresentation({
    cardPile: (
      <CarouselCardPile
        activeIndex={activeIndex}
        controlledWithoutHandler={controlledWithoutHandler}
        imageStyle={imageStyle}
        navigate={navigate}
        renderImage={renderImage}
        resizeMode={resizeMode}
        slides={slides}
        testID={testID}
      />
    ),
    presentation,
    slidePresentation: (
      <View
        style={[{ height: '100%', overflow: 'hidden', position: 'relative', width: '100%' }, style]}
        testID={testID}
        onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      >
        <CarouselSwipe
          enabled={!controlledWithoutHandler && slides.length > 1}
          onSwipe={(swipeDirection) => navigate(activeIndex + swipeDirection, swipeDirection)}
        >
          <View style={StyleSheet.absoluteFill}>
            {slides.flatMap((slide, slideIndex) =>
              mountedKeys.has(slide.key)
                ? [
                    <CarouselLayer
                      active={activeIndex === slideIndex}
                      animate={slides.length > 1}
                      animateOnMount={animateOnMount || activeIndex !== initialIndex}
                      direction={direction}
                      enterDurationMs={enterDurationMs}
                      exitDurationMs={exitDurationMs}
                      imageStyle={imageStyle}
                      initialScale={initialScale}
                      key={slide.key}
                      reducedMotion={shouldReduceMotion}
                      renderImage={renderImage}
                      resizeMode={resizeMode}
                      slide={slide}
                      slideIndex={slideIndex}
                      transition={transition}
                      width={width}
                      onImageLoad={() => markSlideLoaded(slide.key)}
                      onTransitionComplete={completeTransition}
                    />,
                  ]
                : [],
            )}
          </View>
        </CarouselSwipe>
        <CarouselControls
          activeIndex={activeIndex}
          canNext={canNext}
          canPrevious={canPrevious}
          controlBackgroundColor={
            resolvePaint(theme, controlBackgroundColor) ?? theme.semantics.surface.raised
          }
          controlColor={resolvePaint(theme, controlColor) ?? theme.semantics.content.default}
          controlledWithoutHandler={controlledWithoutHandler}
          controlsStyle={controlsStyle}
          navigate={navigate}
          nextLabel={nextLabel}
          previousLabel={previousLabel}
          show={showArrows && slides.length > 1}
          testID={testID}
        />
        <CarouselIndicators
          activeColor={markerColor}
          activeIndex={activeIndex}
          controlledWithoutHandler={controlledWithoutHandler}
          idleColor={idleMarkerColor}
          indicatorsStyle={indicatorsStyle}
          navigate={navigate}
          show={showIndicators && slides.length > 1}
          slides={slides}
          testID={testID}
        />
        <CarouselProgress
          height={progressHeight}
          indicatorColor={resolvePaint(theme, progressIndicatorColor) ?? theme.colors.primary}
          indicatorStyle={progressIndicatorStyle}
          progress={progress}
          show={showProgress && slides.length > 1}
          testID={testID}
          trackColor={resolvePaint(theme, progressTrackColor) ?? theme.semantics.neutral.divider}
          trackStyle={progressTrackStyle}
        />
      </View>
    ),
    slides,
  });
}

interface RenderCarouselPresentationInput {
  readonly cardPile: React.ReactNode;
  readonly presentation: CarouselProps['presentation'];
  readonly slidePresentation: React.ReactNode;
  readonly slides: readonly CarouselSlide[];
}

/*** Select the requested presentation without changing Carousel selection state or slide order. */
function renderCarouselPresentation({
  cardPile,
  presentation,
  slidePresentation,
  slides,
}: RenderCarouselPresentationInput): React.ReactNode {
  if (slides.length === 0) return null;
  return presentation === 'card-pile' ? cardPile : slidePresentation;
}

interface CarouselCardPileProps {
  readonly activeIndex: number;
  readonly controlledWithoutHandler: boolean;
  readonly imageStyle: CarouselProps['imageStyle'];
  readonly renderImage: CarouselProps['renderImage'];
  readonly resizeMode: CarouselProps['resizeMode'];
  readonly slides: readonly CarouselSlide[];
  readonly testID: CarouselProps['testID'];
  readonly navigate: (index: number, direction: -1 | 1) => void;
}

/***
 * Present the selected card above its following cards while delegating selection to Carousel. Every
 * card has an opaque theme surface, so transparent slide content never shows the cards behind it, and
 * following cards are clipped to the selected card's size so only their lower edge peeks out.
 */
function CarouselCardPile({
  activeIndex,
  controlledWithoutHandler,
  imageStyle,
  renderImage,
  resizeMode,
  slides,
  testID,
  navigate,
}: CarouselCardPileProps) {
  const { theme } = useZoraTheme();
  const pileSlides = slides.slice(activeIndex, activeIndex + 3);
  const surfaceStyle = {
    backgroundColor: theme.semantics.surface.default,
    borderRadius: theme.radii.l,
  };
  const followingEdgeStyle = { borderColor: theme.semantics.neutral.divider, borderWidth: 1 };

  return (
    <CarouselSwipe
      enabled={!controlledWithoutHandler && slides.length > 1}
      style={pileStyles.swipe}
      onSwipe={(swipeDirection) => navigate(activeIndex + swipeDirection, swipeDirection)}
    >
      <View style={pileStyles.container} testID={testID}>
        {pileSlides.map((slide, pileIndex) => {
          const slideIndex = activeIndex + pileIndex;
          const offset = pileIndex * 12;
          return (
            <View
              accessibilityElementsHidden={pileIndex !== 0}
              importantForAccessibility={pileIndex === 0 ? 'auto' : 'no-hide-descendants'}
              key={slide.key}
              pointerEvents={pileIndex === 0 ? 'auto' : 'none'}
              style={[
                surfaceStyle,
                pileIndex === 0
                  ? pileStyles.activeCard
                  : [pileStyles.followingCard, followingEdgeStyle],
                {
                  transform: [{ translateY: offset }, { scale: 1 - pileIndex * 0.02 }],
                  zIndex: pileSlides.length - pileIndex,
                },
              ]}
              testID={testID ? `${testID}-pile-card-${slide.key}` : undefined}
            >
              {slide.source !== undefined ? (
                renderImage ? (
                  renderImage(slide, slideIndex)
                ) : (
                  <Image
                    accessibilityLabel={slide.alt}
                    accessible={Boolean(slide.alt)}
                    resizeMode={resizeMode}
                    source={typeof slide.source === 'string' ? { uri: slide.source } : slide.source}
                    style={imageStyle}
                  />
                )
              ) : null}
              {slide.content}
            </View>
          );
        })}
      </View>
    </CarouselSwipe>
  );
}

/*** Preserves explicit React slides while deriving stable slide identities from keyed manifest nodes. */
function resolveCarouselSlides(
  slides: CarouselProps['slides'],
  children: CarouselProps['children'],
): readonly CarouselSlide[] {
  if (slides !== undefined) return slides;
  validateCarouselSlideChildren(children);
  return React.Children.toArray(children).map((content) => ({
    content,
    key: getCarouselSlideKey(content),
  }));
}

/*** Validates original non-empty manifest children before React assigns positional keys. */
function validateCarouselSlideChildren(children: CarouselProps['children']): void {
  React.Children.forEach(children, (content) => {
    if (content !== null) getCarouselSlideKey(content);
  });
}

/*** Gets a stable React key from a validated manifest slide child. */
function getCarouselSlideKey(content: React.ReactNode): string {
  if (React.isValidElement(content) && content.key !== null) return String(content.key);
  throw new Error('Carousel manifest slide children require stable React keys.');
}

interface CarouselLayerProps {
  readonly active: boolean;
  readonly animate: boolean;
  readonly animateOnMount: boolean;
  readonly direction: -1 | 1;
  readonly imageStyle: CarouselProps['imageStyle'];
  readonly reducedMotion: boolean;
  readonly renderImage: CarouselProps['renderImage'];
  readonly resizeMode: CarouselProps['resizeMode'];
  readonly slide: CarouselSlide;
  readonly slideIndex: number;
  readonly transition: CarouselTransition;
  readonly width: number;
  readonly enterDurationMs?: CarouselProps['enterDurationMs'];
  readonly exitDurationMs?: CarouselProps['exitDurationMs'];
  readonly initialScale?: CarouselProps['initialScale'];
  readonly onImageLoad: () => void;
  readonly onTransitionComplete: (slideKey: string, immediate: boolean) => void;
}

/*** Keep departing slides mounted for an animated overlap without unmounting content. */
function CarouselLayer({
  slide,
  slideIndex,
  active,
  animate,
  animateOnMount,
  direction,
  enterDurationMs = 1200,
  exitDurationMs = 800,
  initialScale = 1.06,
  onImageLoad,
  onTransitionComplete,
  reducedMotion,
  renderImage,
  resizeMode,
  imageStyle,
  transition,
  width,
}: CarouselLayerProps) {
  const [opacity] = React.useState(() => new Animated.Value(active && !animateOnMount ? 1 : 0));
  const [scale] = React.useState(
    () => new Animated.Value(active && animateOnMount ? initialScale : 1),
  );
  const [offset] = React.useState(() => new Animated.Value(0));
  const hasMounted = React.useRef(false);
  const widthRef = React.useRef(width);

  React.useEffect(() => {
    widthRef.current = width;
  }, [width]);

  React.useEffect(() => {
    const firstRender = !hasMounted.current;
    hasMounted.current = true;
    if (firstRender && !animateOnMount) return;
    opacity.stopAnimation();
    scale.stopAnimation();
    offset.stopAnimation();
    if (!animate || reducedMotion || transition === 'none') {
      opacity.setValue(active ? 1 : 0);
      scale.setValue(1);
      offset.setValue(0);
      if (active) onTransitionComplete(slide.key, true);
      return;
    }
    if (transition === 'slide') {
      scale.setValue(1);
      if (active) {
        offset.setValue(direction * widthRef.current);
        opacity.setValue(1);
      }
      Animated.parallel([
        Animated.timing(offset, {
          toValue: active ? 0 : -direction * widthRef.current,
          duration: Math.max(0, active ? enterDurationMs : exitDurationMs),
          easing: Easing.bezier(0.4, 0, 0.2, 1),
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: active ? 1 : 0,
          duration: Math.max(0, active ? enterDurationMs : exitDurationMs),
          easing: (value) => Easing.linear(value),
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (active && finished) onTransitionComplete(slide.key, false);
      });
    } else if (active) {
      opacity.setValue(0);
      scale.setValue(initialScale);
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: Math.max(0, enterDurationMs),
          easing: Easing.bezier(0.4, 0, 0.2, 1),
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: Math.max(0, enterDurationMs),
          easing: Easing.bezier(0.4, 0, 0.2, 1),
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (finished) onTransitionComplete(slide.key, false);
      });
    } else {
      Animated.timing(opacity, {
        toValue: 0,
        duration: Math.max(0, exitDurationMs),
        easing: Easing.bezier(0.4, 0, 0.2, 1),
        useNativeDriver: true,
      }).start();
    }
    return () => {
      opacity.stopAnimation();
      scale.stopAnimation();
      offset.stopAnimation();
    };
  }, [
    active,
    animate,
    animateOnMount,
    direction,
    enterDurationMs,
    exitDurationMs,
    initialScale,
    offset,
    opacity,
    reducedMotion,
    scale,
    transition,
    onTransitionComplete,
    slide.key,
  ]);

  return (
    <Animated.View
      accessibilityElementsHidden={!active}
      importantForAccessibility={active ? 'auto' : 'no-hide-descendants'}
      pointerEvents={active ? 'auto' : 'none'}
      style={[StyleSheet.absoluteFill, { opacity, transform: [{ scale }, { translateX: offset }] }]}
    >
      {slide.source !== undefined ? (
        renderImage ? (
          renderCarouselImage(renderImage(slide, slideIndex), onImageLoad)
        ) : (
          <Image
            accessibilityLabel={slide.alt}
            accessible={Boolean(slide.alt)}
            resizeMode={resizeMode}
            source={typeof slide.source === 'string' ? { uri: slide.source } : slide.source}
            style={[StyleSheet.absoluteFill, imageStyle]}
            onLoad={onImageLoad}
          />
        )
      ) : null}
      {slide.content}
    </Animated.View>
  );
}

/*** Retain consumer image behavior while observing readiness for adjacent-slide preloading. */
function renderCarouselImage(image: React.ReactNode, onImageLoad: () => void): React.ReactNode {
  if (!React.isValidElement<{ onLoad?: (event: unknown) => void }>(image)) return image;
  const existingOnLoad = image.props.onLoad;
  return React.cloneElement(image, {
    onLoad: (event: unknown) => {
      existingOnLoad?.(event);
      onImageLoad();
    },
  });
}

/*** Return an immutable mounted-key set containing one requested slide. */
function ensureMountedSlide(mountedSlideKeys: ReadonlySet<string>, slideKey: string | undefined) {
  if (!slideKey || mountedSlideKeys.has(slideKey)) return mountedSlideKeys;
  return new Set([...mountedSlideKeys, slideKey]);
}

/*** Return the next slide key only after the active slide image is ready. */
function getPreloadedSlideKey(
  activeSlideKey: string | undefined,
  nextSlideKey: string | undefined,
  readySlideKeys: ReadonlySet<string>,
) {
  if (!activeSlideKey || !readySlideKeys.has(activeSlideKey)) return undefined;
  return nextSlideKey;
}

/*** Resolve the slide to preload without wrapping when looping is disabled. */
function getNextSlideIndex(index: number, length: number, loop: boolean): number | undefined {
  if (length < 2 || (!loop && index === length - 1)) return undefined;
  return (index + 1) % length;
}

/*** Clamp the initial server-rendered slide to the available slide collection. */
function normalizeSlideIndex(index: number, length: number): number {
  if (length === 0) return 0;
  return Math.min(Math.max(Math.trunc(index), 0), length - 1);
}

interface CarouselNavigationProps {
  readonly activeIndex: number;
  readonly controlledWithoutHandler: boolean;
  readonly testID: CarouselProps['testID'];
  readonly navigate: (index: number, direction: -1 | 1) => void;
}

interface CarouselControlsProps extends CarouselNavigationProps {
  readonly canNext: boolean;
  readonly canPrevious: boolean;
  readonly controlBackgroundColor: string;
  readonly controlColor: string;
  readonly controlsStyle: CarouselProps['controlsStyle'];
  readonly nextLabel: string;
  readonly previousLabel: string;
  readonly show: boolean;
}

/*** Render optional previous/next buttons without coupling the slide content to navigation. */
function CarouselControls({
  activeIndex,
  canNext,
  canPrevious,
  controlBackgroundColor,
  controlColor,
  controlledWithoutHandler,
  controlsStyle,
  navigate,
  nextLabel,
  previousLabel,
  show,
  testID,
}: CarouselControlsProps) {
  if (!show) return null;
  const buttonStyle = [styles.control, { backgroundColor: controlBackgroundColor }];
  const labelStyle = { color: controlColor, fontSize: 30 };
  return (
    <View pointerEvents="box-none" style={[styles.controls, controlsStyle]}>
      <Pressable
        accessibilityLabel={previousLabel}
        accessibilityRole="button"
        disabled={!canPrevious || controlledWithoutHandler}
        style={buttonStyle}
        testID={testID ? `${testID}-previous` : undefined}
        onPress={() => navigate(activeIndex - 1, -1)}
      >
        <Text style={labelStyle}>{'‹'}</Text>
      </Pressable>
      <Pressable
        accessibilityLabel={nextLabel}
        accessibilityRole="button"
        disabled={!canNext || controlledWithoutHandler}
        style={buttonStyle}
        testID={testID ? `${testID}-next` : undefined}
        onPress={() => navigate(activeIndex + 1, 1)}
      >
        <Text style={labelStyle}>{'›'}</Text>
      </Pressable>
    </View>
  );
}

interface CarouselIndicatorsProps extends CarouselNavigationProps {
  readonly activeColor: string;
  readonly idleColor: string;
  readonly indicatorsStyle: CarouselProps['indicatorsStyle'];
  readonly show: boolean;
  readonly slides: readonly CarouselSlide[];
}

/*** Render accessible selection dots for the currently controlled slide. */
function CarouselIndicators({
  activeIndex,
  activeColor,
  controlledWithoutHandler,
  idleColor,
  indicatorsStyle,
  navigate,
  show,
  slides,
  testID,
}: CarouselIndicatorsProps) {
  if (!show) return null;
  return (
    <View pointerEvents="box-none" style={[styles.indicators, indicatorsStyle]}>
      {slides.map((slide, slideIndex) => (
        <Pressable
          accessibilityLabel={`Go to slide ${slideIndex + 1} of ${slides.length}`}
          accessibilityRole="button"
          accessibilityState={{ selected: slideIndex === activeIndex }}
          disabled={controlledWithoutHandler}
          key={slide.key}
          style={[
            styles.indicator,
            {
              backgroundColor: slideIndex === activeIndex ? activeColor : idleColor,
              width: slideIndex === activeIndex ? 24 : 8,
            },
          ]}
          testID={testID ? `${testID}-indicator-${slideIndex}` : undefined}
          onPress={() => navigate(slideIndex, slideIndex < activeIndex ? -1 : 1)}
        />
      ))}
    </View>
  );
}

interface CarouselProgressProps {
  readonly height: number;
  readonly indicatorColor: string;
  readonly indicatorStyle: CarouselProps['progressIndicatorStyle'];
  readonly progress: Animated.Value;
  readonly show: boolean;
  readonly testID: CarouselProps['testID'];
  readonly trackColor: string;
  readonly trackStyle: CarouselProps['progressTrackStyle'];
}

/*** Render an optional linear autoplay timer without adding any required UI to slides. */
function CarouselProgress({
  height,
  indicatorColor,
  indicatorStyle,
  progress,
  show,
  testID,
  trackColor,
  trackStyle,
}: CarouselProgressProps) {
  if (!show) return null;
  return (
    <View
      pointerEvents="none"
      style={[styles.progress, { height, backgroundColor: trackColor }, trackStyle]}
      testID={testID ? `${testID}-progress` : undefined}
    >
      <Animated.View
        style={[
          {
            height: '100%',
            width: '100%',
            transformOrigin: 'left center',
            transform: [{ scaleX: progress }],
            backgroundColor: indicatorColor,
          },
          indicatorStyle,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  controls: {
    alignItems: 'center',
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    left: 14,
    position: 'absolute',
    right: 14,
    top: 0,
  },
  control: {
    alignItems: 'center',
    borderRadius: 22,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  indicators: {
    alignItems: 'center',
    bottom: 24,
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
    left: 0,
    position: 'absolute',
    right: 0,
  },
  indicator: { borderRadius: 8, height: 8 },
  progress: { bottom: 0, left: 0, overflow: 'hidden', position: 'absolute', right: 0 },
});

const pileStyles = StyleSheet.create({
  activeCard: { position: 'relative' },
  container: { overflow: 'visible', paddingBottom: 24, position: 'relative', width: '100%' },
  followingCard: {
    bottom: 24,
    left: 0,
    overflow: 'hidden',
    position: 'absolute',
    right: 0,
    top: 0,
    transformOrigin: 'center bottom',
  },
  swipe: { position: 'relative' },
});
