# Archive

This folder documents source and release archival for
[Angry Birds Hand Controller](https://github.com/AyoubMoustahfid/Angry-Birds-Hand-Controller).

GitHub repository archiving is a GitHub setting, not a file operation:

1. Open **Settings > General**.
2. In **Danger Zone**, choose **Archive this repository**.
3. Confirm the repository owner/account prompts.

An archived repository becomes read-only. Do not archive it before final Windows
and macOS release verification.

For an immutable application snapshot, create a GitHub tag or Release instead:

```sh
git tag v2.0.0
git push origin v2.0.0
```

Keep checksums and release notes with archived package copies when storing
binaries outside GitHub. Generated `release/` output should not be committed
unless repository policy requires it.
