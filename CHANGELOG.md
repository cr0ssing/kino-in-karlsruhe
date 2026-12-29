# Changelog

## [1.9.0](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v1.8.0...v1.9.0) (2026-12-29)


### Features

* add offline PWA support ([a59c3a5](https://github.com/cr0ssing/kino-in-karlsruhe/commit/a59c3a5e1c6bef711c3d69b4a259e9105f11e2e0))
* highlight movie search results and cycle through matches with Enter ([813770c](https://github.com/cr0ssing/kino-in-karlsruhe/commit/813770ceae572e968359c916a5d31a4bcaf651f6))
* make the screening carousel easier to swipe on phones ([3330176](https://github.com/cr0ssing/kino-in-karlsruhe/commit/3330176871b964260324c939bf3ccda5f5cf2151))
* mark current time and improve screening navigation ([4e629e4](https://github.com/cr0ssing/kino-in-karlsruhe/commit/4e629e4d217d95a5284b54051092c5d995f30204))
* migrated to tailwind v4 ([f5cb42a](https://github.com/cr0ssing/kino-in-karlsruhe/commit/f5cb42ac6a9bfaed2e2c60734b6a6e1a03384703))
* navigate between weeks with day arrows ([d7d22a8](https://github.com/cr0ssing/kino-in-karlsruhe/commit/d7d22a818159ade14c78616525c5a60a6eaf0020))
* show the cinema icon at PWA launch and preload navigations ([3aaf52a](https://github.com/cr0ssing/kino-in-karlsruhe/commit/3aaf52a7f2a2fbaef75ffc8b42d67ab5383293f3))
* swipe between days and weeks on touch devices ([11b19de](https://github.com/cr0ssing/kino-in-karlsruhe/commit/11b19debf0bb83e7ddc586231648115d168f664a))
* update mantine to v8 ([5de6058](https://github.com/cr0ssing/kino-in-karlsruhe/commit/5de6058caf821434f6cfae5ec382122d4df3cb5d))
* updated github actions versions ([b011ff3](https://github.com/cr0ssing/kino-in-karlsruhe/commit/b011ff3aee069442cc1e2af2bd7badf45e04533b))
* updating prisma version ([648e489](https://github.com/cr0ssing/kino-in-karlsruhe/commit/648e48947d79074ff26a56c51460d56d4e20d729))
* updating several dependencies ([648e489](https://github.com/cr0ssing/kino-in-karlsruhe/commit/648e48947d79074ff26a56c51460d56d4e20d729))
* welcome back Universum ([a542461](https://github.com/cr0ssing/kino-in-karlsruhe/commit/a54246108b053c17fcce50363ce1bd40142ddd6d))


### Bug Fixes

* adapt filmpalast crawler ([9365299](https://github.com/cr0ssing/kino-in-karlsruhe/commit/936529946e6e1f5688307625b0d2e835e15e4f76))
* adapt Kinemathek crawler to new website ([ddd72c1](https://github.com/cr0ssing/kino-in-karlsruhe/commit/ddd72c1d82b14685a08133d1e7cec63e0fa4d7fc))
* avoid double tmdbId in crawler ([262943c](https://github.com/cr0ssing/kino-in-karlsruhe/commit/262943cfc1f2d531536727b56d88fdf6caae6b4e))
* blend the movie backdrop into the safe area while scrolling ([7ff2655](https://github.com/cr0ssing/kino-in-karlsruhe/commit/7ff26552b689615f9137a52454b5e609c3c8d45a))
* deactive crawler - RIP Universum ([17e2171](https://github.com/cr0ssing/kino-in-karlsruhe/commit/17e2171e1206f2c589c6477055493faebb839b76))
* fill movie poster frames with cover fit ([56575f6](https://github.com/cr0ssing/kino-in-karlsruhe/commit/56575f63dbdb091843fcfe20618a9649f8f9a3fc))
* keep backdrop fixed while scrolling the movie modal ([e97a26b](https://github.com/cr0ssing/kino-in-karlsruhe/commit/e97a26bff3b6db2e3b208843848359874143e788))
* keep content clear of the iOS status bar blur ([47337fa](https://github.com/cr0ssing/kino-in-karlsruhe/commit/47337face4f438f6b9f3777cfda6d88effdf3f73))
* keep modal controls aligned while scrolling ([59a1733](https://github.com/cr0ssing/kino-in-karlsruhe/commit/59a17335e6047054bb06a75c498acb4472dfd2ff))
* keep movie screenings visible during background pagination ([b13e843](https://github.com/cr0ssing/kino-in-karlsruhe/commit/b13e843f8dc31a82d657b44a7662ff82e990c655))
* keep screening arrows centered and extend the carousel swipe area ([66a0e3e](https://github.com/cr0ssing/kino-in-karlsruhe/commit/66a0e3ef1f61bf646b214dd415c121278171d742))
* keep screening carousel position when loading more days ([b72561e](https://github.com/cr0ssing/kino-in-karlsruhe/commit/b72561ed77b1b82796cd8af90d448bed318ec556))
* keep screening carousel position when more days load ([1e903f6](https://github.com/cr0ssing/kino-in-karlsruhe/commit/1e903f67c268b9a5592e2ea64e88a567fc54ce77))
* keep screening day headers sticky in the modal ([e2bec2d](https://github.com/cr0ssing/kino-in-karlsruhe/commit/e2bec2d942b67c49479fbce019e94fb7fabe2202))
* make impressum server compatible ([4725789](https://github.com/cr0ssing/kino-in-karlsruhe/commit/4725789b525706d144490e3efc577ff04f0b5ca7))
* preserve movie backdrops and reset modal scroll state between films ([9e5cfd4](https://github.com/cr0ssing/kino-in-karlsruhe/commit/9e5cfd4abbe21ae43f01b71b480b178aded7969f))
* respect iOS safe areas in installed PWA ([698a8f0](https://github.com/cr0ssing/kino-in-karlsruhe/commit/698a8f0f41ab04740087453d115f06696694987c))
* schedule crawls once and replace screenings atomically ([6a70642](https://github.com/cr0ssing/kino-in-karlsruhe/commit/6a706429b1331b5aacaf9e8db870901c95211b47))
* strip "Frühstückskino" prefix from Schauburg movie titles ([95d0fe4](https://github.com/cr0ssing/kino-in-karlsruhe/commit/95d0fe4f096cdbc83150c4bd85d27e61e44b097c))
* update Node.js to 26.15.1 ([9b5258f](https://github.com/cr0ssing/kino-in-karlsruhe/commit/9b5258f153a084476c820853864aaac96779b240))


### Performance Improvements

* load responsive posters, stream skeletons and reuse weekly movie data ([3601cfa](https://github.com/cr0ssing/kino-in-karlsruhe/commit/3601cfab233071eb91cf2965d9aceb070be3ce61))

## [1.8.0](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v1.7.0...v1.8.0) (2025-12-09)


### Features

* better error handling for tmdb calls ([ab5ccbe](https://github.com/cr0ssing/kino-in-karlsruhe/commit/ab5ccbea54332b94cb8aeefd83b7f053ffd20f1a))
* make start hour of timetable dynamic when screenings before 9 AM ([9492b7e](https://github.com/cr0ssing/kino-in-karlsruhe/commit/9492b7e589db43549245f5d5611f0e40ee395e95))
* update to next 16 ([4309005](https://github.com/cr0ssing/kino-in-karlsruhe/commit/430900587cc644c88a2fd9968ab3d50de9e7208b))


### Bug Fixes

* change crawler to work with new schauburg structure ([43c0dd7](https://github.com/cr0ssing/kino-in-karlsruhe/commit/43c0dd7101adfe06387491c7f066a698fd9a8099))
* crawler for kinemathek ([e49ec49](https://github.com/cr0ssing/kino-in-karlsruhe/commit/e49ec490497561bfa29e8822cf8e8e831de0cfc5))
* use client on Footer component ([8b900f1](https://github.com/cr0ssing/kino-in-karlsruhe/commit/8b900f1aa7739561b8a0837c95d9a8e59e075450))

## [1.7.0](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v1.6.0...v1.7.0) (2025-09-27)


### Features

* add link from entry popover to movie detail modal ([b18b9d2](https://github.com/cr0ssing/kino-in-karlsruhe/commit/b18b9d2089aa83c601ad1f6257006caefda521b3))
* custom movie images for sneak previews ([5654a17](https://github.com/cr0ssing/kino-in-karlsruhe/commit/5654a170d1cfaa8486388d0b8ca849212c3cb8b8))
* show letterboxd link in movie modal ([1b6bd94](https://github.com/cr0ssing/kino-in-karlsruhe/commit/1b6bd94223f735bde33f7a6e18d919b9cc791d70))


### Bug Fixes

* make crawler more robust ([2e91efb](https://github.com/cr0ssing/kino-in-karlsruhe/commit/2e91efb8986eba3d4cbf726bc464994a29f65e5e))
* update dom element id for filmpalast crawler ([f5fa5d4](https://github.com/cr0ssing/kino-in-karlsruhe/commit/f5fa5d42ad3dda82a891f5a69409c22f71883f6f))
* update pnpm lockfile ([0dd5fc0](https://github.com/cr0ssing/kino-in-karlsruhe/commit/0dd5fc09ffab78c2844ed24485da7722d7705e2d))

## [1.6.0](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v1.5.0...v1.6.0) (2025-06-22)


### Features

* preserve state with query params ([4d64c3f](https://github.com/cr0ssing/kino-in-karlsruhe/commit/4d64c3ff89485eddf190501475b8e2fbf74dbbc1))

## [1.5.0](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v1.4.0...v1.5.0) (2025-06-10)


### Features

* add "Add to Calendar" feature ([9c11365](https://github.com/cr0ssing/kino-in-karlsruhe/commit/9c11365def05c3e137a98b1666f6bc84d9b9b86a))
* rewrite schauburg crawler for new website ([abc3e75](https://github.com/cr0ssing/kino-in-karlsruhe/commit/abc3e75bd9ef1dfce50aafab5f2b0fbab4255f0b))


### Bug Fixes

* add "OV-Sneak" to blacklisted movie titles ([8951321](https://github.com/cr0ssing/kino-in-karlsruhe/commit/89513218ad089713d855e3e8676c8cf9f29e945b))
* align close button in AddToCalendarModal at the top ([c3d2f5b](https://github.com/cr0ssing/kino-in-karlsruhe/commit/c3d2f5ba8619da14adcb3ca3cec24b9440316153))
* properly align elements in AddToCalendar Modal ([d7a340a](https://github.com/cr0ssing/kino-in-karlsruhe/commit/d7a340a8c13dd82f46d7f45b4bf66cd7742570a7))

## [1.4.0](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v1.3.3...v1.4.0) (2025-06-03)


### Features

* in crawler strip segments after "-" for movie search ([f9c391a](https://github.com/cr0ssing/kino-in-karlsruhe/commit/f9c391abbe50ad22b8992438bc255fc3d03baa73))


### Bug Fixes

* bump dependencies ([56702aa](https://github.com/cr0ssing/kino-in-karlsruhe/commit/56702aa31b6c04aa5973673a15beec91a1860c8f))
* enhance error handling in TMDB API calls in crawler ([cb2fc8c](https://github.com/cr0ssing/kino-in-karlsruhe/commit/cb2fc8c51be0b61ed15f8b582fc098f7d8148681))
* make search for movie more robust in crawler ([0c802ad](https://github.com/cr0ssing/kino-in-karlsruhe/commit/0c802ada017371f1a9b6f4c17441e1ae8de09a1e))

## [1.3.3](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v1.3.2...v1.3.3) (2025-03-24)


### Bug Fixes

* update dependency versions ([f81adda](https://github.com/cr0ssing/kino-in-karlsruhe/commit/f81adda7e6bd76ff3e8acb8e9f94f0ea6de7fd1d))
* use correct encoding of crawled Schauburg HTML ([1370d7f](https://github.com/cr0ssing/kino-in-karlsruhe/commit/1370d7f0685105d141888ae6e1da40206a6d6c7a))

## [1.3.2](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v1.3.1...v1.3.2) (2025-03-08)


### Bug Fixes

* lower zIndex of poster overlay so that it does not overlay the checkboxes ([098438a](https://github.com/cr0ssing/kino-in-karlsruhe/commit/098438aca1f66371a31b0fb43e1e596cf51ecd52))

## [1.3.1](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v1.3.0...v1.3.1) (2025-03-05)


### Bug Fixes

* change zIndexes so that week navigation does not overlay modal and checkboxes do not overlay week navigation ([430881a](https://github.com/cr0ssing/kino-in-karlsruhe/commit/430881ac375573ae8aeaa6155f19f4d70ca50357))

## [1.3.0](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v1.2.0...v1.3.0) (2025-03-05)


### Features

* add extended movie grid ([a8eb031](https://github.com/cr0ssing/kino-in-karlsruhe/commit/a8eb031b83b4694ad61fa9a930039c2f2404235a))


### Bug Fixes

* allow pinch zoom on modal ([cd4b92f](https://github.com/cr0ssing/kino-in-karlsruhe/commit/cd4b92ff3d7445772ad18f8f66f39836f324be18))
* avoid overlapping screenings ([b940c41](https://github.com/cr0ssing/kino-in-karlsruhe/commit/b940c41680f4c8ac1b205700148bee65bb6f84cb))
* catch screenings from Kinemathek with month "März" ([100d2e5](https://github.com/cr0ssing/kino-in-karlsruhe/commit/100d2e5f1c3d09f74a33535168398b43f809b129))

## [1.2.0](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v1.1.0...v1.2.0) (2025-02-10)


### Features

* remove unwanted properties from Schauburg crawler ([3f6c6c8](https://github.com/cr0ssing/kino-in-karlsruhe/commit/3f6c6c8568b97e14ea7a9490ef9192750c6d4a0c))
* use react-compiler ([a8bf1f7](https://github.com/cr0ssing/kino-in-karlsruhe/commit/a8bf1f72b79a2a2d999c685dba34cc46d7924d12))


### Bug Fixes

* flickering layout on loading and improve loading state ([7afdc80](https://github.com/cr0ssing/kino-in-karlsruhe/commit/7afdc806818c39d7a9959e9e9963d16a55fb5554))

## [1.1.0](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v1.0.0...v1.1.0) (2025-02-04)


### Features

* add movie modal ([7e911ce](https://github.com/cr0ssing/kino-in-karlsruhe/commit/7e911ce83c867447174f0f7dedacb8308f8fddbb))
* add search icon on search bar ([35eca87](https://github.com/cr0ssing/kino-in-karlsruhe/commit/35eca8795f03357affa21e927fa3c723eee5771a))
* adjust viewport size narrow ([35eca87](https://github.com/cr0ssing/kino-in-karlsruhe/commit/35eca8795f03357affa21e927fa3c723eee5771a))
* crawl movie backdrop urls ([7e911ce](https://github.com/cr0ssing/kino-in-karlsruhe/commit/7e911ce83c867447174f0f7dedacb8308f8fddbb))


### Bug Fixes

* hydration error on loading page in dark mode ([681f6f6](https://github.com/cr0ssing/kino-in-karlsruhe/commit/681f6f64f6e01f15bea7886764198005452dbb04))
* install newest version of corepack in docker image ([fc544cd](https://github.com/cr0ssing/kino-in-karlsruhe/commit/fc544cd88273502c978ba563544c13aa3b528452))

## [1.0.0](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v0.12.0...v1.0.0) (2025-01-21)


### Features

* update all dependencies to latest possible version ([e249ee7](https://github.com/cr0ssing/kino-in-karlsruhe/commit/e249ee7a872bac85b88cbe0c78aa0ed2f43b2bbe))
* use latest node lts ([d6a6005](https://github.com/cr0ssing/kino-in-karlsruhe/commit/d6a60050956058e1468869a24400cfde16bde7fb))


### Bug Fixes

* migrate eslint config file to version 9 flat config ([8c24804](https://github.com/cr0ssing/kino-in-karlsruhe/commit/8c2480416429badb689357f53a6422dda225d2be))


### Miscellaneous Chores

* release 1.0.0 ([e249ee7](https://github.com/cr0ssing/kino-in-karlsruhe/commit/e249ee7a872bac85b88cbe0c78aa0ed2f43b2bbe))

## [0.12.0](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v0.11.0...v0.12.0) (2025-01-20)


### Features

* add context menu for refresh and change color scheme ([c0d7453](https://github.com/cr0ssing/kino-in-karlsruhe/commit/c0d7453709d2451df06bd0c9b162b45f29ec615d))
* add dark mode ([c0d7453](https://github.com/cr0ssing/kino-in-karlsruhe/commit/c0d7453709d2451df06bd0c9b162b45f29ec615d))
* adjust text color of pulltorefresh to color scheme ([0142bd6](https://github.com/cr0ssing/kino-in-karlsruhe/commit/0142bd6d5f1bc8bf3831465c382a2f0cef696744))
* consolidate responsive breakpoint with useContext ([a2b4e9a](https://github.com/cr0ssing/kino-in-karlsruhe/commit/a2b4e9ad086ae5e643e8d727533e9c65d2d712ff))
* consolidate used color ([c0d7453](https://github.com/cr0ssing/kino-in-karlsruhe/commit/c0d7453709d2451df06bd0c9b162b45f29ec615d))


### Bug Fixes

* replace generated icons with better versions ([04dec4f](https://github.com/cr0ssing/kino-in-karlsruhe/commit/04dec4fa46d2d6b4d0c42beb95efd329dc7d68d2))

## [0.11.0](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v0.10.0...v0.11.0) (2025-01-18)


### Features

* add refresh button for desktop PWA ([5ed4987](https://github.com/cr0ssing/kino-in-karlsruhe/commit/5ed4987bb206fc7c0f8d61051fe600b3d17a9fc9))
* add show all button for cinema filter in mobile ([0adff8e](https://github.com/cr0ssing/kino-in-karlsruhe/commit/0adff8e41703d0f95197070539053e2dac04522b))
* add switch to only show new releases ([8403d6d](https://github.com/cr0ssing/kino-in-karlsruhe/commit/8403d6d9a921b57c14f1fa5aefb26500aca07788))
* enable pull to refresh in iOS PWA ([c51cec3](https://github.com/cr0ssing/kino-in-karlsruhe/commit/c51cec373d4a73bff627c3dfe52cb3bb5d43d592))
* give posters in movie carousel fixed responsive width ([f9f08a5](https://github.com/cr0ssing/kino-in-karlsruhe/commit/f9f08a58eefc1feefc90312435567afedcacf95f))
* make timetable more compact ([da8f9b1](https://github.com/cr0ssing/kino-in-karlsruhe/commit/da8f9b1fc179c0f119fa55bfa98ef029f193d6a0))
* prefetch current week for title onClick ([aeb7486](https://github.com/cr0ssing/kino-in-karlsruhe/commit/aeb7486461c99b4f165c3c6b0d9dc1c0be70c7e1))
* responsively place movie filters ([37701d1](https://github.com/cr0ssing/kino-in-karlsruhe/commit/37701d1a63045c73222f2d9a7ab474ced8e2bdbe))
* show loading spinner on page load ([025d4f0](https://github.com/cr0ssing/kino-in-karlsruhe/commit/025d4f066b5d75ba971963890b0e31a1c4397f3a))
* switch timetable to all days if view is not mobile ([0adff8e](https://github.com/cr0ssing/kino-in-karlsruhe/commit/0adff8e41703d0f95197070539053e2dac04522b))
* use combobox instead of chip in mobile view for cinema filter ([05e3afb](https://github.com/cr0ssing/kino-in-karlsruhe/commit/05e3afbf2b38a42f36096084a7005ce60abaab92))
* use next router for refreshing on pulldown ([14a989b](https://github.com/cr0ssing/kino-in-karlsruhe/commit/14a989b83f628feaa618901419f3e001728cbf33))


### Bug Fixes

* add eslint hint for detecting iOS PWA ([408e4e1](https://github.com/cr0ssing/kino-in-karlsruhe/commit/408e4e10bcc9e3c23a72ea20ee482b72cf60961b))
* get zIndex of components right ([8935751](https://github.com/cr0ssing/kino-in-karlsruhe/commit/8935751f44525011b30588aa665909c1c19da684))
* place movie filter buttons above posters ([8d9dde4](https://github.com/cr0ssing/kino-in-karlsruhe/commit/8d9dde4c494127699f6c6ab23e4c5d45faa2b9e6))
* reset cinemasFilter if available cinemas change ([0adff8e](https://github.com/cr0ssing/kino-in-karlsruhe/commit/0adff8e41703d0f95197070539053e2dac04522b))
* use pulltorefresh in useEffect ([9285487](https://github.com/cr0ssing/kino-in-karlsruhe/commit/92854875da9e8dd2242b100115fc72c992cee7a6))
* use pulltorefresh on the client side ([06beda1](https://github.com/cr0ssing/kino-in-karlsruhe/commit/06beda16b9b76adc831f7ff9c30777e272a4ae3a))

## [0.10.0](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v0.9.0...v0.10.0) (2025-01-16)


### Features

* add PWA support ([c7bd0d3](https://github.com/cr0ssing/kino-in-karlsruhe/commit/c7bd0d39b0ebbe87d15581cdd033293af070c231))
* highlight today in timetable ([201e0c3](https://github.com/cr0ssing/kino-in-karlsruhe/commit/201e0c39b7cfedd6620197932437d0c15b53ce16))
* show dates in timetable header ([201e0c3](https://github.com/cr0ssing/kino-in-karlsruhe/commit/201e0c39b7cfedd6620197932437d0c15b53ce16))


### Bug Fixes

* abbreviate day names on very narrow displays ([d550531](https://github.com/cr0ssing/kino-in-karlsruhe/commit/d5505316e4e8d578b812d6333a3a4099ae8c370d))
* do not scroll on routing to different week ([6ad53ac](https://github.com/cr0ssing/kino-in-karlsruhe/commit/6ad53ac9bfe83c30ec7c28a6bc4702fe7dc06ecb))
* highlight today in timestable even when its only day that is displayed ([d550531](https://github.com/cr0ssing/kino-in-karlsruhe/commit/d5505316e4e8d578b812d6333a3a4099ae8c370d))

## [0.9.0](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v0.8.1...v0.9.0) (2025-01-15)


### Features

* add dependabot version updates ([d76b96a](https://github.com/cr0ssing/kino-in-karlsruhe/commit/d76b96abc9d5afee8409230695ccf4f2dfe4e1e7))
* stick week nav to the top ([75a1a6b](https://github.com/cr0ssing/kino-in-karlsruhe/commit/75a1a6b7224f0313d26bd9b88e79fbd887fe52d6))
* use chips for cinema filter ([ae2cc93](https://github.com/cr0ssing/kino-in-karlsruhe/commit/ae2cc93c0a957ee0ba6fa684152a2e4e30aee7cb))

## [0.8.1](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v0.8.0...v0.8.1) (2025-01-14)


### Bug Fixes

* add embla to dependencies to avoid type error ([dc4a560](https://github.com/cr0ssing/kino-in-karlsruhe/commit/dc4a5600792b5ac158bfde6342468fd0e3996ef5))

## [0.8.0](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v0.7.2...v0.8.0) (2025-01-14)


### Features

* add link to title to go to current week ([cd96a79](https://github.com/cr0ssing/kino-in-karlsruhe/commit/cd96a79af745b3f1fbefc23522dca5f88a9d4c9f))
* add searchbar to search for movie ([ee147ef](https://github.com/cr0ssing/kino-in-karlsruhe/commit/ee147ef62ef6ea30cf64decc9dc8b6de9e0abe4e))
* create manifest for docker images ([b858676](https://github.com/cr0ssing/kino-in-karlsruhe/commit/b85867684c6135f4bfa77dfdfc8d1521bc889086))
* fix width of movie carousel poster for wide windows ([8b2c05b](https://github.com/cr0ssing/kino-in-karlsruhe/commit/8b2c05bd351b18f3afbfd8c84827f1476e6ec419))
* use special fontfor title ([02226a4](https://github.com/cr0ssing/kino-in-karlsruhe/commit/02226a4b33b38f845e8386dfed699c7723e0ec37))


### Bug Fixes

* add the description manually to the output of build step ([9aeacfd](https://github.com/cr0ssing/kino-in-karlsruhe/commit/9aeacfd4dd1dc012bfed2ac96d54ca86f5628089))
* formatting for annotation output ([a0729e5](https://github.com/cr0ssing/kino-in-karlsruhe/commit/a0729e52bdc680305f2ca6881756d15f4b50ebd0))
* provide annotations at image index level ([2d1f990](https://github.com/cr0ssing/kino-in-karlsruhe/commit/2d1f990437cc91b0c3d1a1bae6d4d4c4ec20c392))
* update version of docker/build-push-action to use annotations ([06fdea7](https://github.com/cr0ssing/kino-in-karlsruhe/commit/06fdea76e7827c50efc479e9997d0fddb9ca7c1c))
* use newer version of buildx for docker build ([097cffe](https://github.com/cr0ssing/kino-in-karlsruhe/commit/097cffe780565b37b705c2a7b0e67d739e7cd318))
* use updated version of docker build github actions ([6142333](https://github.com/cr0ssing/kino-in-karlsruhe/commit/61423338832f460941f593457580ba854ac96bca))

## [0.7.2](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v0.7.1...v0.7.2) (2025-01-12)


### Bug Fixes

* tag releases with "release" with "raw" rule ([39ebda6](https://github.com/cr0ssing/kino-in-karlsruhe/commit/39ebda60cb1c86d089a9fb59377c4c034242e6c9))

## [0.7.1](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v0.7.0...v0.7.1) (2025-01-12)


### Bug Fixes

* use tag match for tagging "release" for newest release ([52084f8](https://github.com/cr0ssing/kino-in-karlsruhe/commit/52084f8112d48a2fb5de7501d8888c1e7bd5ad8c))

## [0.7.0](https://github.com/cr0ssing/kino-in-karlsruhe/compare/v0.6.0...v0.7.0) (2025-01-12)


### Features

* add favicon ([9af40c2](https://github.com/cr0ssing/kino-in-karlsruhe/commit/9af40c25123fde01a35cbe64ace7f0e27a4951c3))
* add title and icons ([14cf6f7](https://github.com/cr0ssing/kino-in-karlsruhe/commit/14cf6f79dfa09d04f474e2fd3e41d24275018922))
* change primary color ([38dcb77](https://github.com/cr0ssing/kino-in-karlsruhe/commit/38dcb77134692284bfd5d45beee8e3e8391b48c9))
* change release please release-type to node ([8c4b73d](https://github.com/cr0ssing/kino-in-karlsruhe/commit/8c4b73d10145ea5c7cadfc664a2f0d36a43dd586))
* extract length and releaseDate from screenings ([820b94f](https://github.com/cr0ssing/kino-in-karlsruhe/commit/820b94f0d0d5bfe75a3eff8526722894f822f214))
* make crawler scheduling configurable by env variable ([235ba12](https://github.com/cr0ssing/kino-in-karlsruhe/commit/235ba129450caf2e5e16c42a2909ef1eb054c859))
* tag latest release docker image with "release" ([bc2a957](https://github.com/cr0ssing/kino-in-karlsruhe/commit/bc2a9579d0f36b5dfd383db47369b8b1e8f5e421))


### Bug Fixes

* center title icon responsively ([37ba4f0](https://github.com/cr0ssing/kino-in-karlsruhe/commit/37ba4f01e38d1fdec52a82dc4d9f3ea3e8c28ff8))
* make height of movie carousel completely dynamic ([b8d326f](https://github.com/cr0ssing/kino-in-karlsruhe/commit/b8d326f22bfcd02b93bb8fdd5a0bbd51f2a7732d))
* pass length extracted from Kinemathek correctly ([8e5c94a](https://github.com/cr0ssing/kino-in-karlsruhe/commit/8e5c94abeafc78191b4a8137f44631a2a6c949b0))
* test if env var for scheduling pattern is set ([ef00e1b](https://github.com/cr0ssing/kino-in-karlsruhe/commit/ef00e1b6ce411b6c564ee1e074615a9abf5ec93c))

## 0.6.0 (2025-01-10)


### Features

* add blacklist for movie titles not to search for in tmdb ([5840381](https://github.com/cr0ssing/kino-in-karlsruhe/commit/5840381a97f8e6c65142f527426013f03951a4d3))
* add button to reset movie filter ([465b26f](https://github.com/cr0ssing/kino-in-karlsruhe/commit/465b26f3ed3874f07d8165e2f8c6b9d5f784a69c))
* add code of conduct and contributing files ([0d9d2d0](https://github.com/cr0ssing/kino-in-karlsruhe/commit/0d9d2d0fa4de9efdb8ca05c9d80ae410e46bc432))
* add color for cinemas ([555d164](https://github.com/cr0ssing/kino-in-karlsruhe/commit/555d164898bc3fd4aa95643d6b6c5473c1e15aa1))
* add deployment via docker ([50bed10](https://github.com/cr0ssing/kino-in-karlsruhe/commit/50bed1096598c44b6caaac0c477dc1b667f89db1))
* add docker compose for dev ([d4cdd04](https://github.com/cr0ssing/kino-in-karlsruhe/commit/d4cdd04210f5e6b08b94baa988dd521041c8afbc))
* add footer and impress ([df63426](https://github.com/cr0ssing/kino-in-karlsruhe/commit/df63426246510e4145429594adc30ec080e4fb1e))
* add github action to deploy docker image to ghcr ([05d9b93](https://github.com/cr0ssing/kino-in-karlsruhe/commit/05d9b9383712d9cae4ea94a51a490ff0a8323770))
* add index to startTime of screening ([05e2bba](https://github.com/cr0ssing/kino-in-karlsruhe/commit/05e2bba0e1ec78584e26aa661b9ffafe50776b87))
* add license ([fad170d](https://github.com/cr0ssing/kino-in-karlsruhe/commit/fad170df20e0ad4dbcd26dc95726c7f55c2c05dc))
* add release-please github action ([d3ad339](https://github.com/cr0ssing/kino-in-karlsruhe/commit/d3ad3396590db802b08f2547dcdf9859ed8cf6c0))
* add seed for mock data ([fb4eb98](https://github.com/cr0ssing/kino-in-karlsruhe/commit/fb4eb9846a672f70596c64de8a6efd642fcf1098))
* add simple design ([a99c04f](https://github.com/cr0ssing/kino-in-karlsruhe/commit/a99c04f36a8bacfc6aa2ebcd621b7a1bfb7e8944))
* add tooltip to week nav buttons ([2b47e92](https://github.com/cr0ssing/kino-in-karlsruhe/commit/2b47e9203daa814e52698c0175fec8e0b343cfd3))
* add universum crawler ([2923c4f](https://github.com/cr0ssing/kino-in-karlsruhe/commit/2923c4f4e2ca93855cee8289b2faf1c95737614d))
* added cinema filter ([27f8ccd](https://github.com/cr0ssing/kino-in-karlsruhe/commit/27f8ccddfeb31047ce3c2d9508d22e3690227862))
* added Filmpalast crawler ([2b2714b](https://github.com/cr0ssing/kino-in-karlsruhe/commit/2b2714bd869869cdcd6c38f977f62cf8e7be6667))
* added kinemathek crawler ([03c9fa2](https://github.com/cr0ssing/kino-in-karlsruhe/commit/03c9fa2364e2b44c403e1499cab43f00bac6107b))
* added Schauburg crawler ([079aa61](https://github.com/cr0ssing/kino-in-karlsruhe/commit/079aa6171fbf56a27cd66b770b220a770e18e53e))
* added toggle to only display one day ([a203afa](https://github.com/cr0ssing/kino-in-karlsruhe/commit/a203afa642e27f74e7a22604d10a5217b30371e6))
* added week selector ([ad6a7a9](https://github.com/cr0ssing/kino-in-karlsruhe/commit/ad6a7a9c84feeefcd8d7d142274efe4b96d3dd3b))
* assign multiple search strings to each movie ([5d3909f](https://github.com/cr0ssing/kino-in-karlsruhe/commit/5d3909f89d4dcdfb40dbc021aade9fec7648405b))
* calculate stale time for dataRange query ([1662f5f](https://github.com/cr0ssing/kino-in-karlsruhe/commit/1662f5fb6dda44d5ed6e82c42005e8de8a9e83b5))
* calendar timetable ([65732e7](https://github.com/cr0ssing/kino-in-karlsruhe/commit/65732e70b6d4838c36476b458006269f1822c5ab))
* change scheduler time to 2 AM ([a947e78](https://github.com/cr0ssing/kino-in-karlsruhe/commit/a947e788cdfd744871ad170fcecbe18094492c3a))
* combine screening with same movie and startTime ([76c0666](https://github.com/cr0ssing/kino-in-karlsruhe/commit/76c0666aab1544e2fc34b3b6e51b6a90994b516e))
* consolidate screening properties ([4db2e29](https://github.com/cr0ssing/kino-in-karlsruhe/commit/4db2e2946ee37f76694308e748550c041a51b5c6))
* display more movies depending on window width ([d07b8e3](https://github.com/cr0ssing/kino-in-karlsruhe/commit/d07b8e3b4b270ea1d7ffe85792cfcdfd37642135))
* display properties in combined screening per cinema ([adb8f1a](https://github.com/cr0ssing/kino-in-karlsruhe/commit/adb8f1a86703cd08eba458094f235083469682d3))
* display title in fallback poster ([aca896e](https://github.com/cr0ssing/kino-in-karlsruhe/commit/aca896e70d859f179410b7b0d056d8d496cc312a))
* don't delete movies on seeding ([ca62c1c](https://github.com/cr0ssing/kino-in-karlsruhe/commit/ca62c1c41efd406e976ad066e19cefbbc18f7d7d))
* fetch posters from TMDB ([e790a27](https://github.com/cr0ssing/kino-in-karlsruhe/commit/e790a27f29c11ab6a7d7d73fd87d90ce001bca0a))
* highlight new movies ([fc02a0e](https://github.com/cr0ssing/kino-in-karlsruhe/commit/fc02a0eb73af2a4a93e985cea21a1fb841d1e25a))
* implement week navigation logic and disable buttons when no screenings are available ([f09eb7d](https://github.com/cr0ssing/kino-in-karlsruhe/commit/f09eb7d6bf51ac1cb0ba4ef4f02c033aa3635e54))
* improve screening deletion logic ([62caf09](https://github.com/cr0ssing/kino-in-karlsruhe/commit/62caf09f7ccee3dec163103e18733d47653a39b9))
* init t3-stack ([cd42f72](https://github.com/cr0ssing/kino-in-karlsruhe/commit/cd42f72c1450ff69cbecf47f020cf7e5348a8dc5))
* integrate Mantine ([4b6d5c2](https://github.com/cr0ssing/kino-in-karlsruhe/commit/4b6d5c2205b43e1405c4f36b7e16d5e7c1a79bc4))
* make carousel responsive ([6633bf1](https://github.com/cr0ssing/kino-in-karlsruhe/commit/6633bf1a84f5398387bd25184e6515e55e7ad2f4))
* make week navigation responsive ([4dca300](https://github.com/cr0ssing/kino-in-karlsruhe/commit/4dca300fa923889a239e4f7afea308c0ebd025ea))
* minor styling adjustments ([ecce9c3](https://github.com/cr0ssing/kino-in-karlsruhe/commit/ecce9c31fdb03b3967f52bdefba2c2e2721064e7))
* move week nav to own component ([127682b](https://github.com/cr0ssing/kino-in-karlsruhe/commit/127682bca185d949f0d0bcd6f5823caa1845d24c))
* MVP api and data model ([33dbecc](https://github.com/cr0ssing/kino-in-karlsruhe/commit/33dbeccda9988c14fb65b832d49b99ab48fbec38))
* only show movie filters on demand ([56ca96b](https://github.com/cr0ssing/kino-in-karlsruhe/commit/56ca96be7c5062e7e3177c7d70ad6fcfa854c264))
* optimize WeekNavigation layout when mobile ([d1d2ed7](https://github.com/cr0ssing/kino-in-karlsruhe/commit/d1d2ed71d2b3c74513f718f437bc25c070a4458b))
* persist releaseDate ([7c3cae4](https://github.com/cr0ssing/kino-in-karlsruhe/commit/7c3cae41c2db079a8da5c9c0574a7cd2a77ac080))
* place button to filter movie in corner of poster ([f649114](https://github.com/cr0ssing/kino-in-karlsruhe/commit/f64911423cdc419f5a40ce7340594220d8353b52))
* prefetch next and last week on apge load ([854a6b9](https://github.com/cr0ssing/kino-in-karlsruhe/commit/854a6b9215806997478becff82b6767ff6815cfb))
* remove pagination from screenings api ([6970448](https://github.com/cr0ssing/kino-in-karlsruhe/commit/69704488f5f2d65562a521bf2b457ed2f667fba1))
* save posterUrl in DB ([2b2714b](https://github.com/cr0ssing/kino-in-karlsruhe/commit/2b2714bd869869cdcd6c38f977f62cf8e7be6667))
* seed script uses dayjs ([f433c33](https://github.com/cr0ssing/kino-in-karlsruhe/commit/f433c33b5127c0efee50ea7e61c6901e6d90923b))
* simplify data fetching ([5db5561](https://github.com/cr0ssing/kino-in-karlsruhe/commit/5db5561fd6a41f89ebc89a5e6785b9b625d8a1db))
* sort movies by popularity ([8919cba](https://github.com/cr0ssing/kino-in-karlsruhe/commit/8919cbab25fe6207fd22aa4a2e51bda6b624c5e8))
* styling Carousel ([7e1c161](https://github.com/cr0ssing/kino-in-karlsruhe/commit/7e1c1617c36d25cca5cccfe4fed898a9538d5550))
* update readme ([a4b499f](https://github.com/cr0ssing/kino-in-karlsruhe/commit/a4b499f87f9ff1fcbfbeb36f786eb21cdb921144))
* use crawler in DB seeding ([2b2714b](https://github.com/cr0ssing/kino-in-karlsruhe/commit/2b2714bd869869cdcd6c38f977f62cf8e7be6667))
* use localized titles for movies ([5d3909f](https://github.com/cr0ssing/kino-in-karlsruhe/commit/5d3909f89d4dcdfb40dbc021aade9fec7648405b))
* use more calendarly layout ([4aa4763](https://github.com/cr0ssing/kino-in-karlsruhe/commit/4aa4763379dc87a8fdeaa4312d6d6942a7081d4b))
* use published image for docker compose ([76fdad7](https://github.com/cr0ssing/kino-in-karlsruhe/commit/76fdad7e628fe684f925ddda967b44e02668696c))
* when mobile switch to monday in not current weeks ([3a90251](https://github.com/cr0ssing/kino-in-karlsruhe/commit/3a90251c15cf32173c1e835132e817a5e45b6355))


### Bug Fixes

* accept processed \n in impress env var ([6792abf](https://github.com/cr0ssing/kino-in-karlsruhe/commit/6792abf1b293d68f66cc4db343947c0c49dd19de))
* add annotations to docker push action ([3af9c94](https://github.com/cr0ssing/kino-in-karlsruhe/commit/3af9c9480f1bb63bb36c3bbbc182573e1bea2a34))
* add license file to ignored files for license headers ([9d6a7e6](https://github.com/cr0ssing/kino-in-karlsruhe/commit/9d6a7e69d616388936d56e92b081b5eead53f853))
* align elements in carousel at the start to prevent flickering on load ([148a193](https://github.com/cr0ssing/kino-in-karlsruhe/commit/148a19331cf63ac4a03af61ec6023a6982d4d178))
* assign keys ([cf05a3a](https://github.com/cr0ssing/kino-in-karlsruhe/commit/cf05a3af4b73fb35c7cb4dad172a7af8ccb980d2))
* avoid double entries in Kinemathek crawler ([73ace7c](https://github.com/cr0ssing/kino-in-karlsruhe/commit/73ace7cb4789b0ed6bafbc8553e953fb3ae77db3))
* avoid overlapping elements in timetable ([43c8c6e](https://github.com/cr0ssing/kino-in-karlsruhe/commit/43c8c6e64db29347758bcc863beab34db4d6c875))
* await page search params ([75ade25](https://github.com/cr0ssing/kino-in-karlsruhe/commit/75ade256296f5201065de2f6f50bdb28710fff42))
* await search params ([98faf2a](https://github.com/cr0ssing/kino-in-karlsruhe/commit/98faf2a9368db59c76f8d33cdf73e059b70f101d))
* correct comment format for prisma file ([ccf14e9](https://github.com/cr0ssing/kino-in-karlsruhe/commit/ccf14e9eeb25f8d1055a01f8791faa091b6bb4ce))
* correct space character in footer ([1059422](https://github.com/cr0ssing/kino-in-karlsruhe/commit/1059422b274a79fcde723d6cfc43cd92c3705b24))
* correct start and end of week ([ff20ae9](https://github.com/cr0ssing/kino-in-karlsruhe/commit/ff20ae94294582c2cf894b120d8b1fc298b05e7d))
* don't wrap element of weeknav ([2b47e92](https://github.com/cr0ssing/kino-in-karlsruhe/commit/2b47e9203daa814e52698c0175fec8e0b343cfd3))
* explicitly state postcss-import as dev dependency ([7cbafa8](https://github.com/cr0ssing/kino-in-karlsruhe/commit/7cbafa83d0f4870710c6949846bc569d2ccff778))
* fetch startTimes from 00:00 ([c68efd0](https://github.com/cr0ssing/kino-in-karlsruhe/commit/c68efd0e1261170061f96d50cf40e4ebc51b9d98))
* fetch sunday too ([a9f247b](https://github.com/cr0ssing/kino-in-karlsruhe/commit/a9f247b7f9c9cd25735e5b3e644274b678909889))
* handle env during build ([94d68dc](https://github.com/cr0ssing/kino-in-karlsruhe/commit/94d68dcf6afefb41a07a2ef02a995ffe5a5083f8))
* handle state of timetable properly ([96961f6](https://github.com/cr0ssing/kino-in-karlsruhe/commit/96961f69c1ab37c066cab8d8bc374e8473e9b44a))
* make impress page dynamic ([d889c33](https://github.com/cr0ssing/kino-in-karlsruhe/commit/d889c33c6f8e9f070d52653fd98a5fd8d6c8f81c))
* make movie carousel responsive while preserving equal slide size ([cf3fe0f](https://github.com/cr0ssing/kino-in-karlsruhe/commit/cf3fe0f727c15f5d5dce6a5b7fa004531b0aa759))
* make room in column for screenings spanning two time slots ([e031d70](https://github.com/cr0ssing/kino-in-karlsruhe/commit/e031d7034466d43e0eb7684e808cd2e396f5863e))
* put components in correct folder ([e89fe0e](https://github.com/cr0ssing/kino-in-karlsruhe/commit/e89fe0e9af364047970a6ab9bfb898cda8dc627f))
* remove running action conditionally ([af57c9c](https://github.com/cr0ssing/kino-in-karlsruhe/commit/af57c9cfc831e00fc06236fbf4ef492c95ecb82f))
* set timezone in docker image to Berlin ([23fc084](https://github.com/cr0ssing/kino-in-karlsruhe/commit/23fc0841e87587e59a2200836eaf43babd29bdc6))
* specify build platform in Dockerfile ([3af9c94](https://github.com/cr0ssing/kino-in-karlsruhe/commit/3af9c9480f1bb63bb36c3bbbc182573e1bea2a34))
* start week on monday ([81a86a6](https://github.com/cr0ssing/kino-in-karlsruhe/commit/81a86a698ffa92f41b4a0864e0c598dd35b1f75c))
* use ids for cinema filter ([9518b92](https://github.com/cr0ssing/kino-in-karlsruhe/commit/9518b92026f636992924a4a289c563ef990456cd))
* use promise for search params type ([dca3bdb](https://github.com/cr0ssing/kino-in-karlsruhe/commit/dca3bdba7f7aa0bc2bcfc9abf32e0fb9e5af16dc))
* useMemo for filteredScreenings by movie ([8ec7fea](https://github.com/cr0ssing/kino-in-karlsruhe/commit/8ec7fea850ccd5c4ef295d7f1c5fdf0ef4fda35f))


### Miscellaneous Chores

* release 0.6.0 ([bff6d0d](https://github.com/cr0ssing/kino-in-karlsruhe/commit/bff6d0d7cc1996c188f65f0267efeb93d960715e))
