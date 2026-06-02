"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckSquare, Plus, Trash2, Check } from "lucide-react";
import GlassCard from "./GlassCard";

interface Task {
  id: number;
  text: string;
  done: boolean;
}

const INITIAL_TASKS: Task[] = [
  { id: 1, text: "Review Chapter 5 notes", done: false },
  { id: 2, text: "Complete math exercises", done: false },
  { id: 3, text: "Read 20 pages", done: true },
];

interface TaskListProps {
  onClose?: () => void;
}

export default function TaskList({ onClose }: TaskListProps) {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [input, setInput] = useState("");
  const nextId = useRef(100);

  const addTask = useCallback(() => {
    if (!input.trim()) return;
    setTasks(t => [...t, { id: nextId.current++, text: input.trim(), done: false }]);
    setInput("");
  }, [input]);

  const toggle = (id: number) =>
    setTasks(t => t.map(task => task.id === id ? { ...task, done: !task.done } : task));

  const remove = (id: number) =>
    setTasks(t => t.filter(task => task.id !== id));

  const done = tasks.filter(t => t.done).length;

  return (
    <motion.div
      initial={{ opacity: 0, x: 60, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 60, scale: 0.95 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <GlassCard className="p-4 w-[240px]" id="task-list">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <CheckSquare size={14} className="text-green-400" />
            <span className="text-white font-semibold text-sm">Study Tasks</span>
          </div>
          <span className="text-[10px] text-white/40">{done}/{tasks.length}</span>
        </div>

        {/* Progress bar */}
        <div className="w-full h-1 bg-white/10 rounded-full mb-3 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full"
            animate={{ width: tasks.length ? `${(done / tasks.length) * 100}%` : "0%" }}
            transition={{ duration: 0.5 }}
          />
        </div>

        {/* Task list */}
        <div className="task-list space-y-1.5 mb-3">
          <AnimatePresence>
            {tasks.map(task => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10, height: 0 }}
                className="flex items-center gap-2 group"
              >
                <motion.button
                  onClick={() => toggle(task.id)}
                  whileTap={{ scale: 0.8 }}
                  className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 transition-all ${
                    task.done
                      ? "bg-green-400 border-green-400"
                      : "border-white/30 hover:border-white/60"
                  }`}
                >
                  {task.done && <Check size={9} className="text-white" strokeWidth={3} />}
                </motion.button>
                <span
                  className={`text-xs flex-1 transition-all ${
                    task.done ? "text-white/30 line-through" : "text-white/80"
                  }`}
                >
                  {task.text}
                </span>
                <motion.button
                  onClick={() => remove(task.id)}
                  whileTap={{ scale: 0.8 }}
                  className="opacity-0 group-hover:opacity-100 text-red-400/60 hover:text-red-400 transition-all"
                >
                  <Trash2 size={11} />
                </motion.button>
              </motion.div>
            ))}
          </AnimatePresence>
          {tasks.length === 0 && (
            <p className="text-center text-white/20 text-xs py-3">All done! 🎉</p>
          )}
        </div>

        {/* Add task */}
        <div className="flex gap-2">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && addTask()}
            placeholder="Add a task..."
            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-2 py-1.5 text-xs text-white placeholder-white/25 outline-none focus:border-white/30 transition-colors"
          />
          <motion.button
            onClick={addTask}
            whileTap={{ scale: 0.85 }}
            className="w-7 h-7 rounded-lg bg-green-500/20 border border-green-500/30 flex items-center justify-center text-green-400 hover:bg-green-500/30 transition-colors"
          >
            <Plus size={13} />
          </motion.button>
        </div>
      </GlassCard>
    </motion.div>
  );
}
