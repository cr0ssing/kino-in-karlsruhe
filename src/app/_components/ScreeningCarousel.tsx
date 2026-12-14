/**
 * Copyright (C) 2025 Robin Lamberti.
 * 
 * This file is part of kino-in-karlsruhe.
 * 
 * kino-in-karlsruhe is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 * 
 * kino-in-karlsruhe is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 * 
 * You should have received a copy of the GNU Affero General Public License
 * along with kino-in-karlsruhe. If not, see <http://www.gnu.org/licenses/>.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Carousel, CarouselSlide } from "@mantine/carousel";
import { ActionIcon, alpha, Box, Card, CardSection, Center, Flex, lighten, Loader, LoadingOverlay, Stack, Text, Tooltip } from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import type { EmblaCarouselType } from "embla-carousel";
import type { Cinema, Movie, Screening } from "~/../prisma/generated/prisma/client";
import dayjs from "dayjs";
import "dayjs/locale/de";
import "dayjs/plugin/minMax";

import { api } from "~/trpc/react";
import AddToCalendarModal from "./AddToCalendarModal";
import { useViewportWidth } from "./ViewportSizeContext";


const dayAmount = 8;
const minDays = 7;
const columnWidth = 85;
const dayHeaderHeight = 25;
const dayGap = 10;
// distance from the top of a day column to its first screening card
const cardsOffset = dayHeaderHeight + dayGap;
const controlSize = 28;
// below this width the modal is shown fullscreen (see MovieModal) and the carousel uses the whole width
const compactWidth = 600;
// side margin of the carousel's content, aligned with the modal's title
const sideMargin = 16;
// distance of the controls placed on top of the carousel from its edges on phones
const controlsOffset = 8;
// the next days are loaded once the user scrolls this close to the last loaded day
const prefetchDays = 4;


export default function ScreeningCarousel({ movieId, startDate, onHeightUpdated, scrollContainer, stickyHeaderBottom }: {
  movieId?: number,
  startDate: Date,
  onHeightUpdated: (height: number) => void,
  scrollContainer: HTMLElement | null,
  /** bottom edge of the modal's sticky header (relative to the top of the modal) when the modal is scrolled */
  stickyHeaderBottom: number,
}) {
  const { data, isLoading: screeningsLoading, isFetching, fetchNextPage, hasNextPage } = api.screening.getInfiniteScreenings.useInfiniteQuery({
    dayAmount,
    movieId: movieId!
  }, {
    initialCursor: startDate,
    getNextPageParam: (lastPage) => lastPage.cursor,
    enabled: movieId !== null && startDate !== null,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const screeningsByDay = useMemo(() => {
    const screenings = data?.pages.flatMap(page => page.screenings) ?? [];
    const endDate = dayjs.max(screenings.map(s => dayjs(s.startTime)));

    const days = new Map(Array.from({ length: Math.max(dayjs(endDate).diff(startDate, 'day') + 2, minDays) })
      .map((_, i) => dayjs(startDate).add(i, 'day').format('YYYY-MM-DD'))
      .map(day => [day, [] as typeof screenings]));

    screenings?.forEach(screening => days.get(dayjs(screening.startTime).format('YYYY-MM-DD'))?.push(screening));

    const screeningsByDay: [string, typeof screenings][] = [];

    let onHold = [];
    for (const entry of days.entries()) {
      if (entry[1].length === 0) {
        onHold.push(entry);
      } else {
        if (onHold.length >= dayAmount) {
          // push placeholder
          screeningsByDay.push(["Placeholder", []]);
        } else {
          screeningsByDay.push(...onHold);
        }
        screeningsByDay.push(entry);
        onHold = [];
      }
    }
    while (screeningsByDay.length < minDays && onHold.length > 0) {
      screeningsByDay.push(onHold.shift()!);
    }
    return screeningsByDay;
  }, [data, startDate]);

  useEffect(() => {
    // elements are 85px tall gap is 9px tall. header is 25px
    onHeightUpdated(25 + Math.max(...screeningsByDay.map(([_, screenings]) => screenings?.length ?? 0)) * 94);
  }, [screeningsByDay, onHeightUpdated]);

  const [embla, setEmbla] = useState<EmblaCarouselType | null>(null);

  const [firstSlide, setFirstSlide] = useState<boolean>(true);
  const [lastSlide, setLastSlide] = useState<boolean>(false);

  const syncControls = useCallback((index: number, api: EmblaCarouselType) => {
    const visibleSlides = api.slidesInView();
    const visibleLastSlide = visibleSlides.includes(screeningsByDay.length - 1);

    setFirstSlide(index === 0);
    setLastSlide(visibleLastSlide && !hasNextPage);
  }, [hasNextPage, screeningsByDay.length]);

  const onScroll = useCallback((index: number) => {
    if (embla) {
      syncControls(index, embla);
    }
  }, [embla, syncControls]);

  // Embla reinitializes when days are added and then jumps to the closest day, which stops a swipe that
  // is still moving and is noticeable with free scrolling. Restore where it was and keep the momentum,
  // like embla's infinite scroll example does.
  useEffect(() => {
    if (!embla) {
      return;
    }

    let previousEngine = embla.internalEngine();
    const restoreScrollState = () => {
      const engine = embla.internalEngine();
      if (engine === previousEngine) {
        return;
      }
      const location = previousEngine.location.get();
      (["scrollBody", "location", "offsetLocation", "previousLocation", "target"] as const).forEach(module => {
        Object.assign(engine[module], previousEngine[module]);
      });
      engine.translate.to(location);
      engine.index.set(engine.scrollTarget.byDistance(0, false).index);
      engine.animation.start();
      previousEngine = engine;
    };

    embla.on("reInit", restoreScrollState);
    return () => {
      embla.off("reInit", restoreScrollState);
    };
  }, [embla]);

  // Load the next days before the user reaches the last loaded day, so swiping across many days
  // doesn't stop at the end of what's loaded.
  useEffect(() => {
    if (!embla || !hasNextPage || isFetching) {
      return;
    }

    const prefetch = () => {
      const lastVisible = Math.max(...embla.slidesInView());
      if (lastVisible >= screeningsByDay.length - 1 - prefetchDays) {
        void fetchNextPage();
      }
    };

    prefetch();
    embla.on("slidesInView", prefetch);
    return () => {
      embla.off("slidesInView", prefetch);
    };
  }, [embla, hasNextPage, isFetching, fetchNextPage, screeningsByDay.length]);

  // Only jump back to the first day when a different movie is shown. This must not depend on
  // `syncControls`, which changes whenever more days are loaded and would reset the scroll position.
  const syncControlsRef = useRef(syncControls);
  useEffect(() => {
    syncControlsRef.current = syncControls;
  }, [syncControls]);

  useEffect(() => {
    if (embla) {
      embla.scrollTo(0);
      requestAnimationFrame(() => {
        syncControlsRef.current(0, embla);
      });
    }
  }, [embla, movieId]);

  useEffect(() => {
    if (embla) {
      requestAnimationFrame(() => {
        syncControls(embla.selectedScrollSnap(), embla);
      });
    }
  }, [embla, hasNextPage, screeningsByDay.length, syncControls]);

  const handleNext = useCallback(() => {
    if (!embla) {
      return;
    }

    const isAtLoadedEnd =
      embla.slidesInView().includes(screeningsByDay.length - 1) || !embla.canScrollNext();

    if (hasNextPage && isAtLoadedEnd) {
      void fetchNextPage().then(() => {
        requestAnimationFrame(() => {
          embla.scrollNext();
          syncControls(embla.selectedScrollSnap(), embla);
        });
      });
      return;
    }

    embla.scrollNext();
  }, [embla, fetchNextPage, hasNextPage, screeningsByDay.length, syncControls]);
  const handlePrev = useCallback(() => embla?.scrollPrev(), [embla]);

  // The controls are centered on the visible part of the screening cards, so they stay in the middle
  // of the screen while scrolling through days with more cards than fit into the modal.
  // They are positioned with `position: sticky`, so the browser keeps them in place while scrolling
  // (scroll events lag behind momentum scrolling on iOS). The sticky offset is only recalculated here,
  // and it stays constant while the cards fill the whole visible area.
  const [rowsElement, setRowsElement] = useState<HTMLDivElement | null>(null);
  const [controlStickyTop, setControlStickyTop] = useState<number | null>(null);

  useEffect(() => {
    if (!rowsElement || !scrollContainer) {
      return;
    }

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rows = rowsElement.getBoundingClientRect();
        const containerTop = scrollContainer.getBoundingClientRect().top + scrollContainer.clientTop;
        const containerBottom = containerTop + scrollContainer.clientHeight;
        const cardsTop = rows.top + cardsOffset;
        // only the days currently shown count, a later day with many screenings shouldn't move the controls
        // the last card of a day, a day's column spans the whole height of the carousel
        const visibleDays = embla
          ? embla.slidesInView().map(index => embla.slideNodes()[index]?.firstElementChild?.lastElementChild).filter(day => !!day)
          : [];
        const cardsBottom = visibleDays.length > 0
          ? Math.max(...visibleDays.map(day => day.getBoundingClientRect().bottom))
          : rows.bottom;
        // the sticky day headers cover the cards right below the modal's header
        const visibleTop = Math.max(cardsTop, containerTop + stickyHeaderBottom + cardsOffset);
        // days without screenings: keep the controls next to the first row
        const visibleBottom = Math.max(visibleTop + controlSize, Math.min(cardsBottom, containerBottom));
        // round to avoid sub-pixel jitter
        setControlStickyTop(Math.round((visibleTop + visibleBottom) / 2 - containerTop - controlSize / 2));
      });
    };

    update();
    scrollContainer.addEventListener("scroll", update, { passive: true });
    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(rowsElement);
    resizeObserver.observe(scrollContainer);
    embla?.on("slidesInView", update).on("reInit", update);

    return () => {
      cancelAnimationFrame(frame);
      scrollContainer.removeEventListener("scroll", update);
      resizeObserver.disconnect();
      embla?.off("slidesInView", update).off("reInit", update);
    };
  }, [rowsElement, scrollContainer, stickyHeaderBottom, embla]);

  function carouselControl(direction: "previous" | "next") {
    const disabled = direction === "previous" ? firstSlide : lastSlide;
    return (
      // The sticky controls can't leave this wrapper, which spans the screening cards. On phones it is
      // placed on top of the carousel's edge, like the controls of the movie carousel on the main page.
      <Flex
        direction="column"
        pt={cardsOffset}
        style={compact ? {
          position: "absolute",
          top: 0,
          bottom: 0,
          [direction === "previous" ? "left" : "right"]: controlsOffset,
          zIndex: 2,
          pointerEvents: "none",
        } : { flexShrink: 0 }}
      >
        <ActionIcon
          pos="sticky"
          size={controlSize}
          radius={compact ? "xl" : undefined}
          style={{
            top: controlStickyTop ?? 0,
            visibility: controlStickyTop === null ? "hidden" : undefined,
            ...(compact ? {
              backgroundColor: alpha("var(--mantine-primary-color-filled)", 0.7),
              color: "white",
              boxShadow: "var(--mantine-shadow-md)",
              pointerEvents: disabled ? "none" : "all",
              // there is nothing to scroll to in this direction, don't cover the screenings
              opacity: disabled ? 0 : 1,
              transition: "opacity 150ms ease",
            } : undefined),
          }}
          disabled={disabled}
          onClick={direction === "previous" ? handlePrev : handleNext}
          aria-label={direction === "previous" ? "Vorherige Tage" : "Nächste Tage"}
        >
          {direction === "previous" ? <IconChevronLeft /> : <IconChevronRight />}
        </ActionIcon>
      </Flex>
    );
  }

  // the day headers stick below the modal's header while scrolling through the screenings
  const dayHeaderProps = {
    pos: "sticky",
    top: stickyHeaderBottom,
    ta: "center",
    fw: 700,
    w: columnWidth,
    h: dayHeaderHeight,
    bg: "var(--mantine-color-body)",
    style: { zIndex: 1 },
  } as const;

  // On phones the carousel spans the whole width, so it can be swiped anywhere, and the arrows are placed on top of it.
  const viewportWidth = useViewportWidth();
  const compact = viewportWidth > 0 && viewportWidth < compactWidth;
  // On touch screens a swipe keeps scrolling with its momentum instead of snapping to the next day.
  const touch = useMediaQuery("(pointer: coarse)") ?? false;

  const [isCalendarOpen, { open: openCalendar, close: closeCalendar }] = useDisclosure(false);
  const [screening, setScreening] = useState<Screening & { movie: Movie, cinema: Cinema } | null>(null);

  return <>
    {screening && <AddToCalendarModal
      isOpen={isCalendarOpen}
      close={closeCalendar}
      screening={screening}
      cinema={screening.cinema}
      properties={screening.properties}
    />}
    {screeningsLoading ?
      <Center><Loader mt="sm" /></Center> :
      <Flex ref={setRowsElement} justify="center" mx={compact ? 0 : sideMargin} gap="xs">
        {screeningsByDay.length > 0 ?
          <>
            {!compact && carouselControl("previous")}
            {/* The loading overlay must stay outside of the carousel: embla treats every child of its
                container as a slide, so mounting the overlay there reinitializes the carousel while it
                scrolls and makes it jump back to the first day. */}
            <Box pos="relative" maw={compact ? "100%" : "calc(100% - 80px)"}>
              <Carousel
                slideSize={columnWidth}
                slideGap="10px"
                withIndicators={false}
                withControls={false}
                getEmblaApi={setEmbla}
                // `clip` instead of `hidden` keeps the viewport from becoming a scroll container,
                // so the day headers stick to the top of the modal instead of the carousel
                styles={{
                  viewport: { overflowX: "clip", overflowY: "visible" },
                  // keeps the first and last day aligned with the modal's content while the carousel spans the whole width
                  container: compact ? { paddingInline: sideMargin } : undefined,
                }}
                emblaOptions={{
                  align: "start",
                  slidesToScroll: 1,
                  dragFree: touch,
                  // a day that only touches the edge of the carousel doesn't count as visible
                  inViewThreshold: 0.05,
                }}
                // style={{ flex: 1 }} // makes the carousel not fit to its size
                onSlideChange={onScroll}
              >
                {screeningsByDay.map(([day, screenings], index) => {
                  return (
                    <CarouselSlide key={"slide-" + index}>
                      {/* spans the whole height of the carousel, so the header of a day with few screenings stays visible too */}
                      <Stack key={"day-" + index} gap={dayGap} h="100%">
                        {day === "Placeholder" ?
                          <Text {...dayHeaderProps}>...</Text>
                          : <>
                            <Text key={"day-" + day} {...dayHeaderProps}>
                              {dayjs(day).locale('de').format('dd, DD.MM.')}
                            </Text>
                            {screenings?.map(screening => {
                              return <Card
                                key={"screening-" + screening.id}
                                withBorder
                                w={columnWidth}
                                c="black"
                                bg={lighten(screening.cinema.color, .6)}
                                style={{
                                  cursor: "pointer",
                                }}
                                onClick={() => {
                                  setScreening(screening);
                                  openCalendar();
                                }}
                              >
                                <CardSection p="xs">
                                  <Stack align="center" gap={0}>
                                    <Text ta="center" fw={500}>{dayjs(screening.startTime).format('HH:mm')}</Text>
                                    <Text ta="center" fz="xs">{screening.cinema.name}</Text>
                                    <Tooltip
                                      label={screening.properties.length > 0 ? screening.properties.join(', ') : 'Vorführung hat keine besonderen Eigenschaften'}
                                    >
                                      <Text ta="center" fz="xs" lineClamp={1}>
                                        {screening.properties.length > 0 ? screening.properties.join(', ') : '-'}
                                      </Text>
                                    </Tooltip>
                                  </Stack>
                                </CardSection>
                              </Card>
                            })}
                          </>
                        }
                      </Stack>
                    </CarouselSlide>
                  )
                })}
              </Carousel>
              {compact && carouselControl("previous")}
              {compact && carouselControl("next")}
              <LoadingOverlay overlayProps={{ center: true }} visible={isFetching} />
            </Box>

            {!compact && carouselControl("next")}
          </>
          : <Text fz="lg" style={{ zIndex: 0 }}>Keine bevorstehenden Vorführungen gefunden.</Text>}
      </Flex>}
  </>
}
