# Tech stack and engineering practices

**Current architecture (PR 1 prototype):** a thin native Android app that shows a full-screen `WebView`. All games are HTML5 + JavaScript + SVG bundled in `app/src/main/assets/`. The native layer adds text-to-speech (TTS) and back-button handling through a JavaScript bridge. The APK is built by GitHub Actions.

## 1. Is this the right stack? (recommendation for Helena)

Short answer: **keep the hybrid approach (native shell + HTML5 games), with four changes.** Flutter or a full Kotlin/Jetpack Compose rewrite would not give enough benefit to justify starting over.

| Option | Pros | Cons for this project |
|--------|------|-----------------------|
| **Native shell + HTML5 games (current)** | Games run and can be tested in any desktop browser; very fast iteration; huge ecosystem for 2D/SVG/animation; easy to port to iOS or web later; tiny native layer | WebView quirks; JS has no type checking unless we add it; needs care with security settings |
| Kotlin + Jetpack Compose | Best Android integration and performance; one language; strong tooling | Every game redone natively; slower to iterate visually; Android-only |
| Flutter | One codebase for Android + iOS; good 2D performance; Flame game engine | New language (Dart); bigger APK; rewrite of everything done so far |
| Game engine (Godot, Unity) | Strong for physics/animation-heavy games | Overkill for tap-and-choose activities; heavier builds; Unity licensing |

Our activities are tap-to-choose, drag-to-match and simple animations. These are exactly what HTML/SVG/CSS do well, and the browser lets us test every game with Playwright in CI without an emulator.

**Recommended changes:**

1. **Convert the shell from Java to Kotlin.** The prototype's `MainActivity` is Java, but the project's stated language is Kotlin. It's ~100 lines; converting now is cheap and lets us use AndroidX `webkit` helpers idiomatically.
2. **Serve assets through `WebViewAssetLoader` instead of `file://`.** Android's security guidance says `file://` access is risky; the loader serves bundled assets from `https://appassets.androidplatform.net/` and lets us set `allowFileAccess = false` ([Android: unsafe file inclusion](https://developer.android.com/privacy-and-security/risks/webview-unsafe-file-inclusion)).
3. **Plan to move from device TTS to recorded audio for core instructions.** Device TTS quality and language availability varies a lot between phones, and some devices have no offline Spanish voice. For 3-to-6-year-olds, audio *is* the interface (see [ux-for-kids.md](ux-for-kids.md)), so recorded (or pre-generated) audio clips in both languages are more reliable. Keep TTS as a fallback for dynamic text.
4. **Raise `targetSdk` to 36.** From 31 August 2026, Google Play requires new apps and updates to target Android 16 (API 36) ([target API requirements](https://developer.android.com/google/play/requirements/target-sdk)). The prototype targets 35.

If later the games need heavy animation, physics or 3D, revisit this decision (Godot exports HTML5 and Android, so it could be added per game).

## 2. Project layout (target)

```
app/
  src/main/
    java/ or kotlin/com/edugame/app/   # Native shell: MainActivity, bridge, audio
    assets/
      index.html
      css/
      js/
        core/        # app shell, router, storage, audio, i18n
        games/       # one file (or folder) per game
      audio/es/ audio/en/   # recorded instructions
      img/
  src/test/          # JVM unit tests (Kotlin)
  src/androidTest/   # instrumented tests (WebView bridge)
web-tests/           # Playwright + unit tests for the JS games
docs/
```

## 3. Kotlin / Android practices

- Follow the official [Kotlin coding conventions](https://kotlinlang.org/docs/coding-conventions.html) and enforce them with **ktlint** (and optionally **detekt**).
- Use **Gradle version catalogs** (`gradle/libs.versions.toml`) for dependency versions.
- Keep the native layer thin: lifecycle, WebView setup, JS bridge, audio, storage. Game logic lives in JS.
- Use `androidx.activity.ComponentActivity`, `OnBackPressedDispatcher` (instead of the deprecated `onBackPressed`) and `WindowInsetsControllerCompat` for immersive mode (instead of deprecated `systemUiVisibility` flags).
- Enable R8 (`isMinifyEnabled = true`, `isShrinkResources = true`) for release builds, with a keep rule for the `@JavascriptInterface` class.
- Set `android:allowBackup` deliberately: progress lives on the device, so backing it up is fine, but document it in the privacy policy.

## 4. WebView practices

From Android's WebView security guidance ([unsafe file inclusion](https://developer.android.com/privacy-and-security/risks/webview-unsafe-file-inclusion), [native bridges](https://developer.android.com/privacy-and-security/risks/insecure-webview-native-bridges), [OWASP MASTG](https://mas.owasp.org/MASTG/knowledge/android/MASVS-PLATFORM/MASTG-KNOW-0018/)):

- Load **only bundled content**. No remote URLs. Block navigation away from our origin in `shouldOverrideUrlLoading`.
- `allowFileAccess = false`, `allowContentAccess = false`, keep `allowFileAccessFromFileURLs` and `allowUniversalAccessFromFileURLs` false.
- Keep the **JS bridge minimal**: only methods we need (`speak`, `playAudio`, `vibrate`...), validate every argument, never expose file or network access through it.
- No `INTERNET` permission at all (the prototype already has none). This guarantees the app works offline and cannot leak data.
- Add a Content Security Policy in `index.html` (`default-src 'self'`), no inline scripts.
- Enable WebView debugging (`WebView.setWebContentsDebuggingEnabled(true)`) **only in debug builds**, then inspect with `chrome://inspect`.

## 5. HTML5 / JavaScript practices

- **No build step for now.** Plain ES modules (`<script type="module">`) work in Android System WebView. Add a bundler (Vite) only if we need it.
- Add **type checking without a build**: `// @ts-check` plus JSDoc types, checked by `tsc --noEmit` in CI. Migrating to TypeScript later is then easy.
- **ESLint + Prettier** for consistent code.
- **One module per game**, all implementing the same small interface (for example `{ id, area, ages, rounds, start(ctx), round(ctx) }`) so the shell treats games uniformly.
- **Separate content from code.** Words, numbers, levels and translations in data files (JSON/JS objects), not in game logic. This makes the bilingual content easy to review and extend.
- **Pointer Events** (`pointerdown`/`pointerup`) for touch and mouse; no hover-only interactions.
- **Performance:** animate only `transform` and `opacity`; use SVG or compressed WebP/PNG at the right size; preload the audio for the current game; target 60 fps on a low-end phone.
- **Storage:** `localStorage` is fine for stars and settings. Wrap it in one `storage.js` module with a schema version, so we can migrate without wiping a child's progress.

## 6. Offline-first

- Every asset ships inside the APK. No CDN fonts, no remote images, no analytics.
- Check APK size: recorded audio grows fast. Use mono Opus/OGG or AAC at 32 to 64 kbps for voice.
- The app must be fully usable in airplane mode. Add this to the manual test checklist.

## 7. Accessibility

Children aged 3 to 6 can't read yet, and some have motor, visual or hearing differences. See [ux-for-kids.md](ux-for-kids.md) for the design rules; technically:

- Large touch targets (at least 2 cm, about 76 to 80 dp, for this age group; never below Android's 48 dp minimum, see the [Android touch target guidance](https://support.google.com/accessibility/android/answer/7101858)).
- Every instruction available as audio, with a replay button. Never rely on colour alone (pair colour with shape or icon).
- Respect `prefers-reduced-motion` and offer a "calm mode" toggle in the parents' area.
- Use semantic HTML (`<button>`, `aria-label`) so TalkBack can read the parent area.
- Contrast at least WCAG AA (4.5:1 for text).

## 8. Testing strategy

| Layer | Tool | What it checks | When |
|-------|------|----------------|------|
| JS game logic | Vitest (or Node's built-in test runner) | Answer generation, difficulty levels, scoring, i18n completeness (every key has `es` and `en`) | Every PR |
| Web UI smoke | Playwright (Chromium, phone viewport) | Every game loads and can be completed in both languages and age groups, no console errors | Every PR |
| Kotlin unit | JUnit | Bridge argument validation, storage migration | Every PR |
| Android lint | `./gradlew lint` | Manifest, accessibility, API usage | Every PR |
| Instrumented | Espresso + `espresso-web` | WebView loads, JS bridge speaks, back button works | `main` / nightly |
| Manual | Real low-end phone + a real child | Fun, clarity, frustration points | Before each release |

The single most valuable test is **watching a 3-to-6-year-old play** without help. Write down where they hesitate.

## Sources

- Android Developers, [WebView: unsafe file inclusion](https://developer.android.com/privacy-and-security/risks/webview-unsafe-file-inclusion)
- Android Developers, [WebView: native bridges](https://developer.android.com/privacy-and-security/risks/insecure-webview-native-bridges)
- OWASP, [MASTG-KNOW-0018: WebViews](https://mas.owasp.org/MASTG/knowledge/android/MASVS-PLATFORM/MASTG-KNOW-0018/)
- Android Developers, [Meet Google Play's target API level requirement](https://developer.android.com/google/play/requirements/target-sdk)
- Kotlin, [Coding conventions](https://kotlinlang.org/docs/coding-conventions.html)
- Google, [Touch target size (Android accessibility)](https://support.google.com/accessibility/android/answer/7101858)
- Android Developers, [Make apps more accessible](https://developer.android.com/guide/topics/ui/accessibility/apps)
- Nielsen Norman Group, [Physical development and children's UX](https://www.nngroup.com/articles/children-ux-physical-development/)
