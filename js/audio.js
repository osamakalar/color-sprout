/**
 * Color Sprout — Friendly Web Audio chimes + Web Speech voice narrator.
 */
window.COLOR_SPROUT_AUDIO = (function () {
  let audioCtx = null;
  let voiceEnabled = true;
  let sfxEnabled = true;

  function ensureContext() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, startOffset, duration, volume, type) {
    if (!sfxEnabled) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type || 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume || 0.14, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playPop() {
    playTone(460, 0, 0.09, 0.11, 'sine');
    playTone(620, 0.03, 0.08, 0.08, 'triangle');
  }

  function playSuccess() {
    playTone(523.25, 0.0, 0.22, 0.14, 'triangle'); // C5
    playTone(659.25, 0.08, 0.24, 0.14, 'triangle'); // E5
    playTone(783.99, 0.16, 0.28, 0.14, 'triangle'); // G5
    playTone(1046.5, 0.25, 0.42, 0.16, 'sine'); // C6
  }

  function playWrong() {
    playTone(300, 0, 0.16, 0.1, 'sine');
    playTone(245, 0.12, 0.24, 0.1, 'sine');
  }

  function playMixMagic() {
    const notes = [392, 493.88, 587.33, 783.99, 987.77];
    notes.forEach((n, i) => {
      playTone(n, i * 0.06, 0.28, 0.12, 'sine');
    });
  }

  function playDrop() {
    playTone(340, 0, 0.08, 0.1, 'sine');
    playTone(510, 0.05, 0.1, 0.09, 'sine');
  }

  function speak(text) {
    if (!voiceEnabled || !('speechSynthesis' in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.92;
      utterance.pitch = 1.1;

      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => /en[-_]US/i.test(v.lang) && /(samantha|google|aria|zira|natural|karen)/i.test(v.name)) ||
        voices.find((v) => /^en/i.test(v.lang));
      if (preferred) {
        utterance.voice = preferred;
      }
      window.speechSynthesis.speak(utterance);
    } catch (_) {
      // Speech synthesis is optional; fail silently on restricted browsers.
    }
  }

  function setVoiceEnabled(val) {
    voiceEnabled = Boolean(val);
    if (!voiceEnabled && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  function setSfxEnabled(val) {
    sfxEnabled = Boolean(val);
  }

  function isVoiceEnabled() {
    return voiceEnabled;
  }

  function isSfxEnabled() {
    return sfxEnabled;
  }

  return {
    playPop,
    playSuccess,
    playWrong,
    playMixMagic,
    playDrop,
    speak,
    setVoiceEnabled,
    setSfxEnabled,
    isVoiceEnabled,
    isSfxEnabled,
  };
})();
