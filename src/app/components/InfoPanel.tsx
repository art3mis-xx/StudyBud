"use client";
import { useEffect, useState } from "react";
import GlassCard from "./GlassCard";
import { Users, BookOpen, Wifi } from "lucide-react";

export default function InfoPanel() {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [ping, setPing] = useState(12);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false }));
      setDate(now.toLocaleDateString("en-US", { month: "short", day: "numeric" }));
    };
    update();
    const iv = setInterval(update, 1000);
    // Simulate ping fluctuation
    const pingIv = setInterval(() => setPing(Math.floor(Math.random() * 20) + 5), 3000);
    return () => { clearInterval(iv); clearInterval(pingIv); };
  }, []);

  return (
    <GlassCard className="px-4 py-3 min-w-[200px]" id="info-panel">
      <div className="flex items-center gap-2 mb-1.5">
        <div className="text-white/90 text-sm font-semibold tabular-nums">{time}</div>
        <div className="w-px h-3 bg-white/20" />
        <div className="text-white/60 text-xs">{date}</div>
        <div className="ml-auto flex items-center gap-1">
          <Wifi size={10} className="text-green-400" />
          <span className="text-[10px] text-white/40">{ping}ms</span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <Users size={11} className="text-purple-400" />
          <span className="text-[11px] text-white/60">Room: <span className="text-white font-medium">15</span></span>
        </div>
        <div className="w-px h-3 bg-white/20" />
        <div className="flex items-center gap-1.5">
          <BookOpen size={11} className="text-blue-400" />
          <span className="text-[11px] text-white/60">Studying: <span className="text-white font-medium">21</span></span>
        </div>
      </div>
    </GlassCard>
  );
}
