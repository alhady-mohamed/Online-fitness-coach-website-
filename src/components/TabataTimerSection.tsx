import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  Flame,
  Minus,
  Pause,
  Pin,
  PinOff,
  Play,
  Plus,
  RotateCcw,
  SkipForward,
  Timer,
  Volume2,
  VolumeX,
  Wind,
} from 'lucide-react';

type TimerPhase = 'idle' | 'prep' | 'work' | 'rest' | 'complete';

interface TimerPreset {
  id: string;
  label: string;
  workSec: number;
  restSec: number;
  rounds: number;
  prepSec: number;
}

const TIMER_PRESETS: TimerPreset[] = [
  {
    id: 'tabata',
    label: 'Classic Tabata',
    workSec: 20,
    restSec: 10,
    rounds: 8,
    prepSec: 5,
  },
  {
    id: 'hiit',
    label: 'HIIT Conditioning',
    workSec: 40,
    restSec: 20,
    rounds: 6,
    prepSec: 5,
  },
  {
    id: 'emom',
    label: 'EMOM Power',
    workSec: 45,
    restSec: 15,
    rounds: 10,
    prepSec: 5,
  },
  {
    id: 'sprint',
    label: 'Sprint Repeats',
    workSec: 30,
    restSec: 30,
    rounds: 8,
    prepSec: 5,
  },
];

function formatSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Interactive Tabata & Interval Timer with Web Audio API cues,
 * preset & custom interval controls, SVG ring progress, and an optional
 * docked mini-controller for tracking workouts while scrolling.
 */
export function TabataTimerSection() {
  // Configuration state
  const [activePresetId, setActivePresetId] = useState<string>('tabata');
  const [workSec, setWorkSec] = useState<number>(20);
  const [restSec, setRestSec] = useState<number>(10);
  const [rounds, setRounds] = useState<number>(8);
  const [prepSec, setPrepSec] = useState<number>(5);

  // Runtime state
  const [phase, setPhase] = useState<TimerPhase>('idle');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [currentRound, setCurrentRound] = useState<number>(1);
  const [secondsLeft, setSecondsLeft] = useState<number>(20);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [dockedMini, setDockedMini] = useState<boolean>(false);

  const audioCtxRef = useRef<AudioContext | null>(null);

  const ensureAudioContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const playTone = useCallback(
    (
      frequency: number,
      durationSec: number,
      type: OscillatorType = 'sine',
      delaySec = 0,
      gainLevel = 0.18
    ) => {
      if (!soundEnabled) return;
      const ctx = ensureAudioContext();
      if (!ctx) return;

      const startAt = ctx.currentTime + delaySec;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, startAt);

      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.exponentialRampToValueAtTime(gainLevel, startAt + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + durationSec);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startAt);
      osc.stop(startAt + durationSec + 0.02);
    },
    [ensureAudioContext, soundEnabled]
  );

  const playCue = useCallback(
    (cue: 'tick' | 'work' | 'rest' | 'complete') => {
      if (cue === 'tick') {
        playTone(660, 0.09, 'triangle', 0, 0.14);
      } else if (cue === 'work') {
        playTone(880, 0.12, 'sine', 0, 0.2);
        playTone(1174.66, 0.2, 'sine', 0.11, 0.22);
      } else if (cue === 'rest') {
        playTone(587.33, 0.14, 'sine', 0, 0.18);
        playTone(440, 0.22, 'sine', 0.13, 0.16);
      } else if (cue === 'complete') {
        playTone(523.25, 0.14, 'sine', 0, 0.18);
        playTone(659.25, 0.14, 'sine', 0.12, 0.18);
        playTone(783.99, 0.16, 'sine', 0.24, 0.2);
        playTone(1046.5, 0.35, 'sine', 0.36, 0.22);
      }
    },
    [playTone]
  );

  const applyPreset = (preset: TimerPreset) => {
    setIsRunning(false);
    setPhase('idle');
    setActivePresetId(preset.id);
    setWorkSec(preset.workSec);
    setRestSec(preset.restSec);
    setRounds(preset.rounds);
    setPrepSec(preset.prepSec);
    setCurrentRound(1);
    setSecondsLeft(preset.workSec);
  };

  const adjustCustomValue = (
    setter: (val: number) => void,
    current: number,
    delta: number,
    min: number,
    max: number
  ) => {
    const next = Math.min(max, Math.max(min, current + delta));
    setter(next);
    setActivePresetId('custom');
    if (phase === 'idle') {
      if (setter === setWorkSec) {
        setSecondsLeft(next);
      }
    }
  };

  const handleStartPause = () => {
    ensureAudioContext();
    if (phase === 'idle' || phase === 'complete') {
      setCurrentRound(1);
      if (prepSec > 0) {
        setPhase('prep');
        setSecondsLeft(prepSec);
        playCue('tick');
      } else {
        setPhase('work');
        setSecondsLeft(workSec);
        playCue('work');
      }
      setIsRunning(true);
      return;
    }
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setPhase('idle');
    setCurrentRound(1);
    setSecondsLeft(workSec);
  };

  const advancePhase = useCallback(() => {
    if (phase === 'prep') {
      setPhase('work');
      setSecondsLeft(workSec);
      playCue('work');
      return;
    }

    if (phase === 'work') {
      if (currentRound >= rounds) {
        setPhase('complete');
        setSecondsLeft(0);
        setIsRunning(false);
        playCue('complete');
        return;
      }

      if (restSec > 0) {
        setPhase('rest');
        setSecondsLeft(restSec);
        playCue('rest');
      } else {
        setCurrentRound((r) => r + 1);
        setPhase('work');
        setSecondsLeft(workSec);
        playCue('work');
      }
      return;
    }

    if (phase === 'rest') {
      setCurrentRound((r) => r + 1);
      setPhase('work');
      setSecondsLeft(workSec);
      playCue('work');
    }
  }, [currentRound, phase, playCue, restSec, rounds, workSec]);

  // Countdown tick loop
  useEffect(() => {
    if (!isRunning) return;

    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          return 0;
        }
        const next = prev - 1;
        if (next <= 3 && next >= 1) {
          playCue('tick');
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isRunning, playCue]);

  // Transition phase immediately when secondsLeft hits 0 while running
  useEffect(() => {
    if (isRunning && secondsLeft === 0 && phase !== 'idle' && phase !== 'complete') {
      advancePhase();
    }
  }, [advancePhase, isRunning, phase, secondsLeft]);

  const totalDurationSec = useMemo(() => {
    return prepSec + rounds * workSec + Math.max(0, rounds - 1) * restSec;
  }, [prepSec, restSec, rounds, workSec]);

  const currentPhaseDuration = useMemo(() => {
    if (phase === 'prep') return Math.max(1, prepSec);
    if (phase === 'work') return Math.max(1, workSec);
    if (phase === 'rest') return Math.max(1, restSec);
    if (phase === 'complete') return 1;
    return Math.max(1, workSec);
  }, [phase, prepSec, restSec, workSec]);

  const ringProgress = useMemo(() => {
    if (phase === 'idle') return 1;
    if (phase === 'complete') return 0;
    return Math.max(0, Math.min(1, secondsLeft / currentPhaseDuration));
  }, [currentPhaseDuration, phase, secondsLeft]);

  const phaseMeta = useMemo(() => {
    switch (phase) {
      case 'prep':
        return {
          label: 'Get Ready',
          color: 'text-amber-400',
          stroke: '#fbbf24',
          Icon: Timer,
        };
      case 'work':
        return {
          label: 'Work Interval',
          color: 'text-[#22c55e]',
          stroke: '#22c55e',
          Icon: Flame,
        };
      case 'rest':
        return {
          label: 'Active Recovery',
          color: 'text-sky-400',
          stroke: '#38bdf8',
          Icon: Wind,
        };
      case 'complete':
        return {
          label: 'Workout Complete',
          color: 'text-[#22c55e]',
          stroke: '#22c55e',
          Icon: CheckCircle2,
        };
      default:
        return {
          label: 'Ready to Train',
          color: 'text-slate-300',
          stroke: '#22c55e',
          Icon: Timer,
        };
    }
  }, [phase]);

  const PhaseIcon = phaseMeta.Icon;
  const radius = 92;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - ringProgress);

  return (
    <section
      id="timer"
      className="py-20 lg:py-28 bg-[#0f172a] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#22c55e]">
              Workout Utility
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-white text-balance">
              Interactive Tabata &amp; Interval Timer
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              Run precision work-to-rest intervals right from your training floor with crisp
              synthesized audio cues and customizable round blocks.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                if (next) {
                  ensureAudioContext();
                  playTone(880, 0.1, 'sine', 0, 0.16);
                }
              }}
              aria-label={soundEnabled ? 'Mute audio cues' : 'Enable audio cues'}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#162033] border border-white/10 text-slate-200 hover:border-white/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-[#22c55e]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" aria-hidden="true" />
              )}
              <span>{soundEnabled ? 'Audio Cues On' : 'Muted'}</span>
            </button>

            <button
              type="button"
              onClick={() => setDockedMini((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                dockedMini
                  ? 'bg-[#22c55e]/15 border-[#22c55e]/60 text-[#22c55e]'
                  : 'bg-[#162033] border-white/10 text-slate-200 hover:border-white/25'
              }`}
            >
              {dockedMini ? (
                <PinOff className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Pin className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{dockedMini ? 'Unpin Mini Timer' : 'Pin Mini Timer'}</span>
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Live Circular Timer Clock & Controls */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 rounded-xl bg-[#162033] border border-white/10 p-6 sm:p-8 flex flex-col items-center justify-between"
          >
            {/* Status header */}
            <div className="w-full flex items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div className={`inline-flex items-center gap-2 text-sm font-semibold ${phaseMeta.color}`}>
                <PhaseIcon className="w-4 h-4" aria-hidden="true" />
                <span>{phaseMeta.label}</span>
              </div>
              <div className="font-mono tabular-nums text-xs text-slate-300">
                Round {Math.min(currentRound, rounds)} / {rounds}
              </div>
            </div>

            {/* SVG Circular Countdown Ring */}
            <div className="relative my-8 flex items-center justify-center">
              <svg
                width="224"
                height="224"
                viewBox="0 0 224 224"
                className="-rotate-90"
                aria-hidden="true"
              >
                <circle
                  cx="112"
                  cy="112"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="10"
                />
                <motion.circle
                  cx="112"
                  cy="112"
                  r={radius}
                  fill="none"
                  stroke={phaseMeta.stroke}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  animate={{ strokeDashoffset }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-mono tabular-nums text-5xl font-semibold tracking-tight text-white">
                  {formatSeconds(secondsLeft)}
                </span>
                <span className="mt-1.5 text-xs font-medium text-slate-400">
                  Total Session · {formatSeconds(totalDurationSec)}
                </span>
              </div>
            </div>

            {/* Primary Playback Controls */}
            <div className="w-full flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-white/10">
              <motion.button
                type="button"
                onClick={handleStartPause}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#052e16] bg-[#22c55e] hover:bg-[#4ade80] rounded-lg shadow-[0_0_24px_rgba(34,197,94,0.35)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {isRunning ? (
                  <>
                    <Pause className="w-4 h-4" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {phase === 'idle' || phase === 'complete'
                        ? 'Start Workout'
                        : 'Resume'}
                    </span>
                  </>
                )}
              </motion.button>

              <button
                type="button"
                onClick={advancePhase}
                disabled={phase === 'idle' || phase === 'complete'}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-slate-200 bg-[#0b1120] hover:bg-white/10 border border-white/10 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <SkipForward className="w-4 h-4" aria-hidden="true" />
                <span>Next</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-slate-200 bg-[#0b1120] hover:bg-white/10 border border-white/10 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </motion.div>

          {/* Right: Presets & Custom Countdown Intervals */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 rounded-xl bg-[#162033] border border-white/10 p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Interval Presets &amp; Custom Splits
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Select a coach-calibrated template or dial in your own countdown timing.
              </p>

              {/* Preset Grid */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TIMER_PRESETS.map((preset) => {
                  const selected = activePresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset)}
                      className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#22c55e]/15 border-[#22c55e] text-white'
                          : 'bg-[#0b1120] border-white/10 text-slate-300 hover:border-white/25'
                      }`}
                    >
                      <div className="text-sm font-semibold text-white">
                        {preset.label}
                      </div>
                      <div className="mt-1 font-mono tabular-nums text-xs text-slate-400">
                        {preset.workSec}s work · {preset.restSec}s rest · {preset.rounds} rds
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Custom Steppers */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
                {[
                  {
                    label: 'Work Interval (sec)',
                    value: workSec,
                    unit: 's',
                    onMinus: () => adjustCustomValue(setWorkSec, workSec, -5, 5, 180),
                    onPlus: () => adjustCustomValue(setWorkSec, workSec, 5, 5, 180),
                  },
                  {
                    label: 'Rest Interval (sec)',
                    value: restSec,
                    unit: 's',
                    onMinus: () => adjustCustomValue(setRestSec, restSec, -5, 0, 120),
                    onPlus: () => adjustCustomValue(setRestSec, restSec, 5, 0, 120),
                  },
                  {
                    label: 'Total Rounds',
                    value: rounds,
                    unit: ' rds',
                    onMinus: () => adjustCustomValue(setRounds, rounds, -1, 1, 20),
                    onPlus: () => adjustCustomValue(setRounds, rounds, 1, 1, 20),
                  },
                  {
                    label: 'Prep Countdown (sec)',
                    value: prepSec,
                    unit: 's',
                    onMinus: () => adjustCustomValue(setPrepSec, prepSec, -1, 0, 15),
                    onPlus: () => adjustCustomValue(setPrepSec, prepSec, 1, 0, 15),
                  },
                ].map((ctrl) => (
                  <div
                    key={ctrl.label}
                    className="p-3.5 rounded-lg bg-[#0b1120] border border-white/10 flex items-center justify-between gap-3"
                  >
                    <div>
                      <span className="block text-xs text-slate-400">
                        {ctrl.label}
                      </span>
                      <span className="mt-0.5 block font-mono tabular-nums text-lg font-semibold text-white">
                        {ctrl.value}
                        {ctrl.unit}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={ctrl.onMinus}
                        disabled={isRunning}
                        aria-label={`Decrease ${ctrl.label}`}
                        className="p-2 rounded-md bg-white/5 hover:bg-white/15 border border-white/10 text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={ctrl.onPlus}
                        disabled={isRunning}
                        aria-label={`Increase ${ctrl.label}`}
                        className="p-2 rounded-md bg-white/5 hover:bg-white/15 border border-white/10 text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Audio cue test & summary bar */}
            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-slate-400">
                Audio cues fire at <span className="text-slate-200">3-2-1 countdown</span>,{' '}
                <span className="text-[#22c55e]">Work start</span>, and{' '}
                <span className="text-sky-400">Rest transition</span>.
              </div>
              <button
                type="button"
                onClick={() => {
                  ensureAudioContext();
                  playCue('work');
                }}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Test Audio Cue
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Optional Docked Mini-Timer when user pins it or has an active running workout */}
      <AnimatePresence>
        {(dockedMini || isRunning) && (
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Active Interval Mini Timer"
            className="fixed bottom-4 right-4 z-40 rounded-xl bg-[#0b1120]/95 backdrop-blur-md border border-[#22c55e]/45 shadow-[0_12px_36px_rgba(0,0,0,0.6)] px-4 py-3 flex items-center gap-4"
          >
            <div>
              <div className={`text-[11px] font-semibold ${phaseMeta.color}`}>
                {phaseMeta.label} · Rd {Math.min(currentRound, rounds)}/{rounds}
              </div>
              <div className="font-mono tabular-nums text-2xl font-semibold text-white">
                {formatSeconds(secondsLeft)}
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleStartPause}
                aria-label={isRunning ? 'Pause timer' : 'Start timer'}
                className="p-2 rounded-lg bg-[#22c55e] text-[#052e16] hover:bg-[#4ade80] transition-colors cursor-pointer"
              >
                {isRunning ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset timer"
                className="p-2 rounded-lg bg-white/10 text-slate-200 hover:bg-white/20 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </section>
  );
}
