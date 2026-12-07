// Voice and small synthesized sound effects.
// Instructions play from recorded clips (assets/audio/<lang>/<key>.ogg). If a clip is
// missing or cannot be decoded, the device's text-to-speech says the sentence instead.
'use strict';

const Sound = (() => {
  let ctx = null;
  let current = null;      // the voice clip playing now
  let requestId = 0;       // ignores clips that finish loading after a newer request
  const buffers = new Map();

  function audioContext() {
    if (!ctx) {
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function stopVoice() {
    requestId += 1;
    if (current) { try { current.stop(); } catch (e) { /* already stopped */ } current = null; }
    if (window.AndroidBridge && window.AndroidBridge.stop) window.AndroidBridge.stop();
    else if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }

  async function loadClip(lang, key) {
    const url = `audio/${lang}/${key}.ogg`;
    if (!buffers.has(url)) {
      buffers.set(url, fetch(url)
        .then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
        .then((data) => audioContext().decodeAudioData(data))
        .catch(() => null));
    }
    return buffers.get(url);
  }

  function speakWithTts(text, langTag) {
    if (window.AndroidBridge && window.AndroidBridge.speak) {
      window.AndroidBridge.speak(text, langTag);
      return;
    }
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = langTag;
    u.rate = 0.9;
    u.pitch = 1.15;
    const voice = window.speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-').startsWith(langTag.slice(0, 2)));
    if (voice) u.voice = voice;
    window.speechSynthesis.speak(u);
  }

  // langTag is 'es-ES' or 'en-US'.
  async function speak(text, langTag) {
    stopVoice();
    const id = requestId;
    const ac = audioContext();
    const buffer = ac ? await loadClip(langTag.slice(0, 2), voiceKey(text)) : null;
    if (id !== requestId) return; // something newer was said meanwhile
    if (!buffer) { speakWithTts(text, langTag); return; }
    const src = ac.createBufferSource();
    src.buffer = buffer;
    src.connect(ac.destination);
    src.start();
    current = src;
  }

  function tone(freq, start, dur, type = 'sine', vol = 0.18) {
    const ac = audioContext();
    if (!ac) return;
    const t = ac.currentTime + start;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(ac.destination);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }

  return {
    speak,
    stop: stopVoice,
    tap() { tone(660, 0, 0.08, 'triangle', 0.12); },
    good() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.25, 'triangle')); },
    bad() { tone(220, 0, 0.18, 'sine', 0.15); tone(180, 0.15, 0.25, 'sine', 0.15); },
    win() { [523, 587, 659, 784, 880, 1047, 1319].forEach((f, i) => tone(f, i * 0.1, 0.3, 'triangle')); },
  };
})();

// Called by the Android app when it goes to the background.
window.onAndroidPause = () => Sound.stop();
