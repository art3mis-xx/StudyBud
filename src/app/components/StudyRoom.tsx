"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Timer, CheckSquare, StickyNote, BookOpen, Settings, X } from "lucide-react";
import MusicPlayer from "./MusicPlayer";
import ViewSelector, { VIEWS } from "./ViewSelector";
import InfoPanel from "./InfoPanel";
import PomodoroTimer from "./PomodoroTimer";
import TaskList from "./TaskList";
import StickyNotes from "./StickyNotes";
import PetInteractions from "./PetInteractions";
import AmbientParticles from "./AmbientParticles";

type Panel = "pomodoro" | "tasks" | "notes" | null;

const TOOL_BUTTONS = [
  { id: "pomodoro", icon: Timer, label: "Pomodoro", color: "#a78bfa" },
  { id: "tasks", icon: CheckSquare, label: "Tasks", color: "#34d399" },
  { id: "notes", icon: StickyNote, label: "Notes", color: "#fbbf24" },
] as const;

export default function StudyRoom() {
  const [activeView, setActiveView] = useState("tokyo-night");
  const [activePanel, setActivePanel] = useState<Panel>(null);

  const togglePanel = (id: Panel) => {
    setActivePanel(prev => prev === id ? null : id);
  };

  const viewData = VIEWS.find(v => v.id === activeView) || VIEWS[0];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#0a0a14]" id="study-room">
      {/* ── Background Image ── */}
      <AnimatePresence mode="sync">
        <motion.img
          key={activeView}
          src={viewData.src}
          alt={viewData.label}
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          style={{ zIndex: 0 }}
          draggable={false}
        />
      </AnimatePresence>

      {/* ── Vignette overlay for depth ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)",
          zIndex: 1,
        }}
      />

      {/* ── Ambient Particles & Effects ── */}
      <div className="absolute inset-0" style={{ zIndex: 2, pointerEvents: "none" }}>
        <AmbientParticles view={activeView} />
      </div>

      {/* ── Header: Study Circle title ── */}
      <div className="absolute top-0 left-0 right-0 flex justify-center pt-4" style={{ zIndex: 10 }}>
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="glass px-6 py-1.5 rounded-full"
        >
          <span className="text-white/80 text-sm font-medium tracking-[0.2em] uppercase">
            ✦ Study Circle ✦
          </span>
        </motion.div>
      </div>

      {/* ── Music Player (Top Left) ── */}
      <div className="absolute top-5 left-5" style={{ zIndex: 10 }}>
        <MusicPlayer />
      </div>

      {/* ── Tool Buttons (Right Side) ── */}
      <div
        className="absolute right-5 flex flex-col gap-2.5"
        style={{ top: "50%", transform: "translateY(-50%)", zIndex: 10 }}
        id="tool-buttons"
      >
        {TOOL_BUTTONS.map((btn, i) => {
          const Icon = btn.icon;
          const isActive = activePanel === btn.id;
          return (
            <motion.div key={btn.id} className="relative flex items-center" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.1 }}>
              {/* Panel content — floats to the left of button */}
              <AnimatePresence>
                {isActive && (
                  <div className="absolute right-[52px]">
                    {btn.id === "pomodoro" && <PomodoroTimer onClose={() => setActivePanel(null)} />}
                    {btn.id === "tasks" && <TaskList onClose={() => setActivePanel(null)} />}
                    {btn.id === "notes" && <StickyNotes onClose={() => setActivePanel(null)} />}
                  </div>
                )}
              </AnimatePresence>

              {/* The button itself */}
              <motion.button
                id={`tool-btn-${btn.id}`}
                onClick={() => togglePanel(btn.id)}
                whileHover={{ scale: 1.12, x: -3 }}
                whileTap={{ scale: 0.88 }}
                className="relative w-10 h-10 rounded-xl flex items-center justify-center transition-all group has-tooltip"
                style={{
                  background: isActive ? btn.color + "30" : "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(16px)",
                  border: isActive ? `1.5px solid ${btn.color}60` : "1px solid rgba(255,255,255,0.12)",
                  boxShadow: isActive ? `0 0 16px ${btn.color}40` : "0 4px 16px rgba(0,0,0,0.3)",
                }}
              >
                <Icon
                  size={17}
                  style={{ color: isActive ? btn.color : "rgba(255,255,255,0.7)" }}
                />
                {/* Tooltip */}
                <span
                  className="absolute right-[110%] bg-black/70 backdrop-blur text-white text-[10px] px-2 py-1 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  style={{ borderRight: `2px solid ${btn.color}` }}
                >
                  {btn.label}
                </span>
              </motion.button>
            </motion.div>
          );
        })}
      </div>

      {/* ── Pet Interactions ── */}
      <PetInteractions />

      {/* ── View Selector (Bottom Center) ── */}
      <div
        className="absolute bottom-5 left-1/2 -translate-x-1/2"
        style={{ zIndex: 10 }}
        id="view-selector-container"
      >
        <ViewSelector activeView={activeView} onViewChange={setActiveView} />
      </div>

      {/* ── Info Panel (Bottom Right) ── */}
      <div className="absolute bottom-5 right-5" style={{ zIndex: 10 }}>
        <InfoPanel />
      </div>
    </div>
  );
}
