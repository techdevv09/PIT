class GameAudio {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.14,
    startOffset = 0,
    endFreq?: number
  ) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public click() {
    this.playTone(540, 0.06, 'triangle', 0.09, 0, 680);
  }

  public toggle(on: boolean) {
    if (on) {
      this.playTone(460, 0.07, 'triangle', 0.08, 0, 620);
    } else {
      this.playTone(460, 0.07, 'triangle', 0.07, 0, 320);
    }
  }

  public startGame() {
    this.playTone(392, 0.12, 'triangle', 0.14, 0);
    this.playTone(523.25, 0.12, 'triangle', 0.14, 0.09);
    this.playTone(659.25, 0.16, 'triangle', 0.14, 0.18);
    this.playTone(783.99, 0.28, 'sine', 0.16, 0.27);
  }

  public tick() {
    this.playTone(880, 0.045, 'square', 0.035, 0, 600);
  }

  public urgentTick() {
    this.playTone(1046, 0.075, 'sawtooth', 0.055, 0, 720);
  }

  public correct() {
    this.playTone(523.25, 0.12, 'triangle', 0.16, 0);
    this.playTone(659.25, 0.14, 'triangle', 0.16, 0.08);
    this.playTone(783.99, 0.16, 'triangle', 0.15, 0.16);
    this.playTone(1046.5, 0.34, 'sine', 0.18, 0.24);
  }

  public wrong() {
    this.playTone(260, 0.16, 'sawtooth', 0.12, 0, 210);
    this.playTone(185, 0.28, 'sawtooth', 0.12, 0.14, 130);
  }

  public timeUp() {
    this.playTone(440, 0.14, 'square', 0.09, 0);
    this.playTone(349.23, 0.14, 'square', 0.09, 0.14);
    this.playTone(261.63, 0.38, 'sawtooth', 0.11, 0.28, 190);
  }

  public nextTurn() {
    this.playTone(494, 0.08, 'triangle', 0.1, 0, 660);
  }

  public pause() {
    this.playTone(420, 0.09, 'sine', 0.09, 0, 310);
  }

  public resume() {
    this.playTone(340, 0.09, 'sine', 0.09, 0, 520);
  }

  public lifeline() {
    this.playTone(587.33, 0.09, 'sine', 0.14, 0);
    this.playTone(880, 0.14, 'triangle', 0.14, 0.08);
    this.playTone(1174.66, 0.22, 'sine', 0.12, 0.16);
  }

  public winner() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.1, 0.2, 0.32, 0.48, 0.6];
    const durations = [0.14, 0.14, 0.16, 0.22, 0.14, 0.55];
    notes.forEach((n, i) => {
      this.playTone(n, durations[i], i === notes.length - 1 ? 'sine' : 'triangle', 0.16, times[i]);
    });
  }
}

export const gameAudio = new GameAudio();
