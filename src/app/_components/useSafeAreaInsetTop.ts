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
import { useEffect, useState } from "react";

/**
 * Height of the band below the status bar that iOS blurs in the installed PWA, content is kept clear of it.
 * Keep in sync with --top-inset in globals.css.
 */
export const statusBarBlurHeight = 24;
/** How far the (empty) top of a header may overlap the end of the blurred band, where the blur fades out. */
export const statusBarBlurOverlap = 8;

/**
 * Height of the area at the top of the screen covered by the system UI (status bar, notch, dynamic island),
 * `env(safe-area-inset-top)` in pixels. It's only larger than `0` if the page extends below the status bar,
 * i.e. in the installed PWA on iOS.
 */
export function useSafeAreaInsetTop() {
  const [inset, setInset] = useState(0);

  useEffect(() => {
    const probe = document.createElement("div");
    probe.style.cssText = "position: fixed; top: 0; left: 0; width: 0; height: env(safe-area-inset-top, 0px); visibility: hidden; pointer-events: none;";
    document.body.appendChild(probe);
    const update = () => setInset(probe.getBoundingClientRect().height);
    update();
    // the inset changes when the device is rotated
    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(probe);
    return () => {
      resizeObserver.disconnect();
      probe.remove();
    };
  }, []);

  return inset;
}
