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

import preview from "../artwork/sneak_preview.webp";
import previewBackdrop from "../artwork/sneak_preview_backdrop.webp";
import ov from "../artwork/sneak_ov.webp";
import ovBackdrop from "../artwork/sneak_ov_backdrop.webp";

// Existing database rows reference the original public PNGs.
const localArtwork = new Map([
  ["/sneak_preview.png", preview.src],
  ["/sneak_preview_backdrop.png", previewBackdrop.src],
  ["/sneak_ov.png", ov.src],
  ["/sneak_ov_backdrop.png", ovBackdrop.src],
]);

export function localImage(path: string) {
  return localArtwork.get(path.startsWith("/") ? path : "/" + path) ?? path;
}

export function tmdbImage(path: string, width: number) {
  return `https://image.tmdb.org/t/p/w${width}${path}`;
}
