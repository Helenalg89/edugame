// Lists every sentence the game says and checks that each one has a voice clip.
//
//   node tools/voice/lines.mjs          writes tools/voice/lines.json
//   node tools/voice/lines.mjs --check  fails if lines.json is out of date or a clip is missing
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const assets = path.join(root, 'app/src/main/assets');
const linesFile = path.join(root, 'tools/voice/lines.json');

const context = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(assets, 'js/i18n.js'), 'utf8'), context, { filename: 'i18n.js' });

const lines = [];
for (const lang of ['es', 'en']) {
  for (const text of vm.runInContext(`voiceLines(${JSON.stringify(lang)})`, context)) {
    lines.push({ lang, key: vm.runInContext(`voiceKey(${JSON.stringify(text)})`, context), text });
  }
}
const json = JSON.stringify(lines, null, 2) + '\n';

if (!process.argv.includes('--check')) {
  fs.writeFileSync(linesFile, json);
  console.log(`Wrote ${lines.length} lines to ${path.relative(root, linesFile)}`);
  process.exit(0);
}

let ok = true;
if (!fs.existsSync(linesFile) || fs.readFileSync(linesFile, 'utf8') !== json) {
  console.error('tools/voice/lines.json is out of date: run `node tools/voice/lines.mjs`.');
  ok = false;
}
const missing = lines.filter((l) => !fs.existsSync(path.join(assets, 'audio', l.lang, `${l.key}.ogg`)));
for (const l of missing) console.error(`Missing clip: audio/${l.lang}/${l.key}.ogg  "${l.text}"`);
if (missing.length) {
  console.error(`${missing.length} clips missing: run the "Generate voice clips" workflow or record them.`);
  ok = false;
}
if (ok) console.log(`All ${lines.length} voice clips present.`);
process.exit(ok ? 0 : 1);
