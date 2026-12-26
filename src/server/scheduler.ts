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

import { schedule, type ScheduledTask } from "node-cron";
import { env } from "~/env";
import { run } from "./api/crawler";

const state = globalThis as typeof globalThis & { screeningScheduler?: ScheduledTask };

export function startScheduler() {
  if (!env.SCHEDULING_PATTERN || state.screeningScheduler) return;

  state.screeningScheduler = schedule(env.SCHEDULING_PATTERN, async () => {
    try {
      await run();
    } catch (error) {
      console.error("Screening crawl failed", error);
    }
  }, { noOverlap: true });
  console.log("Starting scheduler...");
}
