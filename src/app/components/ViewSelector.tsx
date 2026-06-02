"use client";
import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import GlassCard from "./GlassCard";

export const VIEWS = [
  { id: "tokyo-night", label: "Tokyo Night", src: "/views/tokyo-night.jpg", thumb: "/views/tokyo-night.jpg" },
  { id: "fantasia-sunset", label: "Fantasia Sunset", src: "/views/fantasia-sunset.png", thumb: "/views/fantasia-sunset.png" },
  { id: "rainy-forest", label: "Rainy Forest", src: "/views/rainy-forest.png", thumb: "/views/rainy-forest.png" },
  { id: "snowy-peaks", label: "Snowy Peaks", src: "/views/snowy-peaks.png", thumb: "/views/snowy-peaks.png" },
  { id: "desert-oasis", label: "Desert Oasis", src: "/views/desert-oasis.png", thumb: "/views/desert-oasis.png" },
  { id: "cherry-blossom", label: "Cherry Blossom", src: "/views/cherry-blossom.png", thumb: "/views/cherry-blossom.png" },
];

interface ViewSelectorProps {
  activeView: string;
  onViewChange: (id: string) => void;
}

export default function ViewSelector({ activeView, onViewChange }: ViewSelectorProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const active = VIEWS.find(v => v.id === activeView) || VIEWS[0];

  const scroll = (dir: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 120, behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col items-center gap-2" id="view-selector">
      <div className="flex items-center gap-2">
        <motion.button
          onClick={() => scroll(-1)}
          whileTap={{ scale: 0.85 }}
          className="glass w-7 h-7 rounded-full flex items-center justify-center text-white/70 hover:text-white flex-shrink-0"
        >
          <ChevronLeft size={14} />
        </motion.button>

        <GlassCard className="px-3 py-2" dark>
          <div ref={scrollRef} className="view-scroll flex gap-2 overflow-x-auto" style={{ maxWidth: "420px" }}>
            {VIEWS.map((view) => (
              <motion.button
                key={view.id}
                onClick={() => onViewChange(view.id)}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex-shrink-0 flex flex-col items-center gap-1 group"
              >
                <div
                  className={`relative w-16 h-11 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                    activeView === view.id
                      ? "border-purple-400 shadow-[0_0_12px_rgba(139,92,246,0.6)]"
                      : "border-white/10 hover:border-white/30"
                  }`}
                >
                  <img
                    src={view.thumb}
                    alt={view.label}
                    className="w-full h-full object-cover"
                  />
                  {activeView === view.id && (
                    <motion.div
                      layoutId="activeOverlay"
                      className="absolute inset-0 bg-purple-500/20"
                    />
                  )}
                </div>
                <span className={`text-[9px] font-medium tracking-wide transition-colors ${
                  activeView === view.id ? "text-purple-300" : "text-white/50 group-hover:text-white/70"
                }`}>
                  {view.label}
                </span>
              </motion.button>
            ))}
          </div>
        </GlassCard>

        <motion.button
          onClick={() => scroll(1)}
          whileTap={{ scale: 0.85 }}
          className="glass w-7 h-7 rounded-full flex items-center justify-center text-white/70 hover:text-white flex-shrink-0"
        >
          <ChevronRight size={14} />
        </motion.button>
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={active.label}
          className="text-[11px] text-white/50 font-medium"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          View: <span className="text-white/70">{active.label}</span>
          <span className="text-purple-400/70"> (Time-synced)</span>
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
