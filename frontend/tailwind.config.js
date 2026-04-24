/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Orbitron'", "monospace"],
        body:    ["'IBM Plex Mono'", "monospace"],
      },
      colors: {
        void:   "#020408",
        panel:  "#060d16",
        card:   "#0a1628",
        border: "#0e2a45",
        cyan:   "#00d4ff",
        blue:   "#0066ff",
        red:    "#ff2244",
        green:  "#00ff88",
        amber:  "#ffaa00",
        muted:  "#3a6080",
      },
      animation: {
        "pulse-slow":  "pulse 3s cubic-bezier(0.4,0,0.6,1) infinite",
        "scan":        "scan 2s linear infinite",
        "flicker":     "flicker 4s linear infinite",
      },
      keyframes: {
        scan: {
          "0%":   { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" }
        },
        flicker: {
          "0%, 95%, 100%": { opacity: "1" },
          "96%":           { opacity: "0.4" },
          "97%":           { opacity: "1" },
          "98%":           { opacity: "0.6" },
        }
      },
      boxShadow: {
        "cyan-glow":  "0 0 20px rgba(0, 212, 255, 0.3), 0 0 40px rgba(0, 212, 255, 0.1)",
        "red-glow":   "0 0 20px rgba(255, 34, 68, 0.4), 0 0 40px rgba(255, 34, 68, 0.15)",
        "green-glow": "0 0 20px rgba(0, 255, 136, 0.3)",
        "card-glow":  "0 4px 24px rgba(0, 102, 255, 0.08), inset 0 1px 0 rgba(0,212,255,0.06)",
      }
    },
  },
  plugins: [],
}
