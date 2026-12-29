/** Procedural ambience and one CC0 rain field recording for Study Like a Pro. */
export type AmbientLayer = "rain" | "ocean" | "warm" | "beat";

const layers: AmbientLayer[] = ["rain", "ocean", "warm", "beat"];

export class AmbientAudio {
  private output: GainNode;
  private gains = {} as Record<AmbientLayer, GainNode>;
  private levels: Record<AmbientLayer, number> = { rain: 0, ocean: 0, warm: 0, beat: 0 };
  private sources: AudioScheduledSourceNode[] = [];
  private whiteNoise: AudioBuffer;
  private rain: HTMLAudioElement;
  private timer: number | null = null;
  private nextStep = 0;
  private step = 0;
  private active = false;

  constructor(private context: AudioContext, destination: AudioNode) {
    this.output = context.createGain();
    this.output.gain.value = 0;
    this.output.connect(destination);
    this.whiteNoise = this.makeNoise(false);
    this.rain = new Audio("/audio/pnw-rain-field-recording.mp3");
    this.rain.loop = true;
    this.rain.preload = "none";
    for (const layer of layers) {
      this.gains[layer] = context.createGain();
      this.gains[layer].gain.value = 0;
      this.gains[layer].connect(this.output);
    }
    this.context.createMediaElementSource(this.rain).connect(this.gains.rain);
    this.makeTexture("ocean", "lowpass", 510, 0.25);
    this.makeTexture("warm", "lowpass", 350, 0.17, true);
  }

  async setLevel(layer: AmbientLayer, percent: number) {
    const safe = Math.max(0, Math.min(100, percent));
    this.levels[layer] = safe;
    const now = this.context.currentTime;
    this.gains[layer].gain.setTargetAtTime(Math.pow(safe / 100, 1.45), now, 0.07);
    if (layer === "rain") {
      if (safe > 0 && this.active) await this.rain.play();
      else if (safe === 0) this.rain.pause();
    }
    if (layer === "beat" && this.active) {
      if (safe > 0 && this.timer === null) this.startBeat();
      if (safe === 0) this.stopBeat();
    }
  }

  async resume() {
    this.active = true;
    this.output.gain.setTargetAtTime(1, this.context.currentTime, 0.1);
    if (this.levels.rain > 0) await this.rain.play();
    if (this.levels.beat > 0) this.startBeat();
  }

  pause() {
    this.active = false;
    this.output.gain.setTargetAtTime(0, this.context.currentTime, 0.06);
    this.rain.pause();
    this.stopBeat();
  }

  dispose() {
    this.pause();
    this.sources.forEach((source) => { try { source.stop(); } catch { /* Already stopped. */ } });
    this.sources = [];
    this.output.disconnect();
  }

  private makeNoise(brown: boolean) {
    const buffer = this.context.createBuffer(1, this.context.sampleRate * 4, this.context.sampleRate);
    const data = buffer.getChannelData(0);
    let walk = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      walk = (walk + 0.02 * white) / 1.02;
      data[i] = brown ? walk * 3.5 : white;
    }
    // A short seam fade prevents a click when the generated texture loops.
    for (let i = 0; i < 512; i++) {
      const fade = i / 512;
      data[i] *= fade;
      data[data.length - 1 - i] *= fade;
    }
    return buffer;
  }

  private makeTexture(layer: "ocean" | "warm", filterType: BiquadFilterType, frequency: number, gain: number, brown = false) {
    const source = this.context.createBufferSource();
    source.buffer = brown ? this.makeNoise(true) : this.whiteNoise;
    source.loop = true;
    const filter = this.context.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.value = frequency;
    const texture = this.context.createGain();
    texture.gain.value = gain;
    source.connect(filter);
    filter.connect(texture);
    texture.connect(this.gains[layer]);
    if (layer === "ocean") {
      const tide = this.context.createOscillator();
      const depth = this.context.createGain();
      tide.frequency.value = 0.095;
      depth.gain.value = gain * 0.55;
      tide.connect(depth);
      depth.connect(texture.gain);
      tide.start();
      this.sources.push(tide);
    }
    source.start();
    this.sources.push(source);
  }

  private startBeat() {
    if (this.timer !== null) return;
    this.step = 0;
    this.nextStep = this.context.currentTime + 0.08;
    this.timer = window.setInterval(() => this.scheduleBeat(), 25);
    this.scheduleBeat();
  }

  private stopBeat() {
    if (this.timer !== null) window.clearInterval(this.timer);
    this.timer = null;
  }

  private scheduleBeat() {
    const stepLength = 60 / 78 / 4;
    while (this.nextStep < this.context.currentTime + 0.12) {
      const at = this.nextStep;
      const step = this.step % 16;
      if ([0, 7, 10].includes(step)) this.kick(at);
      if (step === 4 || step === 12) this.snare(at);
      if (step % 2 === 0) this.hat(at, step === 0 || step === 8 ? 0.07 : 0.04);
      this.step++;
      this.nextStep += stepLength;
    }
  }

  private kick(at: number) {
    const osc = this.context.createOscillator();
    const env = this.context.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(110, at);
    osc.frequency.exponentialRampToValueAtTime(47, at + 0.18);
    env.gain.setValueAtTime(0.0001, at);
    env.gain.exponentialRampToValueAtTime(0.5, at + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, at + 0.3);
    osc.connect(env).connect(this.gains.beat);
    osc.start(at);
    osc.stop(at + 0.31);
    osc.onended = () => { osc.disconnect(); env.disconnect(); };
  }

  private noiseHit(at: number, highpass: number, volume: number, length: number) {
    const source = this.context.createBufferSource();
    const filter = this.context.createBiquadFilter();
    const env = this.context.createGain();
    source.buffer = this.whiteNoise;
    filter.type = "highpass";
    filter.frequency.value = highpass;
    env.gain.setValueAtTime(Math.max(volume, 0.0001), at);
    env.gain.exponentialRampToValueAtTime(0.0001, at + length);
    source.connect(filter).connect(env).connect(this.gains.beat);
    source.start(at, 0, length);
    source.onended = () => { source.disconnect(); filter.disconnect(); env.disconnect(); };
  }

  private snare(at: number) { this.noiseHit(at, 800, 0.16, 0.17); }
  private hat(at: number, volume: number) { this.noiseHit(at, 4800, volume, 0.07); }
}
