# Voice clips

One Opus file per sentence the game says: `<lang>/<key>.ogg`, where `<key>` is the
sentence in lowercase without accents or punctuation (see `voiceKey()` in `js/i18n.js`).
The full list, with the exact text of each clip, is in `tools/voice/lines.json`.

The current clips are generated with the [Kokoro](https://github.com/hexgrad/kokoro)
text-to-speech model (Apache-2.0), voices `ef_dora` (Spanish) and `af_heart` (English).

## Replacing them with real recordings

1. Record the sentence (a phone voice recorder is fine), in a quiet room, close to the mic.
2. Convert it to mono Opus, for example: `ffmpeg -i recording.m4a -ac 1 -c:a libopus -b:a 40k cuantas-manzanas-hay.ogg`
3. Save it with the same name, replacing the generated file, and open a pull request.

The generator never overwrites an existing file, so recordings are kept.

## Adding new sentences

1. Add the text to `js/i18n.js` and to `voiceLines()` in the same file.
2. Run `node tools/voice/lines.mjs` to update `tools/voice/lines.json`, and push.
3. The "Generate voice clips" workflow creates the missing clips (run it from the Actions tab to commit them).
   CI fails until every sentence has a clip.
