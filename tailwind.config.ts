import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#040711",
        obsidian: "#080c18",
        graphite: "#101827",
        pearl: "#f4f8ff",
        cyan: "#67e8f9",
        mint: "#b6f36d",
        iris: "#a78bfa",
        champagne: "#f6dca7"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        halo: "0 0 80px rgba(103, 232, 249, 0.18)",
        panel: "0 28px 90px rgba(0, 0, 0, 0.45)",
        glow: "0 18px 60px rgba(103, 232, 249, 0.22)"
      },
      keyframes: {
        shimmer: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(120%)" }
        },
        orbit: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" }
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        }
      },
      animation: {
        shimmer: "shimmer 2.6s ease-in-out infinite",
        orbit: "orbit 18s linear infinite",
        marquee: "marquee 24s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
