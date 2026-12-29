import { Headphones, Pause, Play, RotateCcw, Timer } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { StereoToneEngine } from "@/lib/stereoToneEngine";
import type { AmbientLayer } from "@/lib/ambientAudio";
import "./FocusAudioLab.css";

type Mode = "focus" | "calm" | "manual";
const presets: Record<Exclude<Mode, "manual">, { base: number; difference: number }> = {
  focus: { base: 220, difference: 8 },
  calm: { base: 180, difference: 6 },
};
const durations = [5, 15, 25, 45, 60];
const ambientNames: Record<AmbientLayer, { es: string; en: string }> = {
  rain: { es: "LLUVIA", en: "RAIN" },
  ocean: { es: "MAR", en: "OCEAN" },
  warm: { es: "RUIDO CÁLIDO", en: "WARM NOISE" },
  beat: { es: "BEAT", en: "BEAT" },
};
const ambientLayers: AmbientLayer[] = ["rain", "ocean", "warm", "beat"];

function Dial({ label, value, min, max, step = 1, unit, onChange }: {
  label: string; value: number; min: number; max: number; step?: number; unit: string;
  onChange: (value: number) => void;
}) {
  const angle = -130 + ((value - min) / (max - min)) * 260;
  return <label className="focus-dial-row">
    <span className="focus-dial-copy"><strong>{label}</strong><span>{value} {unit}</span></span>
    <span className="focus-dial-face" style={{ "--dial-angle": `${angle}deg` } as CSSProperties}>
      <span className="focus-dial-marker" aria-hidden="true" />
      <input type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} aria-label={label} aria-valuetext={`${value} ${unit}`} />
    </span>
  </label>;
}

function drawWave(canvas: HTMLCanvasElement, playing: boolean, phase: number, difference: number, volume: number) {
  const box = canvas.getBoundingClientRect();
  if (!box.width || !box.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.round(box.width * dpr);
  const height = Math.round(box.height * dpr);
  if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
  const context = canvas.getContext("2d");
  if (!context) return;
  context.clearRect(0, 0, width, height);
  context.beginPath();
  const cycles = 2.8 + difference / 30 * 1.8;
  const amplitude = height * (0.16 + volume / 100 * 0.12);
  for (let i = 0; i <= 160; i++) {
    const x = i / 160 * width;
    const y = height / 2 + (playing ? Math.sin(i / 160 * cycles * Math.PI * 2 - phase) * amplitude : 0);
    if (i === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  }
  context.strokeStyle = canvas.classList.contains("focus-scope-wave") ? "#f0e5c4" : "#ba4841";
  context.lineWidth = 2 * dpr;
  context.stroke();
}

export default function FocusAudioLab() {
  const { language } = useLanguage();
  const en = language === "en";
  const engine = useRef(new StereoToneEngine());
  const scope = useRef<HTMLCanvasElement>(null);
  const trace = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<Mode>("focus");
  const [base, setBase] = useState(220);
  const [difference, setDifference] = useState(8);
  const [volume, setVolume] = useState(18);
  const [leftLevel, setLeftLevel] = useState(100);
  const [rightLevel, setRightLevel] = useState(100);
  const [ambientLevels, setAmbientLevels] = useState<Record<AmbientLayer, number>>({ rain: 0, ocean: 0, warm: 0, beat: 0 });
  const lastAmbientLevels = useRef<Record<AmbientLayer, number>>({ rain: 35, ocean: 35, warm: 30, beat: 25 });
  const [duration, setDuration] = useState(25);
  const [remaining, setRemaining] = useState(25 * 60);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const deadline = useRef(0);
  const wavePhase = useRef(0);

  useEffect(() => {
    const instance = engine.current;
    return () => { void instance.dispose(); };
  }, []);

  useEffect(() => {
    let frame = 0;
    let previousAudioTime = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const render = () => {
      const audioTime = engine.current.audioTime;
      if (playing && !reducedMotion && previousAudioTime) {
        // The two continuous tones have no musical tempo. Visualize the
        // frequency difference on the audio clock at a comfortable 1:96
        // scale, capped so high settings cannot make the display flicker.
        const cyclesPerSecond = Math.min(0.18, difference * (base / 220) / 96);
        wavePhase.current += Math.min(audioTime - previousAudioTime, 0.05) * cyclesPerSecond * Math.PI * 2;
      }
      previousAudioTime = audioTime;
      if (scope.current) drawWave(scope.current, playing, wavePhase.current, difference, volume);
      if (trace.current) drawWave(trace.current, playing, wavePhase.current, difference, volume);
      if (playing && !reducedMotion) frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frame);
  }, [playing, base, difference, volume]);

  useEffect(() => {
    if (!playing) return;
    const interval = window.setInterval(() => {
      const seconds = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000));
      setRemaining(seconds);
      if (seconds === 0) { engine.current.stop(); setPlaying(false); }
    }, 250);
    return () => window.clearInterval(interval);
    // The deadline is intentionally set only when playback starts or resumes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);

  const changeTones = (nextBase: number, nextDifference: number) => {
    setBase(nextBase);
    setDifference(nextDifference);
    engine.current.setTones(nextBase, nextDifference);
  };

  const chooseMode = (next: Mode) => {
    setMode(next);
    if (next !== "manual") changeTones(presets[next].base, presets[next].difference);
  };

  const changeDuration = (direction: -1 | 1) => {
    const current = durations.indexOf(duration);
    const next = durations[Math.max(0, Math.min(durations.length - 1, current + direction))];
    setDuration(next);
    setRemaining(next * 60);
    if (playing) deadline.current = Date.now() + next * 60 * 1000;
  };

  const changeAmbient = (layer: AmbientLayer, value: number) => {
    setAmbientLevels((current) => ({ ...current, [layer]: value }));
    if (value > 0) lastAmbientLevels.current[layer] = value;
    engine.current.setAmbientLevel(layer, value);
  };

  const togglePlayback = async () => {
    if (busy) return;
    if (playing) { engine.current.stop(); setPlaying(false); return; }
    setBusy(true);
    setError(false);
    try {
      const nextRemaining = remaining || duration * 60;
      if (remaining === 0) setRemaining(nextRemaining);
      await engine.current.start(base, difference);
      deadline.current = Date.now() + nextRemaining * 1000;
      setPlaying(true);
    } catch {
      setError(true);
      engine.current.stop();
    } finally { setBusy(false); }
  };

  const time = `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`;

  return <section className="focus-audio" id="audio-lab" aria-labelledby="focus-audio-title">
    <div className="focus-audio-layout">
      <div className="focus-audio-device" aria-label={en ? "Stereo tone player" : "Reproductor de tonos estéreo"}>
        <div className="focus-device-top"><span>{en ? "TONE GENERATOR" : "GENERADOR DE TONOS"}</span><i className={playing ? "is-on" : ""} aria-hidden="true" /></div>
        <div className="focus-device-grid">
          <div className="focus-scope" aria-hidden="true"><canvas className="focus-scope-wave" ref={scope} /></div>
          <div className="focus-device-knobs">
            <Dial label={en ? "BASE TONE" : "TONO BASE"} value={base} min={100} max={500} step={1} unit="Hz" onChange={(value) => { setMode("manual"); changeTones(value, difference); }} />
            <Dial label={en ? "DIFFERENCE" : "DIFERENCIA"} value={difference} min={1} max={30} step={1} unit="Hz" onChange={(value) => { setMode("manual"); changeTones(base, value); }} />
            <Dial label={en ? "VOLUME" : "VOLUMEN"} value={volume} min={0} max={100} unit="%" onChange={(value) => { setVolume(value); engine.current.setVolume(value); }} />
          </div>
        </div>
        <div className="focus-device-bottom">
          <div className="focus-channel-levels">
            <label>L <input type="range" min="0" max="100" value={leftLevel} aria-label={en ? "Left channel level" : "Nivel canal izquierdo"} onChange={(event) => { const value = Number(event.target.value); setLeftLevel(value); engine.current.setChannelLevels(value, rightLevel); }} /></label>
            <label>R <input type="range" min="0" max="100" value={rightLevel} aria-label={en ? "Right channel level" : "Nivel canal derecho"} onChange={(event) => { const value = Number(event.target.value); setRightLevel(value); engine.current.setChannelLevels(leftLevel, value); }} /></label>
          </div>
          <button type="button" className="focus-play" onClick={togglePlayback} disabled={busy} aria-label={en ? (playing ? "Pause tones" : "Play tones") : (playing ? "Pausar tonos" : "Reproducir tonos")} aria-pressed={playing}>
            {playing ? <Pause size={27} fill="currentColor" /> : <Play size={27} fill="currentColor" />}
            <span>{en ? (playing ? "PAUSE" : "PLAY") : (playing ? "PAUSA" : "PLAY")}</span>
          </button>
        </div>
        <div className="focus-ambient-board" aria-label={en ? "Optional sound layers" : "Capas de sonido opcionales"}>
          <div className="focus-ambient-heading"><span>{en ? "SOUND LAYERS" : "CAPAS DE SONIDO"}</span><small>{en ? "MIX TO TASTE" : "MEZCLÁ A GUSTO"}</small></div>
          <div className="focus-ambient-grid">
            {ambientLayers.map((layer) => {
              const value = ambientLevels[layer];
              const label = ambientNames[layer][en ? "en" : "es"];
              const angle = -130 + value / 100 * 260;
              return <div className="focus-ambient-control" key={layer}>
                <button type="button" className="focus-ambient-label" aria-pressed={value > 0} onClick={() => changeAmbient(layer, value > 0 ? 0 : lastAmbientLevels.current[layer])}>{label}<i aria-hidden="true" /></button>
                <span className="focus-ambient-dial" style={{ "--dial-angle": `${angle}deg` } as CSSProperties}>
                  <span className="focus-dial-marker" aria-hidden="true" />
                  <input type="range" min="0" max="100" value={value} aria-label={en ? `${label} volume` : `Volumen de ${label.toLowerCase()}`} aria-valuetext={`${value}%`} onChange={(event) => changeAmbient(layer, Number(event.target.value))} />
                </span>
                <span className="focus-ambient-value">{value}%</span>
              </div>;
            })}
          </div>
        </div>
      </div>

      <div className="focus-audio-editorial">
        <div className="focus-audio-photo" role="img" aria-label={en ? "Student wearing headphones and taking notes" : "Estudiante con auriculares tomando apuntes"}>
          <img src="/brand/study-like-a-pro-sky.png" alt="" aria-hidden="true" />
        </div>
        <p className="focus-audio-index">02 / AUDIO</p>
        <h2 id="focus-audio-title">{en ? "Ready to focus? Hit " : "Poné el foco en "}<em>play.</em></h2>
        <p className="focus-audio-description">{en ? "Create adjustable stereo tones for a study, reading or deep work session." : "Generá tonos estéreo ajustables para acompañar tus sesiones de estudio, lectura o trabajo profundo."}</p>
        <div className="focus-audio-settings">
          <div className="focus-mode-row"><span>{en ? "SOUND MODE" : "MODO DE SONIDO"}</span><div className="focus-mode-switch" role="group" aria-label={en ? "Sound mode" : "Modo de sonido"}>
            {(["focus", "calm", "manual"] as const).map((option) => <button type="button" key={option} aria-pressed={mode === option} onClick={() => chooseMode(option)}>{en ? { focus: "FOCUS", calm: "CALM", manual: "MANUAL" }[option] : { focus: "ENFOQUE", calm: "CALMA", manual: "MANUAL" }[option]}</button>)}
          </div></div>
          <div className="focus-readouts"><div><span>L</span><strong>{base} Hz</strong></div><div><span>R</span><strong>{base + difference} Hz</strong></div><canvas ref={trace} aria-hidden="true" /></div>
          <div className="focus-setting-bottom"><span><Headphones size={21} />{en ? "Use headphones for stereo." : "Usá auriculares para escuchar en estéreo."}</span><div className="focus-timer" aria-label={en ? "Session timer" : "Temporizador de sesión"}><div className="focus-timer-display"><Timer size={17} /><button type="button" onClick={() => changeDuration(-1)} disabled={duration === durations[0]} aria-label={en ? "Shorter session" : "Acortar sesión"}>−</button><strong aria-live="off">{time}</strong><button type="button" onClick={() => changeDuration(1)} disabled={duration === durations[durations.length - 1]} aria-label={en ? "Longer session" : "Alargar sesión"}>+</button></div><button type="button" className="focus-timer-toggle" onClick={togglePlayback} disabled={busy} aria-label={en ? (playing ? "Pause session" : "Play or resume session") : (playing ? "Pausar sesión" : "Iniciar o reanudar sesión")} aria-pressed={playing}>{playing ? <Pause size={13} fill="currentColor" /> : <Play size={13} fill="currentColor" />}{en ? (playing ? "PAUSE TIMER" : "START TIMER") : (playing ? "PAUSAR TIEMPO" : "INICIAR TIEMPO")}</button></div></div>
        </div>
        <p className="focus-ambient-caption">{en ? "Rain, ocean and warm noise are generated here. The original 78 BPM beat has no recordings or samples." : "Lluvia, mar y ruido cálido se generan acá. El beat original de 78 BPM no usa grabaciones ni samples."}</p>
        {error && <p className="focus-audio-error" role="alert">{en ? "Audio couldn't start here. Check your browser's sound settings and try again." : "No se pudo iniciar el audio. Revisá el sonido del navegador e intentá de nuevo."}</p>}
      </div>
    </div>
    <div className="focus-audio-footer"><span>/ {en ? "Resources" : "Recursos"}</span><span>{en ? "Based on MIT-licensed code" : "Código base con licencia MIT"} · <a href="/licenses/binaural-beat-generator.txt" target="_blank" rel="noreferrer">Emmanuel M.</a></span><button type="button" onClick={() => { engine.current.stop(); setPlaying(false); setRemaining(duration * 60); }}><RotateCcw size={12} />{en ? "RESET" : "REINICIAR"}</button></div>
  </section>;
}
