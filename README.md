# EduGame: Aprende con Lúa / Learn with Lua

Educational Android game for children aged 3 to 6, with mini-games for maths, language and logic.
The game can be played in **Spanish or English**, and every instruction is read aloud with the
phone's text-to-speech voice, so children who cannot read yet can play on their own.

## Mini-games

| Area | Ages 3-4 | Ages 5-6 |
|------|----------|----------|
| Numbers | Count and tap (1-5), Where are there more? | Count and tap (1-10), Picture sums (up to 10) |
| Letters | Vowels (3 options), First vowel of a word | Vowels (upper and lower case), First letter of a word |
| Logic | Finish the pattern (AB), Pairs (3 pairs) | Finish the pattern (ABC, AAB, ABB), Pairs (6 pairs) |

All artwork is original SVG drawn in code (`assets/js/art.js`); sound effects are synthesized,
so there are no image or audio files to license.

## Project layout

- `app/src/main/assets/` — the game itself (HTML, CSS and plain JavaScript, works offline).
  - `js/i18n.js` — every text shown or spoken, in Spanish and English.
  - `js/games.js` — the mini-games.
  - `js/app.js` — screens, navigation, stars and progress.
- `app/src/main/java/.../MainActivity.java` — full-screen WebView host and text-to-speech bridge.

## Trying it

- **On a computer:** open `app/src/main/assets/index.html` in Chrome. The voice uses the browser's speech engine.
- **On Android:** every push to `main` builds an APK with GitHub Actions and publishes it under
  *Releases*. Download `aprende-con-lua.apk` on the phone and open it (Android asks to allow
  installing apps from this source the first time). Pull requests attach the APK as a workflow artifact.
- **Building locally:** `./gradlew assembleRelease` with the Android SDK installed (or open the project in Android Studio).

If the voice is silent on the phone, check *Settings → System → Languages → Text-to-speech* and
install the Spanish or English voice data.
