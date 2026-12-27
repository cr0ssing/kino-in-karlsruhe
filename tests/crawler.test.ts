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

import { test } from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_ENV_VALIDATION = "1";
process.env.DATABASE_URL = "postgresql://localhost:1/test";
Object.assign(globalThis, {
  prisma: {
    cinema: {
      findFirstOrThrow: async ({ where }: { where: { name: string } }) => ({
        id:
          ["Schauburg", "Kinemathek", "Filmpalast", "Universum"].indexOf(
            where.name,
          ) + 1,
      }),
    },
  },
});
const { crawlSchauburg, crawlKinemathek, crawlFilmpalast, crawlUniversum } =
  await import("../src/server/api/crawler");

const date = "2026-12-27T18:30:00Z";
const schauburg = (month: string) => `
  <header><div class="schauburg-previewelement-date d-lg-flex d-none">
    <span class="number">2</span> ${month}</div></header>
  <div id="day-${month}"><div class="schauburg-previewelement row">
    <span class="schauburg-previewelement-time">19.30</span>
    <span class="schauburg-previewelement-title">Frühstück - A &amp; B</span>
    <span class="schauburg-previewelement-overTitelText">Frühstückskino</span><span class="schauburg-previewelement-overTitelText"> ausverkauft</span>
    <span class="schauburg-previewelement-category">DE | 90 MIN | FSK 6 | omu</span>
  </div></div>`;

const showing = {
  state: "scheduled",
  contentId: 1,
  startDatetime: date,
  isSubtitled: true,
  showingTagIds: [3],
};
const fixtures: Record<string, string> = {
  "/spielplan/filter":
    schauburg("Dez") + '<a id="load-more-events" data-ajax-url="/next"></a>',
  "/next": schauburg("Jan"),
  "/": `<div id="program"><section class="day" data-date="2026-12-27">
    <article class="event" data-omu><span class="time">19 <sup>30</sup></span>
    <div class="t-text">A &amp; B</div><div class="credits"><b>1999 12′</b>DE 2025; 89′</div>
    <span class="ut-note" title="Originalfassung"></span></article>
    <article class="event"></article></section></div>`,
  "/programm/": `<!doctype html><html><head>
    <script id="pmkino-overview-script-js-extra">var data = ${JSON.stringify({
      apiData: {
        movies: {
          items: {
            a: {
              title: "A",
              productionYear: 2024,
              length: 91,
              performances: ["id", "missing", { timeUtc: date }],
            },
          },
        },
        performances: {
          items: {
            id: {
              timeUtc: String(Date.parse(date) / 1000),
              attributes: [{ name: "3d" }, { name: "dbox" }],
            },
          },
        },
      },
    })};</script></head><body><script>document.head.remove()</script></body></html>`,
  "/showings": JSON.stringify({
    _embedded: { showings: [showing, { state: "cancelled" }] },
    _links: { next: { href: "https://api.cineamo.com/page2" } },
  }),
  "/page2": JSON.stringify({
    _embedded: { showings: [{ ...showing, contentId: 2 }] },
  }),
  "/contents/1": JSON.stringify({
    _embedded: {
      cineamoMovie: {
        title: "A",
        runtime: 99,
        tmdbId: 123,
        releaseDate: "2025-01-01",
      },
    },
  }),
  "/contents/2": JSON.stringify({ name: "(OV) Event" }),
  "/showing-tags/3": JSON.stringify({ name: "Festival" }),
};

void test("cinema schedules", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.parse(date) });
  t.mock.method(globalThis, "fetch", async (url: string) => {
    const body = fixtures[new URL(url).pathname];
    assert.ok(body, url);
    return new Response(body);
  });
  assert.deepEqual(
    await crawlSchauburg(),
    [new Date(2026, 11, 2, 19, 30), new Date(2027, 0, 2, 19, 30)].map(
      (startTime) => ({
        movieTitle: "A & B",
        startTime,
        properties: ["Frühstückskino ausverkauft", "OmU"],
        cinemaId: 1,
        length: 90,
      }),
    ),
  );
  assert.deepEqual(await crawlKinemathek(), [
    {
      movieTitle: "A & B",
      startTime: new Date(2026, 11, 27, 19, 30),
      properties: ["OmU", "OV"],
      cinemaId: 2,
      length: 89,
      releaseYear: 2025,
    },
  ]);
  const film = {
    movieTitle: "A",
    startTime: new Date(date),
    cinemaId: 3,
    length: 91,
    releaseYear: 2024,
  };
  assert.deepEqual(await crawlFilmpalast(), [
    { ...film, properties: ["3D", "D-BOX"] },
    { ...film, properties: [] },
  ]);
  assert.deepEqual(await crawlUniversum(), [
    {
      movieTitle: "A",
      startTime: new Date(date),
      cinemaId: 4,
      length: 99,
      releaseDate: new Date(2025, 0, 1),
      tmdbId: 123,
      properties: ["OmU", "Festival"],
    },
    {
      movieTitle: "Event",
      startTime: new Date(date),
      cinemaId: 4,
      length: undefined,
      releaseDate: undefined,
      tmdbId: undefined,
      properties: ["OmU", "Festival", "OV"],
    },
  ]);
});

void test("Schauburg rejects a repeating page without publishing partial results", async (t) => {
  const errors = t.mock.method(console, "error", () => undefined);
  const requests = t.mock.method(
    globalThis,
    "fetch",
    async () => new Response(fixtures["/spielplan/filter"]),
  );
  assert.deepEqual(await crawlSchauburg(), []);
  assert.equal(requests.mock.callCount(), 2);
  assert.match(
    String(errors.mock.calls[0]?.arguments[0]),
    /Invalid Schauburg pagination/,
  );
});

void test("oversized HTML is rejected before parsing", async (t) => {
  const errors = t.mock.method(console, "error", () => undefined);
  t.mock.method(
    globalThis,
    "fetch",
    async () => new Response(new Uint8Array(8 * 1024 * 1024 + 1)),
  );
  assert.deepEqual(await crawlKinemathek(), []);
  assert.match(String(errors.mock.calls[0]?.arguments[0]), /Program too large/);
});

void test("Schauburg discards partial results if the next page fails", async (t) => {
  const errors = t.mock.method(console, "error", () => undefined);
  t.mock.method(globalThis, "fetch", async (url: string) =>
    new URL(url).pathname === "/next"
      ? new Response(null, { status: 503 })
      : new Response(fixtures["/spielplan/filter"]),
  );
  assert.deepEqual(await crawlSchauburg(), []);
  assert.match(String(errors.mock.calls[0]?.arguments[0]), /status: 503/);
});
