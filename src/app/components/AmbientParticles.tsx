"use client";
import { useMemo } from "react";
import { motion } from "framer-motion";

type ViewType = "tokyo-night" | "fantasia-sunset" | "rainy-forest" | "snowy-peaks" | "desert-oasis" | "cherry-blossom";

interface AmbientParticlesProps {
  view: string;
}

function RainEffect() {
  const drops = useMemo(() => Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    height: `${Math.random() * 60 + 40}px`,
    delay: `${Math.random() * 0.8}s`,
    duration: `${Math.random() * 0.3 + 0.6}s`,
    opacity: Math.random() * 0.4 + 0.1,
  })), []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {drops.map(drop => (
        <div
          key={drop.id}
          className="raindrop absolute"
          style={{
            left: drop.left,
            height: drop.height,
            opacity: drop.opacity,
            animationDuration: drop.duration,
            animationDelay: drop.delay,
          }}
        />
      ))}
    </div>
  );
}

function SnowEffect() {
  const flakes = useMemo(() => Array.from({ length: 35 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 5}s`,
    duration: `${Math.random() * 3 + 4}s`,
    size: Math.random() * 8 + 6,
    char: ["❄", "✦", "·", "∗"][Math.floor(Math.random() * 4)],
  })), []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {flakes.map(f => (
        <div
          key={f.id}
          className="snowflake absolute"
          style={{
            left: f.left,
            fontSize: `${f.size}px`,
            animationDuration: f.duration,
            animationDelay: f.delay,
          }}
        >
          {f.char}
        </div>
      ))}
    </div>
  );
}

function WindEffect() {
  const streaks = useMemo(() => Array.from({ length: 12 }, (_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    width: `${Math.random() * 200 + 100}px`,
    delay: `${Math.random() * 3}s`,
    duration: `${Math.random() * 1.5 + 2}s`,
  })), []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {streaks.map(s => (
        <div
          key={s.id}
          className="wind-streak absolute"
          style={{
            top: s.top,
            width: s.width,
            animationDuration: s.duration,
            animationDelay: s.delay,
          }}
        />
      ))}
    </div>
  );
}

function PetalEffect() {
  const petals = useMemo(() => Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 5}s`,
    duration: `${Math.random() * 3 + 5}s`,
    rotation: Math.random() * 360,
  })), []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {petals.map(p => (
        <div
          key={p.id}
          className="petal absolute"
          style={{
            left: p.left,
            animationDuration: p.duration,
            animationDelay: p.delay,
            transform: `rotate(${p.rotation}deg)`,
          }}
        />
      ))}
    </div>
  );
}

function FloatingParticles() {
  const particles = useMemo(() => Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 3 + 1,
    delay: `${Math.random() * 8}s`,
    duration: `${Math.random() * 4 + 8}s`,
    color: ["rgba(139,92,246,0.6)", "rgba(236,72,153,0.5)", "rgba(96,165,250,0.5)", "rgba(52,211,153,0.4)"][Math.floor(Math.random() * 4)],
  })), []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map(p => (
        <div
          key={p.id}
          className="particle absolute"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            animationName: "particleDrift",
            animationDuration: p.duration,
            animationDelay: p.delay,
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
          }}
        />
      ))}
    </div>
  );
}

function SandEffect() {
  const grains = useMemo(() => Array.from({ length: 25 }, (_, i) => ({
    id: i,
    top: `${60 + Math.random() * 40}%`,
    width: `${Math.random() * 150 + 50}px`,
    delay: `${Math.random() * 3}s`,
    duration: `${Math.random() * 2 + 2}s`,
    opacity: Math.random() * 0.3 + 0.05,
  })), []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {grains.map(g => (
        <div
          key={g.id}
          className="wind-streak absolute"
          style={{
            top: g.top,
            width: g.width,
            opacity: g.opacity,
            background: "linear-gradient(to right, transparent, rgba(251,191,36,0.4), transparent)",
            animationDuration: g.duration,
            animationDelay: g.delay,
          }}
        />
      ))}
    </div>
  );
}

export default function AmbientParticles({ view }: AmbientParticlesProps) {
  return (
    <>
      {/* Always-on: floating ambient particles for vibe */}
      <FloatingParticles />

      {/* View-specific effects */}
      {view === "rainy-forest" && <RainEffect />}
      {view === "snowy-peaks" && <SnowEffect />}
      {(view === "tokyo-night" || view === "fantasia-sunset") && <WindEffect />}
      {view === "cherry-blossom" && <PetalEffect />}
      {view === "desert-oasis" && <SandEffect />}

      {/* Lamp warm glow */}
      <div
        className="lamp-glow"
        style={{
          width: "300px",
          height: "300px",
          bottom: "15%",
          right: "30%",
          pointerEvents: "none",
        }}
      />
    </>
  );
}
