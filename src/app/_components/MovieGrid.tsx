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

import styles from "./Posters.module.css";
import type { Movie } from "~/../prisma/generated/prisma/client";
import MoviePoster from "./MoviePoster";

interface MovieGridProps {
  searchIndex: number;
  movies: Movie[];
  filteredMovies: number[];
  toggleMovie: (movieId: number) => void;
  openMovieModal: (movieId: number) => void;
}

export default function MovieGrid({ searchIndex, movies, filteredMovies, toggleMovie, openMovieModal }: MovieGridProps) {
  return (
    <div className={styles.grid}>
      {movies.map(movie => ({ ...movie, enabled: filteredMovies.includes(movie.id) })).map((movie, index) => (
        <MoviePoster
          key={movie.id}
          highlighted={index === searchIndex}
          scrollToHighlight
          grid
          eager={index < 4}
          movie={movie}
          filteredMoviesCount={filteredMovies.length}
          moviesCount={movies.length}
          toggleMovie={toggleMovie}
          openMovieModal={openMovieModal}
        />
      ))}
    </div>
  );
}
