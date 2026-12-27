# Deployments

Desktop releases for
[Angry Birds Hand Controller](https://github.com/AyoubMoustahfid/Angry-Birds-Hand-Controller)
are published through GitHub Releases.

## GitHub Releases

The `.github/workflows/release.yml` workflow:

- runs on `v*` tags or manual dispatch;
- builds Windows packages on `windows-latest`;
- builds macOS packages on `macos-latest`;
- uploads both sets to GitHub Releases.

On GitHub, open **Actions**, run or inspect **Build and release desktop
packages**, then open **Releases** to download the published artifacts.

## GitHub Deployments

The release job targets the `production` GitHub environment. Configure
**Settings > Environments > production** as needed. Environment protection
rules, required reviewers, and deployment history are managed in GitHub, not in
this repository. The repository **Deployments** view will show environment
deployment records produced by the workflow.

## Verification

Before a release is considered deployed:

- verify the Windows `.exe` installer/portable artifacts;
- verify macOS `.dmg` and `.zip` artifacts for the intended architectures;
- download artifacts from GitHub rather than using local runner copies;
- test launch and core gameplay on each target OS;
- record known unsigned/unnotarized warnings for macOS and unsigned Windows
  builds;
- attach checksums or release notes if required by repository policy.
