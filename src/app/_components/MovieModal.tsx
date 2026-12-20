/**
 * Copyright (C) 2024 Robin Lamberti.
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
import { useCallback, useContext, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Badge, Box, Card, CardSection, Center, CloseButton, Divider, Group, Loader, ModalContent, ModalOverlay, ModalRoot, Overlay, Stack, Title } from "@mantine/core";
import { useElementSize, useViewportSize } from "@mantine/hooks";
import { IconPlayerPlay, IconCalendar } from "@tabler/icons-react";
import dayjs from "dayjs";
import "dayjs/locale/de";
import "dayjs/plugin/minMax";

import { api } from "~/trpc/react";

import { MoviePosterImage } from "./MoviePoster";
import { ViewportSize, ViewportSizeContext } from "./ViewportSizeContext";
import ScreeningCarousel from "./ScreeningCarousel";
import { statusBarBlurHeight, statusBarBlurOverlap, useSafeAreaInsetTop } from "./useSafeAreaInsetTop";


const headerHeight = 130;
const topOffeset = 150;
// offset of the close button and the badges from the top of the modal when it is scrolled
const stickyTop = 16;
const closeButtonSize = 28;
// height of the badges (size "sm"), the close button is centered on their row
const badgeHeight = 18;
// space kept free next to the badges for the close button (size + margin + gap)
const closeButtonSpace = closeButtonSize + 16 + 8;
// gap between the close button and the header (Stack's default gap "md")
const closeButtonGap = 16;
const posterBreakpoint = ViewportSize.tight;


export default function MovieModal({ movieId, close }: { movieId: number | null, close: () => void }) {
  const startDate = useMemo(() => dayjs().startOf('day').toDate(), []);

  const { data: movie, isLoading: movieLoading } = api.movie.getById.useQuery({ id: movieId! }, {
    enabled: movieId !== null,
  });


  const { width: viewportWidth, height: viewportHeight } = useViewportSize();
  const viewportSize = useContext(ViewportSizeContext);
  const [scrollY, setScrollY] = useState(0);
  const { ref: posterRef, height: posterHeight } = useElementSize();
  const [carouselHeight, setCarouselHeight] = useState(0);
  const [scrollContainer, setScrollContainer] = useState<HTMLDivElement | null>(null);

  const fullScreen = viewportWidth < 600;
  // The fullscreen modal extends below the status bar of the PWA on iOS, which blurs the status bar and
  // a band below it. The backdrop fills that area, everything else is kept clear of it.
  const safeAreaInsetTop = useSafeAreaInsetTop();
  const statusBarHeight = fullScreen ? safeAreaInsetTop : 0;
  const topInset = statusBarHeight > 0 ? statusBarHeight + statusBarBlurHeight : 0;
  // how far the header is moved down to make room for the backdrop below the status bar
  const headerShift = topInset;
  const backdropHeight = topOffeset + headerShift;
  // the badges of the stuck header sit right below the blurred band
  const contentTop = topInset > 0 ? topInset : stickyTop;
  const closeButtonTop = contentTop + (badgeHeight - closeButtonSize) / 2;
  // the header's content starts a bit below the band, where the blur fades out
  const backdropBandHeight = topInset - statusBarBlurOverlap;

  // The title block (badges, title and divider) is aligned to the bottom of the header and grows with
  // long titles that wrap. The header sticks so that the badges end up next to the close button.
  const { ref: titleRef, height: titleHeight } = useElementSize();
  // the padding makes sure the stuck header also covers the area above the badges
  // without a backdrop there's no space reserved for it above the title
  const hasBackdrop = !!movie?.backdropUrl;
  const headerBlockHeight = Math.max(hasBackdrop ? headerHeight + headerShift : 0, titleHeight + contentTop);
  const headerStickyTop = contentTop - (headerBlockHeight - titleHeight);
  const stickyHeaderBottom = headerStickyTop + headerBlockHeight;
  // the header gets an opaque background once the screenings reach it, so they don't show through it
  const headerRef = useRef<HTMLDivElement>(null);
  const [headerOpaque, setHeaderOpaque] = useState(false);
  const headerFilled = headerOpaque || scrollY >= headerHeight;
  // the blurred band at the top keeps showing the backdrop while the screenings scroll below it,
  // until the header gets its background and covers it
  const backdropBand = hasBackdrop && topInset > 0;

  const getHeight = useCallback(() =>
    !viewportSize || viewportSize >= posterBreakpoint
      ? Math.max(carouselHeight + 222, posterHeight + 66) - topOffeset
      : Math.max(carouselHeight + 222, viewportHeight) - topOffeset,
    [carouselHeight, posterHeight, viewportHeight, viewportSize]
  );

  return movieId !== null &&
    <ModalRoot
      size={Math.min(viewportWidth * 0.8, 1280)}
      opened={movie !== null}
      onClose={close}
      centered
      fullScreen={fullScreen}
      removeScrollProps={{
        allowPinchZoom: true
      }}
    >
      <ModalOverlay blur={3} backgroundOpacity={0.55} />
      {movieLoading ? <Center><Loader /></Center> : movie && <ModalContent
        ref={setScrollContainer}
        style={{ display: "flex", flexDirection: "column" }}
        bg="var(--mantine-color-body)"
        onScroll={(e: React.UIEvent<HTMLDivElement>) => {
          setScrollY(e.currentTarget.scrollTop);
          const screenings = headerRef.current?.nextElementSibling;
          if (headerRef.current && screenings) {
            setHeaderOpaque(screenings.getBoundingClientRect().top <= headerRef.current.getBoundingClientRect().bottom + 1);
          }
        }}
      >
        {/* Pinned to the top of the modal (the negative margin keeps it out of the layout),
            the fade and the solid background below it scroll over it.
            The second copy is cut to the blurred band at the top and stays above the content. */}
        {movie.backdropUrl && [false, ...(backdropBand ? [true] : [])].map(band => <Box
          key={band ? "backdrop-band" : "backdrop"}
          aria-hidden
          pos="sticky"
          top={0}
          w="100%"
          h={backdropHeight}
          mb={-backdropHeight}
          bg={movie.tmdbId === null
            ? `url(${movie.backdropUrl})`
            : `url(https://image.tmdb.org/t/p/w1920_and_h800_multi_faces${movie.backdropUrl})`}
          bgsz="cover"
          bgr="no-repeat"
          bgp="center"
          style={band ? { zIndex: 1, clipPath: `inset(0 0 ${backdropHeight - backdropBandHeight}px 0)` } : undefined}
        />)}
        <Box key="header">
          {scrollY >= headerHeight && <Overlay
            pos="sticky"
            top={0}
            left={0}
            color="var(--mantine-color-body)"
            backgroundOpacity={1}
          />}
          <Overlay
            gradient={"linear-gradient(0deg, var(--mantine-color-body) 13%, rgba(0, 0, 0, 0) 100%)"}
            top={topInset}
            h={headerHeight + 20 + headerShift - topInset}
            style={{
              zIndex: 0,
            }} />
          <Box h={getHeight()} pos="absolute" top={backdropHeight}
            w="100%"
            bg="var(--mantine-color-body)" />
        </Box>
        <Group
          wrap="nowrap"
          align="start"
          style={{ flex: "1 0 auto" }}
          mt={hasBackdrop ? "md" : 0}
          mb={fullScreen ? 0 : "md"}
          gap={0}
        >
          {viewportSize && viewportSize >= posterBreakpoint &&
            <Card ref={posterRef} ml="md" withBorder shadow="xl" w="20%" pos="sticky" top={16}>
              <CardSection>
                <MoviePosterImage aria-label="Poster" posterUrl={movie.posterUrl} title={movie.title} isLocal={movie.tmdbId === null} />
              </CardSection>
            </Card>}
          <Stack
            style={{ alignSelf: "stretch" }}
            w={viewportSize && viewportSize >= posterBreakpoint ? "80%" : "100%"}
          >
            {/* without a backdrop the header moves up next to the close button */}
            <Group
              mr="md"
              mb={hasBackdrop ? undefined : -(closeButtonSize + closeButtonGap)}
              justify="end"
              pos="sticky"
              top={closeButtonTop}
              style={{ zIndex: 3 }}
            >
              <CloseButton aria-label="Schließen" c="bright" onClick={close} />
            </Group>
            <Group
              ref={headerRef}
              align="end"
              pt={contentTop}
              mih={hasBackdrop ? headerHeight + headerShift : undefined}
              pos="sticky"
              top={headerStickyTop}
              style={{
                zIndex: 2,
                transition: "background-color 150ms ease",
                backgroundColor: headerFilled ? "var(--mantine-color-body)" : "transparent",
                // covers the status bar once the backdrop is hidden (the header's top is above the modal when stuck)
                ...((headerFilled || !hasBackdrop) && {
                  backgroundImage: "linear-gradient(var(--status-bar-color), var(--status-bar-color))",
                  backgroundSize: `100% ${statusBarHeight - headerStickyTop}px`,
                  backgroundRepeat: "no-repeat",
                }),
              }}
            >
              <Stack ref={titleRef} flex={1} gap={2}>
                <Stack ml="md" gap={6}>
                  <Group mb={3} gap="xs" pr={closeButtonSpace}>
                    {movie.releaseDate &&
                      <Badge aria-label="Startdatum" size="sm" variant="light" leftSection={<IconCalendar size={13} />}>
                        {dayjs(movie.releaseDate).locale('de').format('DD.MM.YYYY')}
                      </Badge>}
                    {movie.length &&
                      <Badge aria-label="Länge" size="sm" variant="light" leftSection={<IconPlayerPlay size={13} />}>
                        {movie.length} Minuten
                      </Badge>}
                    {movie.tmdbId && <>
                      <Badge
                        aria-label="TMDB-Link"
                        size="sm"
                        component={Link}
                        href={`https://www.themoviedb.org/movie/${movie.tmdbId}`}
                        target="_blank"
                        variant="outline"
                        style={{
                          cursor: "pointer",
                        }}
                      >
                        TMDB
                      </Badge>
                      <Badge
                        aria-label="Letterboxd-Link"
                        size="sm"
                        component={Link}
                        href={`https://letterboxd.com/tmdb/${movie.tmdbId}`}
                        target="_blank"
                        variant="outline"
                        style={{
                          cursor: "pointer",
                        }}
                      >
                        LBXD
                      </Badge>
                    </>}
                  </Group>
                  <Title
                    aria-label="Titel"
                    order={2}
                  >
                    {movie.title}
                  </Title>
                </Stack>
                <Divider />
              </Stack>
            </Group>
            <ScreeningCarousel movieId={movieId} startDate={startDate} onHeightUpdated={setCarouselHeight} scrollContainer={scrollContainer} stickyHeaderBottom={stickyHeaderBottom} />
          </Stack>
        </Group>
      </ModalContent>}
    </ModalRoot >;
}
