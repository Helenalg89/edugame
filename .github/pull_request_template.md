## What and why

<!-- What does this PR change, and why? Link the issue: Closes #123 -->

## How it was tested

<!-- Browser, emulator, real phone? Both languages? Both age groups? -->

## Screenshots / video

<!-- Required for any UI change -->

## Checklist

- [ ] PR title follows Conventional Commits (`feat: ...`, `fix: ...`)
- [ ] CI is green
- [ ] Docs updated if behaviour or conventions changed

**Kids UX** ([docs/ux-for-kids.md](../docs/ux-for-kids.md)), if the PR touches the UI or a game:

- [ ] Instructions are spoken and can be replayed; nothing requires reading
- [ ] Touch targets ≥ 2 cm, well spaced; tap alternative for any drag
- [ ] Gentle error feedback with a hint; no timers, lives, streaks or autoplay
- [ ] Both Spanish and English content complete

**Privacy** ([docs/child-privacy.md](../docs/child-privacy.md)), if the PR touches the manifest, dependencies or storage:

- [ ] No new permissions (especially `INTERNET`, `AD_ID`, location, camera, microphone)
- [ ] No new third-party SDK that collects data
- [ ] Saved progress stays compatible (or is migrated)
