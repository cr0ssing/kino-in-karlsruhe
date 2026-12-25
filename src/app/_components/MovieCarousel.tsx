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

import { Carousel, CarouselSlide } from '@mantine/carousel';
import { alpha } from '@mantine/core';
import type { EmblaCarouselType } from 'embla-carousel';
import type { Movie } from '~/../prisma/generated/prisma/client';
import { useEffect, useState } from "react";
import MoviePoster from "./MoviePoster";

interface MovieCarouselProps {
  movies: Movie[];
  filteredMovies: number[];
  toggleMovie: (movieId: number) => void;
  searchIndex: number;
  setOpenedMovie: (movieId: number) => void;
}

export default function MovieCarousel({ searchIndex, movies, filteredMovies, toggleMovie, setOpenedMovie }: MovieCarouselProps) {
  // TODO adjust this to breakpoints
  const toShow = 6;

  const [emblaApi, setEmblaApi] = useState<EmblaCarouselType | null>(null);

  useEffect(() => {
    emblaApi?.scrollTo(0);
  }, [movies, emblaApi]);

  useEffect(() => {
    if (searchIndex !== -1) emblaApi?.scrollTo(searchIndex);
  }, [searchIndex, movies, emblaApi]);

  return (
    <>
      <Carousel
        slideSize={{ xl: "150px", lg: "140px", md: "130px", sm: "120px", xs: "110px", base: `${100 / 3}%` }}
        slideGap="sm"
        styles={{ control: { backgroundColor: alpha("var(--mantine-primary-color-filled)", 0.7), color: "white", border: "0px" } }}
        withIndicators={false}
        withControls={movies.length > toShow}
        getEmblaApi={setEmblaApi}
        emblaOptions={{
          align: "start",
          slidesToScroll: 1,
          loop: true,
          dragFree: movies.length > toShow,
        }}
      >
        {movies.map(movie => ({ ...movie, enabled: filteredMovies.includes(movie.id) })).map((movie, index) => (
          <CarouselSlide key={movie.id}>
            <MoviePoster
              highlighted={index === searchIndex}
              eager={index < 3}
              movie={movie}
              filteredMoviesCount={filteredMovies.length}
              moviesCount={movies.length}
              toggleMovie={toggleMovie}
              openMovieModal={setOpenedMovie}
            />
          </CarouselSlide>
        ))}
      </Carousel>
    </>
  );
}
