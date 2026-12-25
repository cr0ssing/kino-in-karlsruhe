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

import { ActionIcon, alpha, Card, CardSection, Overlay, Tooltip, Image, Box, Center, Text } from "@mantine/core";
import type { Movie } from "~/../prisma/generated/prisma/client";
import { IconCheck } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import styles from "./MoviePoster.module.css";

import { localImage, tmdbImage } from "./artwork";

type MoviePosterProps = {
  highlighted: boolean;
  scrollToHighlight?: boolean;
  movie: MovieElement;
  grid?: boolean;
  eager: boolean;
  filteredMoviesCount: number;
  moviesCount: number;
  toggleMovie: (movieId: number) => void;
  openMovieModal: (movieId: number) => void;
}

type MovieElement = Movie & { enabled: boolean };

const posterSizes = "(min-width: 88em) 150px, (min-width: 75em) 140px, (min-width: 62em) 130px, (min-width: 48em) 120px, (min-width: 36em) 110px";

type PosterProps = {
  posterUrl: string | null;
  title: string;
  isLocal: boolean;
  eager: boolean;
  sizes: string;
};

export function MoviePosterImage({
  posterUrl, title, isLocal, eager,
  sizes,
}: PosterProps) {
  const [failed, setFailed] = useState(false);

  if (!posterUrl || failed) {
    return <Center bg="var(--mantine-color-default-hover)" p="xs" style={{ aspectRatio: "2 / 3" }}>
      <Text ta="center" size="sm" lineClamp={4} style={{ overflowWrap: "anywhere" }}>{title}</Text>
    </Center>;
  }

  // Keep the placeholder behind the image so it can paint before hydration.
  return <Box bg="var(--mantine-color-default-hover)" style={{ aspectRatio: "2 / 3" }}>
    <Image
      src={isLocal ? localImage(posterUrl) : tmdbImage(posterUrl, 342)}
      srcSet={isLocal ? undefined : [154, 185, 342, 500]
        .map(width => `${tmdbImage(posterUrl, width)} ${width}w`).join(", ")}
      sizes={isLocal ? undefined : sizes}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fit="contain"
      h="100%"
      alt={title}
      onError={() => setFailed(true)}
    />
  </Box>;
}

export default function MoviePoster({ highlighted, scrollToHighlight, movie, grid, eager, filteredMoviesCount, moviesCount, toggleMovie, openMovieModal }: MoviePosterProps) {
  const card = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (highlighted && scrollToHighlight) {
      card.current?.scrollIntoView({ block: "nearest" });
    }
  }, [highlighted, scrollToHighlight]);

  return <Tooltip label={movie.title}>
    <Card
      ref={card}
      aria-current={highlighted || undefined}
      className={highlighted ? styles.highlighted : undefined}
      withBorder
      onClick={() => openMovieModal(movie.id)}
      style={{ cursor: "pointer" }}
    >
      <CardSection>
        <MoviePosterImage
          key={movie.posterUrl}
          eager={eager}
          sizes={grid ? `${posterSizes}, (min-width: 400px) 20vw, 25vw` : `${posterSizes}, 33vw`}
          posterUrl={movie.posterUrl}
          title={movie.title}
          isLocal={movie.tmdbId === null}
        />
        {!movie.enabled && <Overlay color="rgb(255,255,255)" backgroundOpacity={0.7} zIndex={90} />}
        <Tooltip
          label={
            filteredMoviesCount === moviesCount
              ? "Nur diesen Film einblenden"
              : movie.enabled
                ? filteredMoviesCount === 1
                  ? "Alle einblenden"
                  : "Ausblenden"
                : "Einblenden"}>
          <ActionIcon
            variant="filled"
            radius="xl"
            size="sm"
            pos="absolute"
            bg={alpha("var(--mantine-primary-color-filled)", 0.5)}
            bottom={8}
            right={8}
            onClick={(e) => {
              e.stopPropagation();
              toggleMovie(movie.id);
            }}
            style={{ zIndex: 100 }}
          >
            {movie.enabled && <IconCheck size={13} />}
          </ActionIcon>
        </Tooltip>
      </CardSection>
    </Card>
  </Tooltip>
}
