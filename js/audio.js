// Sound and the beat clock. The clock is the audio clock, so pausing sound pauses the game.
const Sound = {
  ac: null, out: null, muted: false, data: {}, buffers: {}, playing: new Set(),
  preload() {
    for (const [name, url] of Object.entries(ASSETS.sounds))
      this.data[name] = fetch(url).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null);
  },
  // Call from a click: browsers only allow sound after one.
  async unlock() {
    if (!this.ac) {
      this.ac = new (window.AudioContext || window.webkitAudioContext)();
      this.out = this.ac.createGain();
      this.out.gain.value = this.muted ? 0 : 1;
      this.out.connect(this.ac.destination);
    }
    await this.ac.resume();
    await Promise.all(Object.entries(this.data).map(async ([name, p]) => {
      const bytes = await p;
      if (bytes && !this.buffers[name]) this.buffers[name] = await this.ac.decodeAudioData(bytes.slice(0)).catch(() => null);
    }));
  },
  now() { return this.ac.currentTime - (this.ac.outputLatency || this.ac.baseLatency || 0); },
  play(name, at = 0) {
    const buffer = this.buffers[name];
    if (buffer) {
      const s = this.ac.createBufferSource();
      s.buffer = buffer; s.connect(this.out); s.start(at);
      this.playing.add(s); s.onended = () => this.playing.delete(s);
    } else if (!this.muted) { // opened straight from disk, where files can't be fetched
      setTimeout(() => new Audio(ASSETS.sounds[name]).play().catch(() => {}), Math.max(0, (at - this.ac.currentTime) * 1000));
    }
  },
  stopAll() { for (const s of this.playing) { try { s.stop(); } catch {} } this.playing.clear(); },
  setMuted(m) { this.muted = m; if (this.out) this.out.gain.value = m ? 0 : 1; },
};
