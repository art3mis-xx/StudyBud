import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      backdropBlur: {
        xs: "2px",
      },
      animation: {
        "bar-dance": "barDance 1s ease-in-out infinite",
        "float-up": "floatUp 2s ease-out forwards",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        "sway": "sway 6s ease-in-out infinite",
        "particle-drift": "particleDrift 8s linear infinite",
        "rain-fall": "rainFall 0.8s linear infinite",
        "snow-fall": "snowFall 4s linear infinite",
        "wind-blow": "windBlow 3s ease-in-out infinite",
        "petal-drift": "petalDrift 5s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        barDance: {
          "0%, 100%": { transform: "scaleY(0.3)" },
          "50%": { transform: "scaleY(1)" },
        },
        floatUp: {
          "0%": { opacity: "1", transform: "translateY(0) scale(1)" },
          "100%": { opacity: "0", transform: "translateY(-60px) scale(1.4)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(139,92,246,0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(139,92,246,0.6)" },
        },
        sway: {
          "0%, 100%": { transform: "rotate(-2deg)" },
          "50%": { transform: "rotate(2deg)" },
        },
        particleDrift: {
          "0%": { transform: "translateY(100vh) translateX(0)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(-100px) translateX(60px)", opacity: "0" },
        },
        rainFall: {
          "0%": { transform: "translateY(-10px)", opacity: "0.6" },
          "100%": { transform: "translateY(100vh)", opacity: "0.2" },
        },
        snowFall: {
          "0%": { transform: "translateY(-10px) rotate(0deg)", opacity: "0.8" },
          "100%": { transform: "translateY(100vh) rotate(360deg)", opacity: "0.2" },
        },
        windBlow: {
          "0%, 100%": { transform: "translateX(0) scaleX(1)", opacity: "0.15" },
          "50%": { transform: "translateX(30px) scaleX(1.2)", opacity: "0.3" },
        },
        petalDrift: {
          "0%": { transform: "translateY(-20px) translateX(0) rotate(0deg)", opacity: "0.9" },
          "100%": { transform: "translateY(100vh) translateX(80px) rotate(540deg)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
