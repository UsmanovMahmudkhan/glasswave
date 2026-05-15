# GlassWave Product And Technical Blueprint

## A. Open-Source Research Table

Research was checked on May 11, 2026 using npm registry metadata and GitHub repository metadata.

| Candidate | Link | License | Activity signal | TS / Electron / React fit | Reuse | Risk | Decision |
|---|---|---:|---|---|---|---|---|
| Electron | https://github.com/electron/electron | MIT | Active; GitHub pushed May 11, 2026; npm weekly downloads about 3.7M | Native fit | Desktop shell | Large binary/runtime surface | Use |
| electron-vite | https://github.com/alex8088/electron-vite | MIT | Active; GitHub pushed Apr 17, 2026; npm weekly downloads about 404K | Excellent TS/Vite/Electron fit | Build/dev pipeline | Version alignment with Vite can drift | Use |
| electron-builder | https://github.com/electron-userland/electron-builder | MIT | Active; pushed May 11, 2026; npm weekly downloads about 2.1M | Standard Electron packaging | Windows NSIS and macOS DMG | Native dependency rebuilds | Use |
| electron-updater | https://github.com/electron-userland/electron-builder | MIT | Active with electron-builder | Good future fit | Auto-update later | Requires signing/release infra | Optional later |
| React | https://github.com/facebook/react | MIT | Active; huge ecosystem | Strong renderer fit | UI | React 19 ecosystem changes | Use |
| Vite | https://github.com/vitejs/vite | MIT | Active; huge downloads | Strong renderer fit | Fast dev/build | Plugin version compatibility | Use |
| Tailwind CSS | https://github.com/tailwindlabs/tailwindcss | MIT | Active | Great for glass UI tokens | Styling | v4 syntax differs from old guides | Use |
| Framer Motion / Motion | https://github.com/motiondivision/motion | MIT | Active; npm weekly downloads about 34M | React compatible, typed | Page/panel transitions | Overuse can hurt performance | Use carefully |
| lucide-react | https://github.com/lucide-icons/lucide | ISC package | Active; npm weekly downloads about 73M | React typed | Product icons | Generic if overused | Use |
| Zustand | https://github.com/pmndrs/zustand | MIT | Active; npm weekly downloads about 34M | Excellent React state fit | Lightweight stores | Avoid putting audio nodes in global state | Use |
| better-sqlite3 | https://github.com/WiseLibs/better-sqlite3 | MIT | Active; npm weekly downloads about 6.2M | Main-process SQLite | Local DB | Native rebuild/signing packaging complexity | Use |
| Drizzle ORM | https://github.com/drizzle-team/drizzle-orm | Apache-2.0 | Active; npm weekly downloads about 8.7M | TS-first | Optional schema/query layer | Adds abstraction for student MVP | Optional later |
| music-metadata | https://github.com/Borewit/music-metadata | MIT | Active; npm weekly downloads about 1.1M | Typed Node metadata parser | Tags/duration/cover art | Some malformed files fail | Use |
| fast-glob | https://github.com/mrmlnc/fast-glob | MIT | Mature; huge downloads | Node compatible | Library scanning | No watching by itself | Use |
| chokidar | https://github.com/paulmillr/chokidar | MIT | Active | Node compatible | Future folder watching | File watcher edge cases | Optional later |
| zod | https://github.com/colinhacks/zod | MIT | Active; huge downloads | Strong TS fit | IPC validation | Runtime cost negligible here | Use |
| @lrc-maker/lrc-parser | https://www.npmjs.com/package/@lrc-maker/lrc-parser | MIT | Low activity; 94 weekly downloads | Typed | LRC parsing | Too small/inactive | Avoid; implemented small parser |
| howler.js | https://github.com/goldfire/howler.js | MIT | Mature | Web audio abstraction | Audio playback | Harder analyser/filters/local media control | Avoid for core |
| wavesurfer.js | https://github.com/katspaugh/wavesurfer.js | BSD-3-Clause | Active | Browser compatible | Waveform display later | Not needed for visualizer identity | Optional |
| Museeks | https://github.com/martpie/museeks | MIT | Active; 2.1K stars | Electron music player | Architecture study only | Basic-player direction differs | Study, do not copy |
| Nuclear | https://github.com/nukeop/nuclear | AGPL-3.0 | Active; 17.5K stars | Electron music app | Ideas only | AGPL and streaming focus | Avoid code reuse |
| Feishin | https://github.com/jeffvli/feishin | GPL-3.0 | Active; 8.3K stars | Modern music player | Ideas only | GPL and self-hosted focus | Avoid code reuse |
| Cider 1 | https://github.com/ciderapp/Cider | AGPL-3.0 | Archived; pushed Dec 2024 | Electron-ish music app | None | Archived and AGPL | Avoid |

## B. Recommended Final Tech Stack

Use Electron, electron-vite, TypeScript, React, Tailwind CSS v4, Framer Motion, Zustand, better-sqlite3, music-metadata, fast-glob, zod, lucide-react, Web Audio API, and electron-builder. Keep the playback and visualizer engine custom because the product identity depends on real analyser-driven canvas styles.

## C. Final App Concept

Name: GlassWave.
Short description: a privacy-first local desktop music player that turns a local library into customizable visual mood rooms.
Main selling point: local playback plus mood-specific glass UI, visualizers, lyrics, themes, focus sessions, and ambient layers.
Target users: students, creators, developers, and privacy-minded music listeners.
Why unique: it combines desktop local-first behavior with an experiential listening environment instead of cloning streaming apps.

## D. Feature List

MVP: secure Electron shell, local folder scan, metadata extraction, SQLite library, playback controls, favorites, recent plays, queue, mood profiles, custom canvas visualizers, theme editor, local/manual lyrics, settings privacy page, electron-builder packaging.

Advanced: synced lyrics editing, saved playlists, mini-player, focus history, ambient profiles per mood, folder watching, theme import/export, waveform preview.

Future: optional sync, ReplayGain/loudness normalization, smart mood tagging, Last.fm-style scrobbling only if opt-in, signed auto-updates.

Avoid first: illegal lyrics scraping, full AI audio transformation, cloud accounts, DRM/streaming integrations, GPL/AGPL code reuse, heavy shader visualizers before the MVP is stable.

## E. UI/UX Direction

GlassWave should feel like a cinematic control room: frosted panels, large album art, a visualizer as the central room object, a dense but elegant sidebar, lyrics as a calm right-side experience, and theme controls as real instrument-panel sliders. Use teal/ice/coral accents on dark aurora backgrounds, not a one-hue purple interface. Motion should be subtle: panel transitions, mood crossfades, hover lift, mini-player resize, lyrics slide/scroll, and reduced-motion support.

## F. Folder Structure

```text
src/
  main/
    main.ts
    services/
      database.ts
      ipcValidation.ts
      libraryScanner.ts
      lyricsParser.ts
  preload/
    index.ts
  shared/
    moods.ts
    types.ts
  renderer/
    App.tsx
    components/
    engine/
    pages/
    store/
    styles/
```

## G. Database Schema

Implemented tables: `songs`, `albums`, `artists`, `playlists`, `playlist_songs`, `recently_played`, `lyrics`, `themes`, `settings`, `mood_profiles`, and `focus_sessions`. The schema lives in `src/main/services/database.ts`.

## H. Secure IPC Contract

Renderer calls only the preload bridge. Main process validates input with zod.

Channels: `library:choose-and-scan-folder`, `library:scan-folder`, `library:list-songs`, `library:get-song`, `library:toggle-favorite`, `library:mark-played`, `media:url-for-song`, `playlists:list`, `playlists:save`, `themes:list`, `themes:save`, `themes:remove`, `lyrics:get`, `lyrics:save`, `lyrics:import-file`, `settings:get`, `settings:update`, `window:set-mini-player`, `window:set-always-on-top`.

## I. Implementation Plan

1. Project setup: package scripts, electron-vite, TypeScript configs.
2. Electron security: context isolation, sandbox, no node integration, preload-only API.
3. React/Tailwind UI: glass design system and shell.
4. App layout: sidebar, home, library, lyrics, moods, theme, focus, settings.
5. Audio playback: HTMLAudioElement plus safe custom protocol URLs.
6. Web Audio API: analyser and EQ filters.
7. Visualizer engine: canvas styles reacting to frequency data.
8. Scanner: user-selected local folder via main process.
9. Metadata: `music-metadata` title, artist, album, duration, cover art.
10. Database: better-sqlite3 local schema.
11. Playlists: DB schema and save/list IPC.
12. Mood system: eight profiles with realistic EQ/filter alternatives.
13. Theme editor: live CSS variables and DB persistence.
14. Lyrics: local/manual `.lrc` parsing and highlighting.
15. Animations: Framer Motion and CSS transitions.
16. Mini-player: resize and always-on-top IPC.
17. Focus mode: timers and break-friendly controls.
18. Ambient mixer: generated low-volume Web Audio noise layers for MVP.
19. Settings/privacy: local-first statement.
20. Packaging: electron-builder DMG and NSIS.

## K. Deployment

Windows: `npm run dist:win` creates an NSIS `.exe` installer in `release/`.
macOS: `npm run dist:mac` creates a `.dmg` in `release/`.

For distribution outside a portfolio demo, add macOS signing/notarization and Windows code signing before public release.

## L. Brutal Technical Review

Easy: UI shell, theme controls, metadata scan for common files, local DB, basic playlists, plain lyrics.

Hard: robust audio graph lifecycle, malformed file metadata, native SQLite packaging, smooth visualizers on low-end machines, signed installers, synchronized lyrics UX polish.

Risky: pretending to transform audio style, scraping lyrics, reusing GPL/AGPL players, shipping unsigned macOS builds, letting renderer access arbitrary filesystem paths.

MVP should stay focused on local library, playback, visualizer identity, moods, lyrics, theme editor, and privacy. Delay auto-update, AI tagging, folder watcher, waveform analysis, cloud sync, and complex DSP.

Portfolio success comes from polish: secure architecture, real local scanning, analyser-driven visualizers, a tasteful theme editor, clean packaging scripts, and honest limitations. The project fails if playback is flaky, the UI feels like a static prototype, metadata scanning blocks the app, or Electron security is treated casually.
