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

"use client";

import { type Dispatch, type SetStateAction, useCallback, useContext, useEffect, useLayoutEffect, useMemo } from 'react';
import { Box, Button, Center, Chip, Group, Loader, Stack, Text } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import type { Cinema } from '~/../prisma/generated/prisma/client';
import dayjs from "dayjs";
import minmax from "dayjs/plugin/minMax";
import { useRouter } from "next/navigation";
import { useQueryState, createParser, parseAsArrayOf, parseAsInteger } from "nuqs";

import { api } from "~/trpc/react";
import { useToggle } from "../useToggle";
import { TimetableSkeleton } from "./LoadingSkeletons";
import TimetableHeader from "./TimetableHeader";
import TimetableColumn from "./TimetableColumn";
import CinemaCombobox from "./CinemaCombobox";
import { SwipePanels, useSwipe, type SwipeDirection } from "./SwipePanels";
import { ViewportSize, ViewportSizeContext } from "./ViewportSizeContext";
import { useWeekNavigation } from "./useWeekNavigation";
import { groupScreeningsByWeekday, type ScreeningsByWeekday, type TimetableScreening } from "./timetableLayout";

dayjs.extend(minmax);

interface ScreeningTimetableProps {
  screenings: TimetableScreening[];
  /** Applies the movie filters to screenings of the given week, used for the adjacent weeks */
  matchesMovieFilters: (screening: TimetableScreening, startOfWeek: Date) => boolean;
  isCurrentWeek: boolean;
  weekOffset: number;
  startOfWeek: Date;
  endOfWeek: Date;
}

/** Days and screenings shown side by side, either a whole week or a single day */
type TimetablePanel = {
  startOfWeek: Date;
  /** Monday-based indices of the shown days */
  days: number[];
  /** `undefined` while the screenings are loading */
  screenings: ScreeningsByWeekday | undefined;
  selectedDay: number;
};

const START_HOUR = 9;
const END_HOUR = 24;
const HOUR_HEIGHT = 152;
const WEEKDAYS = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
const ALL_DAYS = WEEKDAYS.map((_, i) => i);
const BORDER = `1px solid var(--mantine-color-timetable-border)`;
/** Adjacent panels can't be interacted with, so their arrows only need to look like the real ones */
const PREVIEW_HREF = "#";
const ADJACENT_WEEK_STALE_TIME = 5 * 60 * 1000;

/**
 * Set when swiping to another week. The weeks' time labels may start at different hours, so the
 * timetable of the new week scrolls by the difference to keep the same time in view.
 */
let swipedFromWeek: { targetWeekOffset: number, startHour: number } | null = null;

/**
 * Loads the screenings of the week before or after the given one, which are revealed while
 * swiping on touch devices.
 */
function useAdjacentWeek(
  direction: SwipeDirection,
  startOfWeek: Date,
  endOfWeek: Date,
  enabled: boolean,
  filter: (screening: TimetableScreening, startOfWeek: Date) => boolean,
) {
  const offset = direction === "previous" ? -1 : 1;
  const adjacentStartOfWeek = useMemo(() => dayjs(startOfWeek).add(offset, "week").toDate(), [startOfWeek, offset]);
  const adjacentEndOfWeek = useMemo(() => dayjs(endOfWeek).add(offset, "week").toDate(), [endOfWeek, offset]);
  const { data } = api.screening.getAll.useQuery(
    { dateFrom: adjacentStartOfWeek, dateTo: adjacentEndOfWeek },
    { enabled, staleTime: ADJACENT_WEEK_STALE_TIME });
  const screenings = useMemo(
    () => data && groupScreeningsByWeekday(data.filter(s => filter(s, adjacentStartOfWeek))),
    [data, filter, adjacentStartOfWeek]);
  return { startOfWeek: adjacentStartOfWeek, screenings };
}

export default function ScreeningTimetable({ screenings, matchesMovieFilters, isCurrentWeek, weekOffset, startOfWeek, endOfWeek }: ScreeningTimetableProps) {
  const router = useRouter();
  const cinemas = useMemo(() => new Map<number, Cinema>(screenings.map(s => [s.cinemaId, s.cinema])), [screenings]);
  const startHour = useMemo(() => Math.min(START_HOUR, screenings.reduce((min, s) => Math.min(min, s.startTime.getHours()), 24)), [screenings]);

  const [filteredCinemasQuery, setFilteredCinemasQuery] = useQueryState<number[]>("filteredCinemas",
    parseAsArrayOf(parseAsInteger).withDefault(Array.from(cinemas.keys())));
  const [toggleCinema, cinemaFilter, setCinemaFilter, setAllCinemas] = useToggle(Array.from(cinemas.keys()), () => [filteredCinemasQuery, setFilteredCinemasQuery]);

  useEffect(() => {
    setAllCinemas(Array.from(cinemas.keys()));
  }, [cinemas, setAllCinemas]);

  useLayoutEffect(() => {
    if (swipedFromWeek?.targetWeekOffset === weekOffset) {
      window.scrollBy(0, (swipedFromWeek.startHour - startHour) * HOUR_HEIGHT);
    }
    swipedFromWeek = null;
  }, [weekOffset, startHour]);

  const groupedByWeekday = useMemo(
    () => groupScreeningsByWeekday(screenings.filter(s => cinemaFilter.includes(s.cinemaId))),
    [screenings, cinemaFilter]);

  const viewportSize = useContext(ViewportSizeContext);

  // Weekday headers
  const isMobile = viewportSize && viewportSize < ViewportSize.tight;
  const isSmall = viewportSize && viewportSize === ViewportSize.small;
  const abbreviateWeekdays = viewportSize === ViewportSize.small || viewportSize === ViewportSize.normal || viewportSize === ViewportSize.tight;

  const timeLabels = Array.from(
    { length: END_HOUR - startHour },
    (_, i) => `${(startHour + i).toString().padStart(2, '0')}:00`
  );

  const mondayBasedDayIndex = isCurrentWeek ? new Date().getDay() === 0 ? 6 : new Date().getDay() - 1 : 0;
  const [selectedDayQuery, setSelectedDayQuery] = useQueryState<"auto" | number>("selectedDay", createParser<"auto" | number>({
    parse: (value) => {
      if (value === "auto") return "auto";
      const parsed = parseInt(value);
      if (isNaN(parsed)) return null;
      return parsed;
    },
    serialize: (value) => value.toString(),
  }).withDefault("auto"));

  const selectedDay = selectedDayQuery === "auto"
    ? isMobile ? mondayBasedDayIndex : -1
    : selectedDayQuery;

  const setSelectedDay: Dispatch<SetStateAction<number>> = useCallback((args: number | ((old: number) => number)) => {
    const nextSelectedDay = typeof args === "function" ? args(selectedDay) : args;
    void setSelectedDayQuery(nextSelectedDay);
  }, [selectedDay, setSelectedDayQuery]);

  const isWeekView = selectedDay === -1;

  // On Monday/Sunday the day arrows switch to the previous/next week instead of wrapping around
  const { enabledPreviousWeek, enabledNextWeek, weekHref } = useWeekNavigation(weekOffset, startOfWeek, endOfWeek);
  const previousWeekHref = enabledPreviousWeek ? weekHref("previous", 6) : null;
  const nextWeekHref = enabledNextWeek ? weekHref("next", 0) : null;

  // Swiping reveals the adjacent days, which may be in the adjacent weeks. Those are only loaded
  // on touch devices when they can be swiped to.
  const isTouchDevice = useMediaQuery("(any-pointer: coarse)");
  const allCinemasShown = cinemaFilter.length === cinemas.size;
  const adjacentWeekFilter = useCallback((screening: TimetableScreening, weekStart: Date) =>
    (allCinemasShown || cinemaFilter.includes(screening.cinemaId))
    && matchesMovieFilters(screening, weekStart)
    // the time labels are those of the current week
    && screening.startTime.getHours() >= startHour,
  [allCinemasShown, cinemaFilter, matchesMovieFilters, startHour]);
  const previousWeek = useAdjacentWeek("previous", startOfWeek, endOfWeek,
    !!isTouchDevice && enabledPreviousWeek && (isWeekView || selectedDay === 0), adjacentWeekFilter);
  const nextWeek = useAdjacentWeek("next", startOfWeek, endOfWeek,
    !!isTouchDevice && enabledNextWeek && (isWeekView || selectedDay === 6), adjacentWeekFilter);

  const currentPanel: TimetablePanel = {
    startOfWeek,
    days: isWeekView ? ALL_DAYS : [selectedDay],
    screenings: groupedByWeekday,
    selectedDay,
  };

  function adjacentPanel(direction: SwipeDirection): TimetablePanel | null {
    const isPrevious = direction === "previous";
    const week = isPrevious ? previousWeek : nextWeek;
    const enabledWeek = isPrevious ? enabledPreviousWeek : enabledNextWeek;

    if (isWeekView) {
      return enabledWeek ? { startOfWeek: week.startOfWeek, days: ALL_DAYS, screenings: week.screenings, selectedDay: -1 } : null;
    }
    const day = selectedDay + (isPrevious ? -1 : 1);
    if (day >= 0 && day <= 6) {
      return { startOfWeek, days: [day], screenings: groupedByWeekday, selectedDay: day };
    }
    const adjacentDay = isPrevious ? 6 : 0;
    return enabledWeek ? { startOfWeek: week.startOfWeek, days: [adjacentDay], screenings: week.screenings, selectedDay: adjacentDay } : null;
  }

  function onSwipe(direction: SwipeDirection) {
    const day = selectedDay + (direction === "previous" ? -1 : 1);
    if (!isWeekView && day >= 0 && day <= 6) {
      setSelectedDay(day);
      return;
    }
    const href = isWeekView ? weekHref(direction) : direction === "previous" ? previousWeekHref : nextWeekHref;
    if (href) {
      swipedFromWeek = { targetWeekOffset: weekOffset + (direction === "previous" ? -1 : 1), startHour };
      router.push(href, { scroll: false });
    }
  }

  function renderPanel(panel: TimetablePanel, isPreview: boolean) {
    return (
      <Box style={{ display: 'grid', gridTemplateColumns: `repeat(${panel.days.length}, 1fr)` }}>
        {panel.days.map((dayIndex, i) => {
          const date = dayjs(panel.startOfWeek).add(dayIndex, 'day').toDate();
          const day = (abbreviateWeekdays ? WEEKDAYS[dayIndex]!.substring(0, 2) : WEEKDAYS[dayIndex]!)
            + ", " + dayjs(date).format('DD.MM.');
          const isToday = dayjs(date).isSame(new Date(), 'day');

          return (
            <Box
              key={"column" + day}
              pos="relative"
              bg={isToday ? "var(--mantine-color-timetable-today)" : undefined}
              style={{ borderRight: i < panel.days.length - 1 ? BORDER : undefined }}
            >
              <TimetableHeader
                key={"column-header" + day}
                text={day}
                isToday={isToday}
                index={dayIndex}
                selectedDay={panel.selectedDay}
                setSelectedDay={setSelectedDay}
                previousWeekHref={isPreview ? PREVIEW_HREF : previousWeekHref}
                nextWeekHref={isPreview ? PREVIEW_HREF : nextWeekHref}
                isMobile={isMobile} />
              <TimetableColumn
                key={"column-body" + day}
                day={day}
                timeLabels={timeLabels}
                screenings={panel.screenings?.[dayIndex] ?? []}
                hourHeight={HOUR_HEIGHT}
                startHour={startHour}
                endHour={END_HOUR}
                isToday={isToday}
                date={date} />
              {!panel.screenings &&
                <Box pos="absolute" top={0} bottom={0} left={0} right={0}>
                  <Center pos="sticky" top="50vh"><Loader size="sm" /></Center>
                </Box>}
            </Box>
          );
        })}
      </Box>
    );
  }

  const previousPanel = adjacentPanel("previous");
  const nextPanel = adjacentPanel("next");
  const { gestureProps, trackRef, showAdjacent } = useSwipe({ hasPrevious: previousPanel !== null, hasNext: nextPanel !== null, onSwipe, resetKey: selectedDay });

  return (
    !viewportSize ?
      <TimetableSkeleton />
      : <Stack>
        {isSmall ?
          <Group align="end">
            <CinemaCombobox
              cinemas={Array.from(cinemas).map(([id, cinema]) => ({ ...cinema, enabled: cinemaFilter.includes(id) }))}
              toggleCinema={toggleCinema}
            />
            {cinemaFilter.length < cinemas.size &&
              <Button
                variant="outline"
                size="xs"
                onClick={() => {
                  setCinemaFilter(Array.from(cinemas.keys()));
                }}>
                Alle anzeigen
              </Button>}
          </Group> :
          <Group gap="xs">
            {Array.from(cinemas).sort((a, b) => a[1].name.localeCompare(b[1].name))
              .map(([id, cinema]) => ({ ...cinema, enabled: cinemaFilter.includes(id) }))
              .map(({ id, name, color, enabled }) =>
                <Chip
                  key={"cinema-filter-chip-" + name}
                  color={color}
                  variant="light"
                  checked={enabled}
                  size="xs"
                  onClick={() => toggleCinema(id)}
                >
                  {name}
                </Chip>
              )}
          </Group>
        }
        {/* the whole timetable reacts to swipes, but only the days move */}
        <Box
          {...gestureProps}
          pos='relative'
          bd={BORDER}
          style={{
            ...gestureProps.style,
            display: 'grid',
            gridTemplateColumns: `60px 1fr`,
          }}>
          {/* Time labels column */}
          <Stack key="time-labels" gap={0} style={{ borderRight: BORDER }}>
            <TimetableHeader
              text="Zeit"
              isToday={false}
              index={-1}
              selectedDay={selectedDay}
              setSelectedDay={setSelectedDay}
              isMobile={isMobile}
            />
            {timeLabels.map((time) => (
              <Box
                key={time}
                h={HOUR_HEIGHT}
                style={{
                  borderBottom: BORDER,
                  padding: '4px',
                }}
              >
                <Text size="xs" ta="center">{time}</Text>
              </Box>
            ))}
          </Stack>

          {/* Days columns, swipeable on touch devices */}
          <SwipePanels
            trackRef={trackRef}
            showAdjacent={showAdjacent}
            previous={previousPanel && renderPanel(previousPanel, true)}
            next={nextPanel && renderPanel(nextPanel, true)}
            separator={BORDER}
          >
            {renderPanel(currentPanel, false)}
          </SwipePanels>
        </Box>
      </Stack>
  );
}
