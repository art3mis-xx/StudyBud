"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PetAction {
  id: string;
  emoji: string;
  label: string;
  floatEmoji: string;
}

interface PetButtonGroupProps {
  actions: PetAction[];
  style?: React.CSSProperties;
  id?: string;
}

function FloatingEmoji({ emoji }: { emoji: string }) {
  return (
    <motion.div
      className="absolute text-lg pointer-events-none select-none"
      style={{ top: -10, left: "50%", translateX: "-50%" }}
      initial={{ opacity: 1, y: 0, scale: 0.8 }}
      animate={{ opacity: 0, y: -55, scale: 1.4 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.6, ease: "easeOut" }}
    >
      {emoji}
    </motion.div>
  );
}

function PetActionButton({ action }: { action: PetAction }) {
  const [floating, setFloating] = useState<string[]>([]);

  const handleClick = () => {
    const id = Date.now().toString();
    setFloating(prev => [...prev, id]);
    setTimeout(() => setFloating(prev => prev.filter(f => f !== id)), 1800);
  };

  return (
    <div className="relative">
      <AnimatePresence>
        {floating.map(fid => (
          <FloatingEmoji key={fid} emoji={action.floatEmoji} />
        ))}
      </AnimatePresence>
      <motion.button
        onClick={handleClick}
        whileHover={{ scale: 1.15, y: -3 }}
        whileTap={{ scale: 0.8, rotate: [-5, 5, 0] }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
        className="relative group glass rounded-full p-2 text-sm cursor-pointer has-tooltip"
        style={{ backdropFilter: "blur(10px)" }}
        title={action.label}
        aria-label={action.label}
        id={`pet-btn-${action.id}`}
      >
        <span className="text-base">{action.emoji}</span>
        <span className="tooltip">{action.label}</span>
      </motion.button>
    </div>
  );
}

const CAT_ACTIONS: PetAction[] = [
  { id: "cat-sleep", emoji: "💤", label: "Let it sleep", floatEmoji: "😴" },
  { id: "cat-pet", emoji: "🤚", label: "Pet the cat", floatEmoji: "❤️" },
];

const CANARY_ACTIONS: PetAction[] = [
  { id: "canary-sing", emoji: "🎵", label: "Make it sing", floatEmoji: "🎶" },
  { id: "canary-feed", emoji: "🌾", label: "Feed seeds", floatEmoji: "💛" },
];

const SHIBA_ACTIONS: PetAction[] = [
  { id: "shiba-ball", emoji: "⚽", label: "Throw ball", floatEmoji: "🐾" },
  { id: "shiba-bone", emoji: "🦴", label: "Give bone", floatEmoji: "🥰" },
];

export default function PetInteractions() {
  return (
    <>
      {/* Cat on desk — center-right area */}
      <div
        className="absolute flex flex-col items-center gap-1"
        style={{ bottom: "34%", right: "32%", zIndex: 20 }}
        id="cat-interactions"
      >
        <div className="flex gap-1.5">
          {CAT_ACTIONS.map(a => <PetActionButton key={a.id} action={a} />)}
        </div>
      </div>

      {/* Canary on bookshelf — right side */}
      <div
        className="absolute flex flex-col items-center gap-1"
        style={{ top: "38%", right: "8%", zIndex: 20 }}
        id="canary-interactions"
      >
        <div className="flex gap-1.5">
          {CANARY_ACTIONS.map(a => <PetActionButton key={a.id} action={a} />)}
        </div>
      </div>

      {/* Shiba under desk — bottom left */}
      <div
        className="absolute flex flex-col items-center gap-1"
        style={{ bottom: "14%", left: "28%", zIndex: 20 }}
        id="shiba-interactions"
      >
        <div className="flex gap-1.5">
          {SHIBA_ACTIONS.map(a => <PetActionButton key={a.id} action={a} />)}
        </div>
      </div>
    </>
  );
}
