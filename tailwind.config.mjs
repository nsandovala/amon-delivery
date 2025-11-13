/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        amonBg: "#020617",
        amonAccent: "#22c55e",
        amonAccentSoft: "#4ade80",
        amonPink: "#ec4899",
        amonIndigo: "#6366f1",
      },
      boxShadow: {
        "soft-glow": "0 0 50px rgba(34,197,94,0.35)",
      },
      borderRadius: {
        "3xl": "1.75rem",
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(circle at top, rgba(34,197,94,0.18), transparent 55%)",
      },
    },
  },
  plugins: [],
};
