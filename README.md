# EduGame: Aprende con Lúa / Learn with Lua

Educational Android game for children aged 3 to 6, with mini-games for maths, language and logic.
The game can be played in **Spanish or English**, and every instruction is read aloud from
recorded voice clips bundled in the app, so children who cannot read yet can play on their own, offline.

## Mini-games

| Area | Ages 3-4 | Ages 5-6 |
|------|----------|----------|
| Numbers | Count and tap (1-5), Where are there more? | Count and tap (1-10), Picture sums (up to 10) |
| Letters | Vowels (3 options), First vowel of a word | Vowels (upper and lower case), First letter of a word |
| Logic | Finish the pattern (AB), Pairs (3 pairs) | Finish the pattern (ABC, AAB, ABB), Pairs (6 pairs) |

All artwork is original SVG drawn in code (`assets/js/art.js`) and sound effects are synthesized.
Voice clips are generated with the Kokoro text-to-speech model (Apache-2.0) and can be replaced by
real recordings: see [`app/src/main/assets/audio/README.md`](app/src/main/assets/audio/README.md).

## Project layout

- `app/src/main/assets/` — the game itself (HTML, CSS and plain JavaScript, works offline).
  - `js/i18n.js` — every text shown or spoken, in Spanish and English.
  - `js/games.js` — the mini-games.
  - `js/app.js` — screens, navigation, stars and progress.
  - `audio/es/`, `audio/en/` — one voice clip per sentence.
- `app/src/main/kotlin/.../MainActivity.kt` — full-screen WebView host; assets are served with `WebViewAssetLoader`.
- `app/src/main/kotlin/.../SpeechBridge.kt` — device text-to-speech, used only if a voice clip is missing.
- `tools/voice/` — lists every spoken sentence and generates the missing clips.

## Trying it

- **On a computer:** serve the assets folder (`python3 -m http.server -d app/src/main/assets`) and open
  http://localhost:8000 in Chrome. Opened as a plain file, the recorded clips can't load and the browser's speech engine is used instead.
- **On Android:** every push to `main` builds an APK with GitHub Actions and publishes it under
  *Releases*. Download `aprende-con-lua.apk` on the phone and open it (Android asks to allow
  installing apps from this source the first time). Pull requests attach the APK as a workflow artifact.
- **Building locally:** `./gradlew assembleRelease` with the Android SDK installed (or open the project in Android Studio).

