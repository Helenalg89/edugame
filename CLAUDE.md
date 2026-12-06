# CLAUDE.md

Guidance for Claude (and any contributor) working on this repository.

## Project

**Aprende con Lúa / Learn with Lúa** is a free, offline, bilingual (Spanish/English) educational Android game for children aged **3 to 6**, covering **math, language and logic**, guided by Lúa the owl.

**Architecture:** a thin native Android shell (a full-screen WebView, plus a JavaScript bridge to Android text-to-speech) wrapping HTML5/JavaScript/SVG mini-games bundled in `app/src/main/assets/`. GitHub Actions builds the APK and publishes it to GitHub Releases.

## Ground rules

- **Language:** code, comments, commits, PRs and docs in **English**. Game content (text and audio) in **Spanish and English**, always both.
- **Child safety first:** no network access, no ads, no analytics, no third-party data SDKs, no identifiers, no purchases or external links outside a parental gate. See [docs/child-privacy.md](docs/child-privacy.md).
- **No dark patterns:** no timers, lives, streaks, guilt-tripping characters, lures or autoplay. See [docs/ux-for-kids.md](docs/ux-for-kids.md#7-avoiding-dark-patterns-non-negotiable).
- **Audio-first, no reading required**, large touch targets (≥ 2 cm), gentle error feedback.
- **Original content only.** Other apps (for example Ciberemat) may inspire activity *types*; never copy their text, images, audio or levels.
- **Every change goes through a pull request** with green CI. Conventional Commit titles, squash merge.

## Documentation

| Doc | What it covers | Read it when |
|-----|----------------|--------------|
| [docs/github-workflow.md](docs/github-workflow.md) | GitHub flow branching, Conventional Commits, PR rules, protecting `main`, CI jobs, versioning, signing and releases | Starting any change; touching workflows or releases |
| [docs/tech-stack.md](docs/tech-stack.md) | Why the native shell + HTML5 stack, recommended changes (Kotlin shell, `WebViewAssetLoader`, recorded audio, `targetSdk` 36), Kotlin/WebView/JS practices, offline, accessibility, testing strategy | Writing or reviewing code |
| [docs/ux-for-kids.md](docs/ux-for-kids.md) | Designing for ages 3-6: abilities, touch targets, audio-first instructions, feedback, colour and type, navigation, parental gate, dark patterns to avoid, bilingual design, per-screen checklist | Designing or changing any screen or game |
| [docs/child-privacy.md](docs/child-privacy.md) | Google Play Families policy, COPPA (2025 amendments), GDPR/Spain, UK Children's Code, and the "collect nothing" rules for this codebase | Changing the manifest, dependencies, storage, or preparing a Play release |
| [docs/teaching-techniques.md](docs/teaching-techniques.md) | Evidence-based teaching: four pillars, learning trajectories, adaptive difficulty, scaffolding, feedback, spacing; progressions for math, Spanish/English literacy and logic; checklist for a new game | Designing a new game or level |

## Working conventions

- Branch from `main` as `<type>/<short-description>` (`feat/`, `fix/`, `content/`, `docs/`, `chore/`...).
- Each game declares its learning goal in a header comment and follows a developmental progression.
- Keep content (words, numbers, translations) in data files, separate from game logic. Every i18n key needs `es` and `en`.
- Test games in a desktop browser first (open `app/src/main/assets/index.html`), then on a real low-end phone.
- Before opening a PR, run the checklist in `.github/pull_request_template.md`.

## Commands

Build the APK locally (JDK 17 and the Android SDK required):

```bash
./gradlew assembleDebug        # debug APK in app/build/outputs/apk/debug/
./gradlew assembleRelease      # release APK
./gradlew lint                 # Android lint
```

Lint and test commands for the JavaScript games will be added here when the test tooling lands (see [docs/tech-stack.md](docs/tech-stack.md#8-testing-strategy)).
