# Wing Hand Slingshot

Repository: https://github.com/AyoubMoustahfid/Angry-Birds-Hand-Controller

Angry Birds is a browser game with one level and five birds. Enable the camera, pinch your thumb and index finger, pull back and release. Pinch again during flight to activate the bird’s ability. Mouse and touch controls work without camera access.

A desktop slingshot game built with vanilla JavaScript, Matter.js, MediaPipe Hands, and Electron.

The desktop build includes one level, **High Rise**.

## Run the desktop game

Requirements: Node.js 24 and npm.

```sh
npm ci
npm run desktop
```

`npm run desktop` builds the web assets and starts the Electron desktop window.

To create a portable Windows build:

```sh
npm run desktop:dist
```

Packaged output is written to `release/`.

## Download and open — no VS Code or commands

Open the repository’s **[GitHub Releases](https://github.com/AyoubMoustahfid/Angry-Birds-Hand-Controller/releases)** page and choose the newest release.

### Windows

1. Download `Wing Hand Slingshot-*-Windows-x64-Setup.exe` and run it, or download
   `Wing Hand Slingshot-*-Windows-x64-Portable.exe`.
2. Open the installed app from the Start menu, or double-click the portable `.exe`.
   No Node.js, VS Code, or terminal commands are required.

### macOS

1. Download `Wing Hand Slingshot-*-MacOS-universal.dmg`.
2. Open the `.dmg`, then drag **Wing Hand Slingshot** into Applications.
3. Open it from Applications. The universal package supports both Intel and Apple
   Silicon Macs.

The `.zip` release is an alternative: unzip it and move **Wing Hand Slingshot.app**
to Applications.

The automated macOS packages are unsigned and not notarized. macOS Gatekeeper
may report that the app is from an unidentified developer or block it. After
reviewing the downloaded software, an allowed workaround is to right-click the
app and choose **Open**, then confirm **Open**; alternatively, use **System
Settings > Privacy & Security** and choose **Open Anyway** for the blocked app.
The exact wording depends on macOS version. This bypass does not make an
unsigned or unnotarized build trusted; prefer a signed/notarized build for
managed or public distribution.

## Releases and repository paths

The `.github/workflows/release.yml` workflow builds Windows on `windows-latest`
and macOS on `macos-latest`. Pushing a `v*` tag runs both builds and publishes
their artifacts to GitHub Releases. The workflow can also be started manually
from **Actions > Build and release desktop packages** with an existing tag;
checkout and release publication use that tag. Local packaged/deployment
artifacts are written to `release/`. Source is organized under `src/`, Electron
entry code under `electron/`, and level/game assets under `public/` and `src/`
(including its level data). Build configuration is in `package.json`, and CI
configuration is in `.github/workflows/release.yml`. Keep `release/` as
generated output rather than committing packaged binaries unless a repository
policy requires it.

For a tag release, create/push the tag from a clean commit, for example:

```sh
git tag v2.0.0
git push origin v2.0.0
```

The Windows and macOS runners are required for native packaging; building only
on another platform may not produce equivalent packages. macOS packages are
currently unsigned/unnotarized and Windows packages are unsigned unless
code-signing credentials are configured outside this repository.

### GitHub archive and deployments

- **Archived copies:** source snapshots and release archive policy belong in
  [`archive/`](archive/). Archiving a GitHub repository itself is a repository
  owner setting under **Settings > General > Danger Zone > Archive this
  repository**. This workflow and README do not archive the repository
  automatically.
- **Deployments:** the release job uses the GitHub `production` environment.
  Create/configure that environment under **Settings > Environments** and add
  required reviewers or protection rules if needed. Published desktop packages
  appear on **GitHub Releases**; GitHub Actions environment/production records
  appear in the repository **Deployments** area. Desktop binaries are not
  deployed to GitHub Pages.
- [`deployments/`](deployments/) documents where to find and verify GitHub
  Releases and environment deployments.

## Controls

- Mouse/touch: pull the bird left and slightly down, then release.
- Camera: pinch your thumb and index finger, pull back, then open your fingers to launch.
- During flight, press Space or pinch/click again to activate the bird ability.
- `R` restarts the level.
- `P` pauses.
- `C` toggles the camera.
- `F` toggles fullscreen.
- `M` toggles sound.
- `Esc` cancels aiming or opens the level menu.

## Development

```sh
npm run dev
npm test
npm run build
```

The project source is in `src/`, Electron desktop code is in `electron/`, and tests cover input, physics, filtering, tracking, and level data.
