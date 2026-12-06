// Voice (text-to-speech) and small synthesized sound effects. No audio files needed.
'use strict';

const Sound = (() => {
  let ctx = null;

  function speak(text, lang) {
    // Inside the Android app, use the native TextToSpeech engine through the JS bridge.
    if (window.AndroidBridge && window.AndroidBridge.speak) {
      window.AndroidBridge.speak(text, lang);
      return;
    }
    // In a browser, fall back to the Web Speech API.
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = 0.9;
    u.pitch = 1.15;
    const voice = window.speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-').startsWith(lang.slice(0, 2)));
    if (voice) u.voice = voice;
    window.speechSynthesis.speak(u);
  }

  function tone(freq, start, dur, type = 'sine', vol = 0.18) {
    if (!ctx) {
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    }
    const t = ctx.currentTime + start;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }

  return {
    speak,
    tap() { tone(660, 0, 0.08, 'triangle', 0.12); },
    good() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.25, 'triangle')); },
    bad() { tone(220, 0, 0.18, 'sine', 0.15); tone(180, 0.15, 0.25, 'sine', 0.15); },
    win() { [523, 587, 659, 784, 880, 1047, 1319].forEach((f, i) => tone(f, i * 0.1, 0.3, 'triangle')); },
  };
})();
