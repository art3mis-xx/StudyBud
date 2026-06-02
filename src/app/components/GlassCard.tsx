"use client";
import { motion } from "framer-motion";
import React from "react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  dark?: boolean;
  id?: string;
}

export default function GlassCard({ children, className = "", onClick, dark = false, id }: GlassCardProps) {
  return (
    <motion.div
      id={id}
      onClick={onClick}
      className={`${dark ? "glass-dark" : "glass"} rounded-2xl ${onClick ? "cursor-pointer" : ""} ${className}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
