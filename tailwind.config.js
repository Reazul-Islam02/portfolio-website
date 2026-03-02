/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#4f46e5", // indigo-600
          dark: "#4338ca", // indigo-700
          light: "#818cf8", // indigo-400
        },
        secondary: "#14b8a6", // teal-ish accent
        bgDark: "#020617", // slate-950
        bgSection: "#020617",
        bgCard: "#0b1120", // slate-950-ish card
      },
      boxShadow: {
        soft: "0 10px 40px rgba(0,0,0,0.3)",
        softSm: "0 4px 15px rgba(0,0,0,0.2)",
      },
      keyframes: {
        blink: {
          "0%, 50%": { opacity: "1" },
          "51%, 100%": { opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        bounceY: {
          "0%, 20%, 50%, 80%, 100%": { transform: "translateY(0)" },
          "40%": { transform: "translateY(-10px)" },
          "60%": { transform: "translateY(-5px)" },
        },
        spinSlow: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        imgPulse: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.04)" },
        },
        driftUp: {
          "0%": { transform: "translateY(100vh) translateX(0)", opacity: 0 },
          "20%": { opacity: 0.8 },
          "80%": { opacity: 0.8 },
          "100%": { transform: "translateY(-100px) translateX(40px)", opacity: 0 },
        },
      },
      animation: {
        blink: "blink 1s infinite",
        float: "float 6s ease-in-out infinite",
        bounceY: "bounceY 2s infinite",
        spinSlow: "spinSlow 14s linear infinite",
        "spin-slow": "spinSlow 10s linear infinite",
        imgPulse: "imgPulse 6s ease-in-out infinite",
        "bounce-slow": "bounceY 8s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        drift: "driftUp 20s linear infinite",
      },
      backgroundImage: {
        "gradient-hero": "radial-gradient(circle at top right, rgba(79, 70, 229, 0.32), transparent 60%), radial-gradient(circle at bottom left, rgba(20, 184, 166, 0.28), transparent 60%)",
      },
    },
  },
  plugins: [],
};
