"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, Volume2 } from "lucide-react";

type AudioGraph = {
  ctx: AudioContext;
  osc: OscillatorNode;
  harmonic: OscillatorNode;
  master: GainNode;
  gain1: GainNode;
  gain2: GainNode;
};

function buildWavePath(
  frequency: number,
  amplitude: number,
  harmonic: number,
): string {
  const width = 720;
  const height = 220;
  const mid = height / 2;
  const amp = amplitude * 0.9;
  const h = harmonic / 100;
  const points: string[] = [];
  const steps = 160;

  for (let step = 0; step <= steps; step += 1) {
    const t = step / steps;
    const phase = t * Math.PI * 2 * frequency;
    const value =
      Math.sin(phase) * (1 - h * 0.55) + Math.sin(phase * 2 + 0.7) * h * 0.55;
    const x = t * width;
    const y = mid - value * amp;
    points.push(`${step === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(" ");
}

export function SignalLab() {
  const [frequency, setFrequency] = useState(2);
  const [amplitude, setAmplitude] = useState(58);
  const [harmonic, setHarmonic] = useState(28);
  const [playing, setPlaying] = useState(false);
  const [audioMessage, setAudioMessage] = useState(
    "No sound will play until you press play.",
  );
  const audioRef = useRef<AudioGraph | null>(null);
  const waveformRef = useRef<HTMLDivElement>(null);

  const path = useMemo(
    () => buildWavePath(frequency, amplitude, harmonic),
    [frequency, amplitude, harmonic],
  );

  useEffect(() => {
    const graph = audioRef.current;
    if (!graph || !playing) return;
    const now = graph.ctx.currentTime;
    const base = 82 + frequency * 38;
    graph.osc.frequency.setTargetAtTime(base, now, 0.04);
    graph.harmonic.frequency.setTargetAtTime(base * 2, now, 0.04);
    graph.gain1.gain.setTargetAtTime(1 - harmonic / 220, now, 0.05);
    graph.gain2.gain.setTargetAtTime(harmonic / 220, now, 0.05);
    graph.master.gain.setTargetAtTime(
      0.012 + (amplitude / 100) * 0.04,
      now,
      0.05,
    );
  }, [amplitude, frequency, harmonic, playing]);

  const stopTone = () => {
    const graph = audioRef.current;
    if (!graph) {
      setPlaying(false);
      return;
    }
    audioRef.current = null;
    const now = graph.ctx.currentTime;
    try {
      graph.master.gain.cancelScheduledValues(now);
      graph.master.gain.setTargetAtTime(0.0001, now, 0.025);
    } catch {
      // The context may already be closing.
    }
    window.setTimeout(() => {
      try {
        graph.osc.stop();
        graph.harmonic.stop();
      } catch {
        // Oscillators may already be stopped.
      }
      graph.ctx.close().catch(() => undefined);
    }, 90);
    setPlaying(false);
    setAudioMessage("Tone stopped.");
  };

  useEffect(() => {
    return () => {
      const graph = audioRef.current;
      audioRef.current = null;
      if (!graph) return;
      try {
        graph.osc.stop();
        graph.harmonic.stop();
      } catch {
        // Already stopped.
      }
      graph.ctx.close().catch(() => undefined);
    };
  }, []);

  const startTone = async () => {
    try {
      const AudioCtor =
        window.AudioContext ||
        (
          window as unknown as {
            webkitAudioContext?: typeof AudioContext;
          }
        ).webkitAudioContext;
      if (!AudioCtor) {
        setAudioMessage("Web Audio is not available in this browser.");
        return;
      }

      const ctx = new AudioCtor();
      await ctx.resume();
      const master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);
      master.gain.setTargetAtTime(
        0.012 + (amplitude / 100) * 0.04,
        ctx.currentTime,
        0.06,
      );

      const base = 82 + frequency * 38;
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = base;
      const harmonicOsc = ctx.createOscillator();
      harmonicOsc.type = "sine";
      harmonicOsc.frequency.value = base * 2;

      const gain1 = ctx.createGain();
      gain1.gain.value = 1 - harmonic / 220;
      const gain2 = ctx.createGain();
      gain2.gain.value = harmonic / 220;

      osc.connect(gain1).connect(master);
      harmonicOsc.connect(gain2).connect(master);
      osc.start();
      harmonicOsc.start();

      audioRef.current = {
        ctx,
        osc,
        harmonic: harmonicOsc,
        master,
        gain1,
        gain2,
      };
      setPlaying(true);
      setAudioMessage("Tone playing. Adjust the controls to shape it.");
    } catch {
      setAudioMessage(
        "The browser blocked audio. Press play again or check your sound settings.",
      );
      setPlaying(false);
    }
  };

  return (
    <div className="signal-lab" ref={waveformRef}>
      <div className="signal-lab__display">
        <div className="signal-lab__display-top mono">
          <span>WAVEFORM / LIVE PREVIEW</span>
          <span>
            {frequency.toFixed(0).padStart(2, "0")} CYCLES · {amplitude}% AMP ·{" "}
            {harmonic}% HARMONIC
          </span>
        </div>
        <svg
          viewBox="0 0 720 220"
          className="signal-lab__svg"
          role="img"
          aria-label={`Waveform preview: ${frequency} cycles, ${amplitude} percent amplitude, ${harmonic} percent harmonic blend.`}
        >
          <defs>
            <linearGradient id="signal-fade" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="currentColor" stopOpacity="0.25" />
              <stop offset="0.5" stopColor="currentColor" stopOpacity="1" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          <g className="signal-lab__grid" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5, 6].map((line) => (
              <line
                key={`h-${line}`}
                x1="0"
                x2="720"
                y1={line * (220 / 6)}
                y2={line * (220 / 6)}
              />
            ))}
            {Array.from({ length: 13 }).map((_, line) => (
              <line
                key={`v-${line}`}
                x1={line * 60}
                x2={line * 60}
                y1="0"
                y2="220"
              />
            ))}
          </g>
          <line
            x1="0"
            x2="720"
            y1="110"
            y2="110"
            className="signal-lab__axis"
            aria-hidden="true"
          />
          <path
            d={path}
            className="signal-lab__wave"
            fill="none"
            stroke="url(#signal-fade)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="signal-lab__corner mono" aria-hidden="true">
          OSC / WEB AUDIO
        </span>
      </div>

      <div className="signal-lab__controls">
        <div className="signal-control">
          <label htmlFor="signal-frequency" className="mono">
            <span>Frequency</span>
            <output htmlFor="signal-frequency">{frequency} cycles</output>
          </label>
          <input
            id="signal-frequency"
            type="range"
            min="1"
            max="8"
            step="1"
            value={frequency}
            onChange={(event) => setFrequency(Number(event.target.value))}
          />
        </div>
        <div className="signal-control">
          <label htmlFor="signal-amplitude" className="mono">
            <span>Amplitude</span>
            <output htmlFor="signal-amplitude">{amplitude}%</output>
          </label>
          <input
            id="signal-amplitude"
            type="range"
            min="15"
            max="95"
            step="1"
            value={amplitude}
            onChange={(event) => setAmplitude(Number(event.target.value))}
          />
        </div>
        <div className="signal-control">
          <label htmlFor="signal-harmonic" className="mono">
            <span>Harmonic blend</span>
            <output htmlFor="signal-harmonic">{harmonic}%</output>
          </label>
          <input
            id="signal-harmonic"
            type="range"
            min="0"
            max="100"
            step="1"
            value={harmonic}
            onChange={(event) => setHarmonic(Number(event.target.value))}
          />
        </div>

        <div className="signal-lab__audio">
          <button
            type="button"
            className="btn btn--primary btn--small"
            onClick={playing ? stopTone : startTone}
            aria-pressed={playing}
          >
            {playing ? (
              <>
                Stop tone
                <Pause size={15} strokeWidth={1.7} aria-hidden="true" />
              </>
            ) : (
              <>
                Play tone
                <Play size={15} strokeWidth={1.7} aria-hidden="true" />
              </>
            )}
          </button>
          <p className="mono signal-lab__audio-note" role="status" aria-live="polite">
            <Volume2 size={14} strokeWidth={1.6} aria-hidden="true" />
            {audioMessage}
          </p>
        </div>
      </div>
    </div>
  );
}
