"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NotebookPen, Plus, Trash2 } from "lucide-react";
import GlassCard from "./GlassCard";

interface Note {
  id: number;
  text: string;
  color: string;
}

const COLORS = ["#a78bfa", "#34d399", "#fb923c", "#60a5fa", "#f472b6"];
const STICKY_NOTES_INIT: Note[] = [
  { id: 1, text: "Remember to take breaks! 🧘", color: "#a78bfa" },
  { id: 2, text: "Drink water 💧", color: "#34d399" },
];

export default function StickyNotes() {
  const [notes, setNotes] = useState<Note[]>(STICKY_NOTES_INIT);
  const [input, setInput] = useState("");
  const [colorIdx, setColorIdx] = useState(0);
  const nextId = useRef(10);

  const add = () => {
    if (!input.trim()) return;
    setNotes(n => [...n, { id: nextId.current++, text: input.trim(), color: COLORS[colorIdx] }]);
    setInput("");
    setColorIdx(i => (i + 1) % COLORS.length);
  };

  const remove = (id: number) => setNotes(n => n.filter(note => note.id !== id));

  return (
    <motion.div
      initial={{ opacity: 0, x: 60, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 60, scale: 0.95 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <GlassCard className="p-4 w-[220px]" id="sticky-notes">
        <div className="flex items-center gap-2 mb-3">
          <NotebookPen size={14} className="text-yellow-300" />
          <span className="text-white font-semibold text-sm">Quick Notes</span>
        </div>

        <div className="space-y-2 mb-3 max-h-[160px] overflow-y-auto task-list">
          <AnimatePresence>
            {notes.map(note => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, height: 0 }}
                className="relative rounded-xl p-2.5 group"
                style={{ background: note.color + "22", borderLeft: `3px solid ${note.color}` }}
              >
                <p className="text-xs text-white/80 pr-5">{note.text}</p>
                <motion.button
                  onClick={() => remove(note.id)}
                  whileTap={{ scale: 0.8 }}
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-white/30 hover:text-red-400 transition-all"
                >
                  <Trash2 size={10} />
                </motion.button>
              </motion.div>
            ))}
          </AnimatePresence>
          {notes.length === 0 && <p className="text-center text-white/20 text-xs py-2">No notes yet</p>}
        </div>

        <div className="flex gap-1 mb-2">
          {COLORS.map((c, i) => (
            <button
              key={c}
              onClick={() => setColorIdx(i)}
              className={`w-4 h-4 rounded-full transition-transform ${colorIdx === i ? "scale-125" : ""}`}
              style={{ background: c }}
            />
          ))}
        </div>

        <div className="flex gap-2">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && add()}
            placeholder="Write a note..."
            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-2 py-1.5 text-xs text-white placeholder-white/25 outline-none focus:border-white/30 transition-colors"
          />
          <motion.button onClick={add} whileTap={{ scale: 0.85 }}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-white/80 hover:text-white transition-colors"
            style={{ background: COLORS[colorIdx] + "33", border: `1px solid ${COLORS[colorIdx]}44` }}
          >
            <Plus size={13} />
          </motion.button>
        </div>
      </GlassCard>
    </motion.div>
  );
}
