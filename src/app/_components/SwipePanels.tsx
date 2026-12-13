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

import { type MouseEvent, type PointerEvent, type ReactNode, type RefObject, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Box } from "@mantine/core";
import { useReducedMotion } from "@mantine/hooks";

export type SwipeDirection = "previous" | "next";

type SwipeOptions = {
  /** Whether there is a panel before the current one, revealed when swiping to the right */
  hasPrevious: boolean;
  /** Whether there is a panel after the current one, revealed when swiping to the left */
  hasNext: boolean;
  /** Called once a swipe has moved the adjacent panel into view */
  onSwipe: (direction: SwipeDirection) => void;
  /**
   * Must change once the current panel shows the content the user swiped to. The panels are moved
   * back to their resting position then, which is invisible because the content stays the same.
   */
  resetKey: string | number;
};

type Gesture = {
  pointerId: number;
  startX: number;
  startY: number;
  /** Decided after the finger moved a few pixels: horizontal swipes are ours, vertical ones scroll */
  axis: "x" | "y" | null;
  offset: number;
  lastX: number;
  lastTime: number;
  /** Horizontal velocity in px/ms */
  velocity: number;
};

/** Distance the finger has to move before the swipe direction is decided */
const AXIS_LOCK_DISTANCE = 10;
/** Part of the width that has to be swiped to switch to the adjacent panel */
const COMMIT_RATIO = 0.25;
/** A faster swipe (in px/ms) switches to the adjacent panel regardless of its distance */
const FLING_VELOCITY = 0.4;
/** Swipes are dampened by this factor when there is no adjacent panel */
const RUBBER_BAND_FACTOR = 0.3;
const MIN_DURATION = 120;
const MAX_DURATION = 300;
/** Moves back to the current panel if `resetKey` didn't change in time, e.g. when offline */
const SWIPE_TIMEOUT = 5000;
const EASING = "cubic-bezier(0.25, 1, 0.5, 1)";

/**
 * Lets touch users swipe horizontally between the current and the adjacent panels. While swiping
 * the panels follow the finger, revealing the previous or next one. Vertical scrolling and pinch
 * zooming are left to the browser, mouse and pen input is ignored.
 *
 * Spread `gestureProps` on the element that should react to swipes and render the panels with
 * `SwipePanels` inside of it, passing it `trackRef` and `showAdjacent`.
 */
export function useSwipe({ hasPrevious, hasNext, onSwipe, resetKey }: SwipeOptions) {
  const trackRef = useRef<HTMLDivElement>(null);
  const gesture = useRef<Gesture | null>(null);
  /** Set while the panels are animating or waiting for `resetKey` to change */
  const busy = useRef(false);
  const suppressClick = useRef(false);
  const swipeTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);
  // the adjacent panels are rendered once the user touches the timetable for the first time
  const [showAdjacent, setShowAdjacent] = useState(false);
  const reduceMotion = useReducedMotion();

  function setOffset(offset: number, duration = 0) {
    const track = trackRef.current;
    if (!track) return;
    track.style.transition = duration ? `transform ${duration}ms ${EASING}` : "";
    track.style.transform = offset ? `translate3d(${offset}px, 0, 0)` : "";
    track.style.willChange = offset ? "transform" : "";
  }

  function animate(from: number, to: number, velocity: number, onDone: () => void) {
    const track = trackRef.current;
    const duration = reduceMotion || !track
      ? 0
      : Math.min(MAX_DURATION, Math.max(MIN_DURATION, Math.abs(to - from) / Math.max(Math.abs(velocity), 1)));
    if (!track || duration === 0 || from === to) {
      setOffset(to);
      onDone();
      return;
    }

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      track.removeEventListener("transitionend", onTransitionEnd);
      clearTimeout(fallback);
      onDone();
    };
    const onTransitionEnd = (e: TransitionEvent) => {
      if (e.target === track) finish();
    };
    track.addEventListener("transitionend", onTransitionEnd);
    // transitionend isn't fired if the transition gets interrupted
    const fallback = setTimeout(finish, duration + 50);
    setOffset(to, duration);
  }

  function settle(from: number, velocity: number) {
    busy.current = true;
    animate(from, 0, velocity, () => {
      setOffset(0);
      busy.current = false;
    });
  }

  // the content was replaced with the one swiped to, so the panels can move back without any visible change
  useLayoutEffect(() => {
    clearTimeout(swipeTimeout.current);
    const track = trackRef.current;
    if (track) {
      track.style.transition = "";
      track.style.transform = "";
      track.style.willChange = "";
    }
    busy.current = false;
  }, [resetKey]);

  useEffect(() => () => clearTimeout(swipeTimeout.current), []);

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    suppressClick.current = false;
    if (e.pointerType !== "touch") return;

    if (!e.isPrimary) {
      // a second finger, e.g. for pinch zooming, cancels the swipe
      const current = gesture.current;
      gesture.current = null;
      if (current?.axis === "x") settle(current.offset, 0);
      return;
    }

    // events from portals (e.g. popovers) bubble through the React tree, but aren't part of the timetable
    if (busy.current || !e.currentTarget.contains(e.target as Node)) return;

    gesture.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      axis: null,
      offset: 0,
      lastX: e.clientX,
      lastTime: e.timeStamp,
      velocity: 0,
    };
    setShowAdjacent(true);
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (g?.pointerId !== e.pointerId) return;

    const dx = e.clientX - g.startX;
    const dy = e.clientY - g.startY;
    if (g.axis === null) {
      if (Math.hypot(dx, dy) < AXIS_LOCK_DISTANCE) return;
      g.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (g.axis === "y") {
        gesture.current = null;
        return;
      }
      e.currentTarget.setPointerCapture(e.pointerId);
    }

    const dt = e.timeStamp - g.lastTime;
    if (dt > 0) {
      g.velocity = 0.8 * ((e.clientX - g.lastX) / dt) + 0.2 * g.velocity;
    }
    g.lastX = e.clientX;
    g.lastTime = e.timeStamp;

    const width = trackRef.current?.clientWidth ?? 0;
    const hasTarget = dx > 0 ? hasPrevious : hasNext;
    g.offset = Math.max(-width, Math.min(width, hasTarget ? dx : dx * RUBBER_BAND_FACTOR));
    setOffset(g.offset);
  }

  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (g?.pointerId !== e.pointerId) return;
    gesture.current = null;
    if (g.axis !== "x") return;

    // a click may follow the swipe, which must not open the screening below the finger
    suppressClick.current = true;

    // the finger rested before it was lifted
    const velocity = e.timeStamp - g.lastTime > 100 ? 0 : g.velocity;
    const direction: SwipeDirection = g.offset > 0 ? "previous" : "next";
    const hasTarget = direction === "previous" ? hasPrevious : hasNext;
    const width = trackRef.current?.clientWidth ?? 0;
    const isFling = Math.abs(velocity) > FLING_VELOCITY && Math.sign(velocity) === Math.sign(g.offset);

    if (!hasTarget || g.offset === 0 || (Math.abs(g.offset) < width * COMMIT_RATIO && !isFling)) {
      settle(g.offset, velocity);
      return;
    }

    busy.current = true;
    const target = direction === "previous" ? width : -width;
    animate(g.offset, target, velocity, () => {
      onSwipe(direction);
      swipeTimeout.current = setTimeout(() => settle(target, 0), SWIPE_TIMEOUT);
    });
  }

  function onPointerCancel(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (g?.pointerId !== e.pointerId) return;
    gesture.current = null;
    if (g.axis === "x") settle(g.offset, 0);
  }

  function onClickCapture(e: MouseEvent<HTMLDivElement>) {
    if (suppressClick.current) {
      suppressClick.current = false;
      e.preventDefault();
      e.stopPropagation();
    }
  }

  return {
    trackRef,
    showAdjacent,
    gestureProps: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
      onClickCapture,
      // horizontal panning is handled here
      style: { touchAction: "pan-y pinch-zoom" },
    },
  };
}

type SwipePanelsProps = {
  /** From `useSwipe` */
  trackRef: RefObject<HTMLDivElement | null>;
  /** From `useSwipe` */
  showAdjacent: boolean;
  /** The panel that is currently shown */
  children: ReactNode;
  /** Panel revealed when swiping to the right, `null` if there is nothing before the current one */
  previous: ReactNode | null;
  /** Panel revealed when swiping to the left, `null` if there is nothing after the current one */
  next: ReactNode | null;
  /** CSS border drawn between the panels while swiping */
  separator?: string;
};

/** The current panel with the adjacent ones next to it, which are moved into view by swiping. */
export function SwipePanels({ trackRef, showAdjacent, children, previous, next, separator }: SwipePanelsProps) {
  return (
    // clip doesn't create a scroll container like hidden would, so sticky headers keep working
    <Box style={{ overflowX: "clip" }}>
      <Box ref={trackRef} pos="relative">
        {showAdjacent && previous !== null &&
          <Box inert pos="absolute" top={0} bottom={0} right="100%" w="100%" style={{ borderRight: separator }}>
            {previous}
          </Box>}
        {children}
        {showAdjacent && next !== null &&
          <Box inert pos="absolute" top={0} bottom={0} left="100%" w="100%" style={{ borderLeft: separator }}>
            {next}
          </Box>}
      </Box>
    </Box>
  );
}
