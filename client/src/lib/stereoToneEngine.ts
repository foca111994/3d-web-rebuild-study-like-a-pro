/**
 * Stereo tone graph adapted for Study Like a Pro from pharaohm33/binaural-beat-generator.
 * Copyright (c) 2026 Emmanuel M. — MIT license; see THIRD_PARTY_NOTICES.md.
 * Generates sound locally with Web Audio; no recording or audio download is used.
 */
import { AmbientAudio, type AmbientLayer } from "./ambientAudio";

export class StereoToneEngine {
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private leftGain: GainNode | null = null;
  private rightGain: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private ambience: AmbientAudio | null = null;
  private ambientLevels: Record<AmbientLayer, number> = { rain: 0, ocean: 0, warm: 0, beat: 0 };
  private volume = 18;
  private leftLevel = 100;
  private rightLevel = 100;

  get isPlaying() { return this.oscillators.length > 0; }
  get visualizer() { return this.analyser; }
  get audioTime() { return this.context?.currentTime ?? 0; }

  async start(base: number, difference: number) {
    if (this.isPlaying) return;
    if (!this.context) {
      this.context = new AudioContext();
      const merger = this.context.createChannelMerger(2);
      this.master = this.context.createGain();
      this.master.gain.value = 0;
      this.analyser = this.context.createAnalyser();
      this.analyser.fftSize = 2048;
      // Scope reads the source signal before the conservative output gain, so
      // the waveform remains legible even at low listening volume.
      merger.connect(this.analyser);
      this.analyser.connect(this.master);
      this.master.connect(this.context.destination);
      this.ambience = new AmbientAudio(this.context, this.context.destination);
      (Object.keys(this.ambientLevels) as AmbientLayer[]).forEach((layer) => { void this.ambience!.setLevel(layer, this.ambientLevels[layer]); });

      this.leftGain = this.context.createGain();
      this.rightGain = this.context.createGain();
      this.leftGain.connect(merger, 0, 0);
      this.rightGain.connect(merger, 0, 1);
    }
    await this.context.resume();
    if (this.context.state !== "running") throw new Error("Audio output is unavailable");
    const left = this.context.createOscillator();
    const right = this.context.createOscillator();
    left.type = right.type = "sine";
    left.frequency.value = base;
    right.frequency.value = base + difference;
    left.connect(this.leftGain!);
    right.connect(this.rightGain!);
    this.oscillators = [left, right];
    this.setChannelLevels(this.leftLevel, this.rightLevel);
    const now = this.context.currentTime;
    left.start(now);
    right.start(now);
    this.master!.gain.cancelScheduledValues(now);
    this.master!.gain.setTargetAtTime(this.gainFor(this.volume), now, 0.08);
    await this.ambience?.resume();
  }

  async setAmbientLevel(layer: AmbientLayer, value: number) {
    this.ambientLevels[layer] = value;
    await this.ambience?.setLevel(layer, value);
  }

  setTones(base: number, difference: number) {
    if (!this.context || !this.isPlaying) return;
    this.oscillators[0].frequency.setTargetAtTime(base, this.context.currentTime, 0.03);
    this.oscillators[1].frequency.setTargetAtTime(base + difference, this.context.currentTime, 0.03);
  }

  setVolume(value: number) {
    this.volume = value;
    if (!this.context || !this.master || !this.isPlaying) return;
    this.master.gain.setTargetAtTime(this.gainFor(value), this.context.currentTime, 0.04);
  }

  setChannelLevels(left: number, right: number) {
    this.leftLevel = left;
    this.rightLevel = right;
    if (!this.context) return;
    this.leftGain?.gain.setTargetAtTime(left / 100, this.context.currentTime, 0.03);
    this.rightGain?.gain.setTargetAtTime(right / 100, this.context.currentTime, 0.03);
  }

  stop() {
    this.ambience?.pause();
    if (!this.context || !this.isPlaying) return;
    const now = this.context.currentTime;
    this.master?.gain.cancelScheduledValues(now);
    this.master?.gain.setTargetAtTime(0, now, 0.04);
    const oldOscillators = this.oscillators;
    this.oscillators = [];
    oldOscillators.forEach((oscillator) => {
      oscillator.stop(now + 0.2);
      oscillator.onended = () => oscillator.disconnect();
    });
  }

  async dispose() {
    this.stop();
    this.ambience?.dispose();
    this.ambience = null;
    const context = this.context;
    this.context = null;
    if (context && context.state !== "closed") await context.close();
  }

  private gainFor(percent: number) {
    // Conservative output; operating-system volume is still controlled by the listener.
    return 0.2 * Math.pow(percent / 100, 1.7);
  }
}
