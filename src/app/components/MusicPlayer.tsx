"use client";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SkipBack, Play, Pause, SkipForward, Radio, Volume2, VolumeX } from "lucide-react";
import GlassCard from "./GlassCard";

const LOFI_STREAM = "https://stream.zeno.fm/f3wvbbqmdg8uv";

const tracks = [
  { title: "Misty Peaks", artist: "Lofi Journeys", art: "/views/tokyo-night.jpg" },
  { title: "Rainy Evening", artist: "Chill Vibes", art: "/views/rainy-forest.png" },
  { title: "Cherry Blossom", artist: "Lofi Dreams", art: "/views/cherry-blossom.png" },
  { title: "Desert Dusk", artist: "Ambient Waves", art: "/views/desert-oasis.png" },
  { title: "Snowy Calm", artist: "Winter Sounds", art: "/views/snowy-peaks.png" },
];

function AudioVisualizer({ isPlaying }: { isPlaying: boolean }) {
  const heights = [40, 70, 50, 90, 35, 60, 80, 45];
  return (
    <div className="flex items-end gap-[3px] h-6">
      {heights.map((h, i) => (
        <div
          key={i}
          className="viz-bar"
          style={{
            height: `${h}%`,
            animationPlayState: isPlaying ? "running" : "paused",
            animationDelay: `${i * 0.1}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIdx, setTrackIdx] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [muted, setMuted] = useState(false);
  const [showVolume, setShowVolume] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const track = tracks[trackIdx];

  const togglePlay = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(LOFI_STREAM);
      audioRef.current.volume = muted ? 0 : volume;
    }
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const changeTrack = (dir: number) => {
    const next = (trackIdx + dir + tracks.length) % tracks.length;
    setTrackIdx(next);
  };

  const toggleMute = () => {
    const newMuted = !muted;
    setMuted(newMuted);
    if (audioRef.current) audioRef.current.volume = newMuted ? 0 : volume;
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = parseFloat(e.target.value);
    setVolume(v);
    if (audioRef.current) audioRef.current.volume = v;
    if (v > 0) setMuted(false);
  };

  return (
    <GlassCard className="p-3 w-[220px]" id="music-player">
      {/* Live Radio Badge */}
      <div className="flex items-center gap-1.5 mb-2">
        <motion.div
          className="w-2 h-2 rounded-full bg-red-400"
          animate={{ opacity: isPlaying ? [1, 0.3, 1] : 1 }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <span className="text-[10px] text-white/50 font-medium uppercase tracking-widest">Lofi Radio</span>
        <Radio size={10} className="text-white/40 ml-auto" />
      </div>

      {/* Album art + track info */}
      <div className="flex gap-2.5 items-center mb-3">
        <AnimatePresence mode="wait">
          <motion.img
            key={track.art}
            src={track.art}
            alt={track.title}
            className="w-14 h-14 rounded-xl object-cover flex-shrink-0 shadow-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          />
        </AnimatePresence>
        <div className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.p
              key={track.title}
              className="text-white font-semibold text-sm truncate"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.25 }}
            >
              {track.title}
            </motion.p>
          </AnimatePresence>
          <p className="text-white/50 text-xs truncate">{track.artist}</p>
          {/* Volume row */}
          <div className="flex items-center gap-1.5 mt-1">
            <motion.button
              onClick={toggleMute}
              whileTap={{ scale: 0.85 }}
              className="text-white/50 hover:text-white/80 transition-colors"
            >
              {muted ? <VolumeX size={12} /> : <Volume2 size={12} />}
            </motion.button>
            <input
              type="range" min={0} max={1} step={0.02}
              value={muted ? 0 : volume}
              onChange={handleVolume}
              className="w-full h-1 accent-purple-400 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mb-3 px-1">
        <motion.button
          onClick={() => changeTrack(-1)}
          whileTap={{ scale: 0.8 }}
          className="text-white/60 hover:text-white transition-colors p-1"
        >
          <SkipBack size={16} fill="currentColor" />
        </motion.button>
        <motion.button
          onClick={togglePlay}
          whileTap={{ scale: 0.85 }}
          whileHover={{ scale: 1.1 }}
          className="w-9 h-9 rounded-full flex items-center justify-center text-white"
          style={{
            background: "linear-gradient(135deg, rgba(139,92,246,0.8), rgba(236,72,153,0.8))",
            boxShadow: "0 4px 15px rgba(139,92,246,0.4)",
          }}
        >
          {isPlaying ? <Pause size={16} fill="white" /> : <Play size={16} fill="white" className="ml-0.5" />}
        </motion.button>
        <motion.button
          onClick={() => changeTrack(1)}
          whileTap={{ scale: 0.8 }}
          className="text-white/60 hover:text-white transition-colors p-1"
        >
          <SkipForward size={16} fill="currentColor" />
        </motion.button>
      </div>

      {/* Visualizer */}
      <AudioVisualizer isPlaying={isPlaying} />
    </GlassCard>
  );
}
