// Soft sounds for right and wrong answers. Off until the learner switches them on; the choice is kept on this device.
// The tones are made in the browser (no sound files, nothing to download).
(function () {
  'use strict';
  var ctx = null;

  function on() { try { return localStorage.getItem('ef_sound') === '1'; } catch (e) { return false; } }

  /** Browsers only start sound after a tap or key press, so this is called from one (and again on every tap while sound is on). */
  function unlock() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = ctx || new AC();
      if (ctx.state === 'suspended') ctx.resume();
      return true;
    } catch (e) { return false; }
  }

  function set(v) {
    try { localStorage.setItem('ef_sound', v ? '1' : '0'); } catch (e) {}
    if (v) unlock();
  }

  // [pitch in Hz, start in s, length in s]
  var SOUNDS = {
    right: [[659.25, 0, 0.14], [880, 0.1, 0.26]],                                 // two rising notes
    wrong: [[349.23, 0, 0.2], [277.18, 0.13, 0.3]],                               // a soft fall, never harsh
    almost: [[440, 0, 0.22]],                                                      // one neutral note
    pop: [[660, 0, 0.05], [1320, 0.025, 0.06]],   // a bubble: a wrong answer moves to the end of the row (teacher, 16 December)
    fixed: [[587.33, 0, 0.12], [880, 0.09, 0.12], [1174.66, 0.18, 0.14], [1760, 0.3, 0.4]],   // a bright rising chime: an old mistake is fixed
    tricky: [[392, 0, 0.16], [466.16, 0.14, 0.16], [415.3, 0.3, 0.36]],            // "hm, this one is tricky": a question that is not answered yet
    locked: [[523.25, 0, 0.1], [659.25, 0.08, 0.1], [783.99, 0.16, 0.1], [1046.5, 0.26, 0.6], [1318.5, 0.26, 0.6], [261.63, 0.26, 0.5]],   // "got it for good": a full chord on top of a low note
    done: [[523.25, 0, 0.14], [659.25, 0.12, 0.14], [783.99, 0.24, 0.14], [1046.5, 0.36, 0.45]]
  };

  function play(name, force) {
    if ((!force && !on()) || !unlock() || !ctx || !SOUNDS[name]) return;
    var t0 = ctx.currentTime + 0.02;
    SOUNDS[name].forEach(function (n) {
      var osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = 'sine'; osc.frequency.value = n[0];
      var a = t0 + n[1];
      gain.gain.setValueAtTime(0.0001, a);
      gain.gain.exponentialRampToValueAtTime(0.09, a + 0.02);     // quiet on purpose
      gain.gain.exponentialRampToValueAtTime(0.0001, a + n[2] + 0.12);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(a); osc.stop(a + n[2] + 0.15);
    });
  }

  /** One tone with an envelope: type, pitch, start, length, loudness. */
  function tone(type, f, a, len, vol) {
    var osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = type; osc.frequency.value = f;
    gain.gain.setValueAtTime(0.0001, a);
    gain.gain.exponentialRampToValueAtTime(vol, a + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, a + len);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(a); osc.stop(a + len + 0.05);
  }

  /**
   * An Advent door opens (teacher, 2 December): sleigh bells shaking and three bell notes (the start of Jingle Bells, a folk tune).
   * It plays unless the learner switched sounds off on this device.
   */
  function jingle() {
    var off = false;
    try { off = localStorage.getItem('ef_sound') === '0'; } catch (e) {}
    if (off || !unlock() || !ctx) return;
    var t0 = ctx.currentTime + 0.02;
    // sleigh bells: short bursts of high, slightly out-of-tune partials
    [0, 0.09, 0.18, 0.36, 0.45, 0.54, 0.9, 0.99].forEach(function (t, i) {
      [2637, 3322, 3951, 4699, 5588].forEach(function (f) {
        tone('triangle', f * (1 + (Math.random() - 0.5) * 0.02), t0 + t + Math.random() * 0.02, 0.18, 0.018);
      });
    });
    // bell notes E E E (short, short, long): a pure tone with the bell's inharmonic overtone
    [[0, 0.35], [0.36, 0.35], [0.72, 0.9]].forEach(function (n) {
      tone('sine', 659.25, t0 + n[0], n[1], 0.08);
      tone('sine', 659.25 * 2.76, t0 + n[0], n[1] * 0.6, 0.025);
      tone('sine', 1318.5, t0 + n[0], n[1] * 0.8, 0.03);
    });
  }

  document.addEventListener('pointerdown', function () { if (on()) unlock(); }, { passive: true });
  window.Sound = { on: on, set: set, play: play, jingle: jingle, preview: function (name) { play(name, true); } };
})();
