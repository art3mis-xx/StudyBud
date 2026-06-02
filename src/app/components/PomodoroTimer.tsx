"use client";
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, SkipForward, Coffee, Brain, Moon } from "lucide-react";
import GlassCard from "./GlassCard";

type Mode = "focus" | "short" | "long";

const MODES: Record<Mode, { label: string; duration: number; color: string; icon: React.ReactNode }> = {
  focus: { label: "Focus", duration: 25 * 60, color: "#a78bfa", icon: <Brain size={12} /> },
  short: { label: "Short Break", duration: 5 * 60, color: "#34d399", icon: <Coffee size={12} /> },
  long: { label: "Long Break", duration: 15 * 60, color: "#fb923c", icon: <Moon size={12} /> },
};

interface PomodoroTimerProps {
  onClose: () => void;
}

export default function PomodoroTimer({ onClose }: PomodoroTimerProps) {
  const [mode, setMode] = useState<Mode>("focus");
  const [timeLeft, setTimeLeft] = useState(MODES.focus.duration);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const cfg = MODES[mode];
  const total = cfg.duration;
  const progress = (total - timeLeft) / total;
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  const minutes = Math.floor(timeLeft / 60).toString().padStart(2, "0");
  const seconds = (timeLeft % 60).toString().padStart(2, "0");

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            setRunning(false);
            if (mode === "focus") setSessions(s => s + 1);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running, mode]);

  const switchMode = (m: Mode) => {
    setMode(m);
    setTimeLeft(MODES[m].duration);
    setRunning(false);
  };

  const reset = () => { setTimeLeft(cfg.duration); setRunning(false); };
  const skip = () => { setTimeLeft(0); setRunning(false); };

  return (
    <motion.div
      initial={{ opacity: 0, x: 60, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 60, scale: 0.95 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <GlassCard className="p-4 w-[220px]" id="pomodoro-timer">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-white font-semibold text-sm">Pomodoro</span>
          <div className="flex items-center gap-1">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-all ${i < sessions % 4 ? "bg-purple-400" : "bg-white/15"}`}
              />
            ))}
          </div>
        </div>

        {/* Mode switcher */}
        <div className="flex gap-1 mb-4 p-1 rounded-xl" style={{ background: "rgba(0,0,0,0.2)" }}>
          {(Object.keys(MODES) as Mode[]).map(m => (
            <motion.button
              key={m}
              onClick={() => switchMode(m)}
              whileTap={{ scale: 0.92 }}
              className={`flex-1 text-[9px] py-1 rounded-lg font-medium transition-all ${
                mode === m ? "text-white" : "text-white/40 hover:text-white/60"
              }`}
              style={mode === m ? { background: MODES[m].color + "30", color: MODES[m].color } : {}}
            >
              {MODES[m].label.split(" ")[0]}
            </motion.button>
          ))}
        </div>

        {/* Circular timer */}
        <div className="flex justify-center mb-4">
          <div className="relative w-32 h-32">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 128 128">
              <circle cx="64" cy="64" r={radius} stroke="rgba(255,255,255,0.08)" strokeWidth="8" fill="none" />
              <circle
                cx="64" cy="64" r={radius}
                stroke={cfg.color}
                strokeWidth="8" fill="none"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="progress-ring-circle"
                style={{ filter: `drop-shadow(0 0 6px ${cfg.color}80)` }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-white font-bold text-2xl tabular-nums" style={{ textShadow: `0 0 20px ${cfg.color}60` }}>
                {minutes}:{seconds}
              </span>
              <div className="flex items-center gap-1 mt-0.5" style={{ color: cfg.color }}>
                {cfg.icon}
                <span className="text-[10px] font-medium">{cfg.label}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-3">
          <motion.button
            onClick={reset}
            whileTap={{ scale: 0.8 }}
            className="w-8 h-8 rounded-full glass flex items-center justify-center text-white/60 hover:text-white"
          >
            <RotateCcw size={13} />
          </motion.button>
          <motion.button
            onClick={() => setRunning(r => !r)}
            whileTap={{ scale: 0.85 }}
            whileHover={{ scale: 1.08 }}
            className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold shadow-lg"
            style={{ background: `linear-gradient(135deg, ${cfg.color}cc, ${cfg.color}88)`, boxShadow: `0 4px 20px ${cfg.color}50` }}
          >
            {running ? <Pause size={18} fill="white" /> : <Play size={18} fill="white" className="ml-0.5" />}
          </motion.button>
          <motion.button
            onClick={skip}
            whileTap={{ scale: 0.8 }}
            className="w-8 h-8 rounded-full glass flex items-center justify-center text-white/60 hover:text-white"
          >
            <SkipForward size={13} />
          </motion.button>
        </div>

        {/* Sessions */}
        <p className="text-center text-[10px] text-white/30 mt-3">
          {sessions} session{sessions !== 1 ? "s" : ""} completed today
        </p>
      </GlassCard>
    </motion.div>
  );
}
