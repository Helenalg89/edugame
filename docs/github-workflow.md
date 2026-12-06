# GitHub workflow

How we branch, commit, review, build and release **Aprende con Lúa**. The goal is a `main` branch that always builds and always produces an installable APK.

## 1. Branching: GitHub flow

We use [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow): one long-lived branch (`main`) plus short-lived feature branches. It suits a small team shipping continuously better than Git Flow (no `develop` or `release/*` branches to keep in sync).

- `main` is always releasable. Nobody pushes to it directly.
- Create one branch per change, from an up-to-date `main`.
- Name branches `<type>/<short-description>`, using the same types as commits: `feat/counting-game`, `fix/tts-spanish-voice`, `docs/teaching-guide`, `chore/update-gradle`.
- Keep branches short-lived (hours to a few days). If a feature is big, split it into several PRs that each leave `main` working.
- Delete the branch after it merges (enable "Automatically delete head branches" in the repo settings).

## 2. Commits: Conventional Commits

Commit messages follow [Conventional Commits 1.0](https://www.conventionalcommits.org/en/v1.0.0/), in English:

```
<type>(<optional scope>): <imperative summary, max ~72 chars>

<optional body: what and why, not how>
```

| Type | Use for |
|------|---------|
| `feat` | New game, activity, screen or user-visible behaviour |
| `fix` | Bug fix |
| `content` | New or changed learning content (words, levels, audio) |
| `a11y` | Accessibility improvements |
| `docs` | Documentation only |
| `test` | Adding or fixing tests |
| `refactor` | Code change with no behaviour change |
| `chore` / `ci` / `build` | Tooling, workflows, Gradle, dependencies |

Examples: `feat(math): add "more or fewer" comparison game`, `fix(audio): stop speech when the app is paused`.

Rules of thumb:

- One logical change per commit. Commits should build.
- Mark breaking changes with `!` (`feat!: ...`) or a `BREAKING CHANGE:` footer. For us this mostly means anything that would wipe a child's saved progress.
- Never commit secrets (keystores, passwords, API keys). See section 6.

## 3. Pull requests

Every change reaches `main` through a pull request ([GitHub docs](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests)).

- **Small PRs.** Aim for something reviewable in 15 minutes. Large PRs get worse reviews.
- **Title** uses the Conventional Commit format, because we **squash-merge** and the PR title becomes the commit on `main`.
- **Description** says what changed, why, how it was tested, and includes a screenshot or short video for any UI change. The checklist in `.github/pull_request_template.md` covers the child-safety checks from [ux-for-kids.md](ux-for-kids.md) and [child-privacy.md](child-privacy.md).
- **Draft PRs** are fine for early feedback.
- **CI must be green** before merging.
- Prefer **squash merge** so `main` has one clean commit per PR. Disable merge commits and rebase merges in repo settings to keep this consistent.

## 4. Protecting `main`

Set up a [repository ruleset](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets) (Settings → Rules → Rulesets) targeting the default branch:

- Require a pull request before merging.
- Require status checks to pass (the `build` job, and later the test jobs).
- Block force pushes and deletions.
- Require linear history (works with squash merges).

As a solo developer you can leave "required approvals" at 0 so you can merge your own PRs; the PR and CI still act as the safety net.

## 5. Continuous integration (GitHub Actions)

The workflow in `.github/workflows/` runs on every pull request and every push to `main`. Recommended jobs, in order of priority:

1. **Build**: `./gradlew assembleDebug` (and `assembleRelease` on `main`).
2. **Lint**: Android Lint (`./gradlew lint`), ktlint for Kotlin, ESLint for the JavaScript games.
3. **Unit tests**: `./gradlew testDebugUnitTest` for Kotlin; a JS test runner (for example Vitest) for game logic.
4. **Web smoke tests**: Playwright opens `index.html` in headless Chromium, plays through each game screen in both languages and fails on any console error. This catches most game bugs without an emulator.
5. *(Later)* **Instrumented tests** on an emulator for the WebView bridge, run on `main` only because they are slow.

Good practice for workflows ([GitHub security hardening guide](https://docs.github.com/en/actions/security-guides/security-hardening-for-github-actions)):

- Give `GITHUB_TOKEN` the least permissions needed. Set `permissions: contents: read` at the top and grant `contents: write` only to the release job.
- Pin third-party actions to a full commit SHA (or at least a major version from a trusted publisher) and let Dependabot update them.
- Cache Gradle with `gradle/actions/setup-gradle`.
- Use `concurrency` to cancel outdated runs of the same PR.
- Never print secrets; never run release jobs on `pull_request` from forks.

Enable **Dependabot** (`.github/dependabot.yml`) for `gradle` and `github-actions` ecosystems, weekly.

## 6. Versioning and releases

- Follow [Semantic Versioning](https://semver.org/): `MAJOR.MINOR.PATCH` in `versionName`. While we are pre-1.0, MINOR bumps can contain breaking changes.
- `versionCode` must increase on every build uploaded to Google Play. Derive it from the CI run number or from the version (`major*10000 + minor*100 + patch`).
- Tag releases `vX.Y.Z` on `main`. The release workflow builds, signs and attaches the APK/AAB to a [GitHub Release](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases).
- Keep a human-readable `CHANGELOG.md` ([Keep a Changelog](https://keepachangelog.com/en/1.1.0/)). Conventional Commits make it easy to generate with a tool like [release-please](https://github.com/googleapis/release-please), which opens a "release PR" that bumps the version and changelog; merging it creates the tag and release.
- Two release channels:
  - **Preview builds**: every push to `main` publishes a pre-release (what PR 1 does today). Good for testing on a real phone.
  - **Versioned releases**: created from tags, used for Google Play.

### Signing

Today the prototype signs release builds with the debug key so the APK can be installed directly. Before anything goes to Google Play:

- Create a real **upload key** and enroll in [Play App Signing](https://developer.android.com/studio/publish/app-signing) (Google holds the app signing key; you keep the upload key, which can be reset if lost).
- Store the keystore as a base64 GitHub Actions **secret**, plus its passwords as separate secrets. Decode it into a temp file only in the release job.
- Never commit `*.jks`, `*.keystore` or `keystore.properties` (add them to `.gitignore`).
- Google Play requires an **Android App Bundle** (`./gradlew bundleRelease`, `.aab`) for new apps; keep the APK for direct installs.

## 7. Issues and planning

- One GitHub Issue per idea, bug or game. Use labels: `game:math`, `game:language`, `game:logic`, `bug`, `a11y`, `content`, `good-first-issue`.
- Link PRs to issues with `Closes #12` in the PR description.
- A simple GitHub Project board (Backlog → Ready → In progress → Done) is enough for planning.

## 8. Working with Claude on this repo

- Claude works on its own branch and opens a PR; Helena reviews and merges.
- Read [CLAUDE.md](../CLAUDE.md) and the relevant doc in `docs/` before starting a task.
- Keep code, comments, commits and PRs in English. Game content is bilingual (Spanish and English).

## Sources

- GitHub Docs, [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow)
- GitHub Docs, [Available rules for rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets) and [About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- GitHub Docs, [Security hardening for GitHub Actions](https://docs.github.com/en/actions/security-guides/security-hardening-for-github-actions)
- [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/)
- [Semantic Versioning 2.0.0](https://semver.org/)
- [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
- [release-please](https://github.com/googleapis/release-please)
- Android Developers, [Sign your app](https://developer.android.com/studio/publish/app-signing)
