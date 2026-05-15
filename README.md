# GlassWave

GlassWave is a local-first Electron desktop music player for macOS and Windows. It scans folders you choose, extracts audio metadata locally, stores library state in SQLite, plays files through a secure Electron media protocol, and renders React visual mood rooms from real playback state.

## Local Development

```bash
npm install
npm run dev
```

The app stores its SQLite database under Electron's per-user application data directory. It does not require a hosted backend or user account.

## Environment Variables

No environment variables are required. `.env.example` is intentionally empty.

## GitHub Workflow

Use feature branches for release work:

```bash
git switch -c production-ready-desktop-release
npm run typecheck
npm run build
git push -u origin production-ready-desktop-release
```

The included GitHub Actions workflow installs dependencies, typechecks, and builds the Electron/Vite app.

## Production Build

```bash
npm run build
```

This writes the Electron main, preload, and renderer bundles to `out/`.

## Desktop Packaging

macOS:

```bash
npm run desktop:build:mac
```

Expected outputs are a `.dmg` and `.zip` in `release/`.

Windows:

```bash
npm run desktop:build:win
```

Expected outputs are an NSIS installer `.exe` and a portable `.exe` in `release/`. Build Windows artifacts on Windows CI or a host with the required signing/toolchain support if cross-building is unavailable.

## Backend Deployment

There is no backend to deploy. Production desktop builds use the local Electron main process, the local filesystem selected by the user, and a local SQLite database.

## Troubleshooting

- If native dependency installation fails, run `npm install` again so `electron-builder install-app-deps` can rebuild `better-sqlite3`.
- If no music appears, use Library -> Scan folder and choose a folder containing supported audio files.
- If packaging fails on unsigned builds, verify the generated `release/` output and add code signing/notarization before public distribution.
- If Windows packaging fails from macOS, run `npm run desktop:build:win` on a Windows runner.
