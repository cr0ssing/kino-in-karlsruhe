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

import type { Cinema, Movie, Screening } from "~/../prisma/generated/prisma/client";

import type { CombinedScreening } from "./types";

export type TimetableScreening = Screening & { movie: Movie, cinema: Cinema };

/** Screenings of a week, keyed by the Monday-based index of their day. */
export type ScreeningsByWeekday = Record<number, CombinedScreening[]>;

// group screenings by time slots and assign column positions
function assignScreeningColumns(screenings: CombinedScreening[]) {
  if (screenings.length === 0) return [];

  // Sort screenings by start time
  const sortedScreenings = [...screenings].sort((a, b) =>
    a.startTime.getTime() - b.startTime.getTime()
  );

  // Calculate the time range each screening occupies (in minutes from midnight)
  const screeningRanges = sortedScreenings.map(screening => {
    const startMinutes = screening.startTime.getHours() * 60 + screening.startTime.getMinutes();
    // Use a fixed duration of 15 minutes for layout purposes
    const endMinutes = startMinutes + 15;

    return {
      screening,
      startMinutes,
      endMinutes,
      columnIndex: -1, // Will be assigned later
      totalColumns: 1, // Will be updated later
      columnSpan: 1    // Will be updated later
    };
  });

  // Define the type for a screening range
  type ScreeningRange = typeof screeningRanges[number];

  // Group screenings that overlap in time
  const overlapGroups: ScreeningRange[][] = [];

  // For each screening, find or create an overlap group
  screeningRanges.forEach(current => {
    // Check if this screening overlaps with any existing group
    let foundGroup = false;

    for (const group of overlapGroups) {
      // Check if current screening overlaps with any screening in this group
      const overlapsWithGroup = group.some(existing =>
        // Check for overlap: not (current ends before existing starts OR current starts after existing ends)
        !(current.endMinutes <= existing.startMinutes || current.startMinutes >= existing.endMinutes)
      );

      if (overlapsWithGroup) {
        // Add to this group
        group.push(current);
        foundGroup = true;
        break;
      }
    }

    // If no overlapping group found, create a new one
    if (!foundGroup) {
      overlapGroups.push([current]);
    }
  });

  // Merge groups that share screenings
  let merged = true;
  while (merged) {
    merged = false;

    for (let i = 0; i < overlapGroups.length; i++) {
      for (let j = i + 1; j < overlapGroups.length; j++) {
        // Check if groups share any screenings
        const groupI = overlapGroups[i] ?? [];
        const groupJ = overlapGroups[j] ?? [];

        const sharesScreenings = groupI.some(screeningI =>
          groupJ.some(screeningJ =>
            screeningI.screening.id === screeningJ.screening.id
          )
        );

        if (sharesScreenings) {
          // Merge groups
          const mergedGroup = [...groupI];

          // Add screenings from groupJ that aren't already in mergedGroup
          groupJ.forEach(screeningJ => {
            if (!mergedGroup.some(s => s.screening.id === screeningJ.screening.id)) {
              mergedGroup.push(screeningJ);
            }
          });

          // Replace groupI with mergedGroup and remove groupJ
          overlapGroups[i] = mergedGroup;
          overlapGroups.splice(j, 1);

          merged = true;
          break;
        }
      }

      if (merged) break;
    }
  }

  // For each group, assign column indices
  overlapGroups.forEach(group => {
    // Create columns for this group
    const columns: ScreeningRange[][] = [];

    // Sort by start time within the group
    group.sort((a, b) => a.startMinutes - b.startMinutes);

    // Assign columns within this group
    group.forEach(current => {
      let placed = false;

      // Try to place in an existing column
      for (let colIndex = 0; colIndex < columns.length; colIndex++) {
        const column = columns[colIndex] ?? [];

        // Check if the current screening overlaps with any screening in this column
        const hasOverlap = column.some(existing =>
          !(current.endMinutes <= existing.startMinutes || current.startMinutes >= existing.endMinutes)
        );

        if (!hasOverlap) {
          // No overlap, we can place it in this column
          current.columnIndex = colIndex;
          column.push(current);
          placed = true;
          break;
        }
      }

      // If not placed in any existing column, create a new column
      if (!placed) {
        current.columnIndex = columns.length;
        columns.push([current]);
      }
    });

    // Set totalColumns for all screenings in this group
    const totalColumns = columns.length;

    // Optimize column spans - allow screenings to span multiple columns when possible
    group.forEach(item => {
      // Start with the basic column assignment
      item.totalColumns = totalColumns;
      const startCol = item.columnIndex;

      // Calculate how many columns this screening could potentially span
      let maxSpan = 1;

      // Check each column to the right to see if we can span it
      for (let colIndex = startCol + 1; colIndex < totalColumns; colIndex++) {
        const column = columns[colIndex] ?? [];

        // Check if spanning to this column would create an overlap
        const wouldOverlap = column.some(existing =>
          !(item.endMinutes <= existing.startMinutes || item.startMinutes >= existing.endMinutes)
        );

        if (wouldOverlap) {
          break; // Stop at first overlap
        }

        maxSpan++;
      }

      // Store the column span information
      item.columnSpan = maxSpan;
    });
  });

  // Map back to the original screenings with column information
  return sortedScreenings.map(screening => {
    const screeningWithRange = screeningRanges.find(s => s.screening.id === screening.id)!;

    return {
      ...screening,
      columnIndex: screeningWithRange.columnIndex,
      totalColumns: screeningWithRange.totalColumns,
      columnSpan: screeningWithRange.columnSpan ?? 1
    };
  });
}

/**
 * Combines screenings of the same movie at the same time in different cinemas, groups them by
 * weekday (Monday = 0) and assigns their columns within each day.
 */
export function groupScreeningsByWeekday(screenings: TimetableScreening[]): ScreeningsByWeekday {
  const combined = new Map<string, CombinedScreening>();
  screenings.forEach((screening) => {
    const key = `${screening.movieId}-${screening.startTime.getTime()}`;
    const cinema = { name: screening.cinema.name, color: screening.cinema.color, address: screening.cinema.address, properties: screening.properties };
    const existing = combined.get(key);
    if (existing) {
      existing.cinemas.push(cinema);
    } else {
      combined.set(key, { ...screening, cinemas: [cinema], columnIndex: 0, totalColumns: 1 });
    }
  });

  const groupedByWeekday = Array.from(combined.values()).reduce((acc, screening) => {
    const weekday = screening.startTime.getDay();
    const mondayBasedDay = weekday === 0 ? 6 : weekday - 1;

    acc[mondayBasedDay] ??= [];
    acc[mondayBasedDay].push(screening);
    return acc;
  }, {} as ScreeningsByWeekday);

  // Assign columns for each day's screenings
  Object.keys(groupedByWeekday).forEach(day => {
    groupedByWeekday[Number(day)] = assignScreeningColumns(groupedByWeekday[Number(day)]!);
  });

  return groupedByWeekday;
}
