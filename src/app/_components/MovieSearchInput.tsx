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

import { CloseButton, TextInput, Tooltip } from "@mantine/core";
import { useDebouncedCallback } from "@mantine/hooks";
import type { Movie } from "~/../prisma/generated/prisma/client";
import { IconExclamationMark, IconSearch } from "@tabler/icons-react";
import { useState } from "react";

export function useMovieSearch(movies: Movie[]) {
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(0);
  const debouncedSearch = useDebouncedCallback((value: string) => {
    setQuery(value);
    setResult(0);
  }, 200);

  const matches = query
    ? movies.flatMap((movie, index) => movie.title.toLowerCase().includes(query) ? [index] : [])
    : [];
  const searchIndex = matches[result] ?? matches[0] ?? -1;

  function changeSearch(value: string) {
    setSearch(value);
    const normalized = value.trim().toLowerCase();
    debouncedSearch.cancel();
    if (normalized !== query) debouncedSearch(normalized);
    if (!normalized) debouncedSearch.flush();
  }

  function nextResult() {
    if (search.trim().toLowerCase() !== query) {
      debouncedSearch.flush();
    } else if (matches.length) {
      setResult((matches.indexOf(searchIndex) + 1) % matches.length);
    }
  }

  const notFound = query !== "" && searchIndex === -1;
  const movieSearch = (
    <TextInput
      placeholder="Film suchen"
      size="xs"
      value={search}
      onChange={e => changeSearch(e.currentTarget.value)}
      onKeyDown={e => {
        if (e.key === "Enter" && !e.nativeEvent.isComposing) {
          e.preventDefault();
          nextResult();
        }
      }}
      leftSection={notFound ?
        <Tooltip label="Film nicht gefunden">
          <IconExclamationMark size={16} color="red" />
        </Tooltip> :
        <IconSearch size={16} />}
      rightSection={search &&
        <Tooltip label="Eingabe löschen">
          <CloseButton size={16} variant="transparent" onClick={() => changeSearch("")} />
        </Tooltip>}
    />
  );
  return { movieSearch, searchIndex };
}
