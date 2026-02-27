/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#60a5fa',      // sky-400 light blue
          500: '#3b82f6',          // sky-500
          600: '#2563eb',          // sky-600 deeper
        },
        accent: {
          DEFAULT: '#ec4899',      // rose-500 soft rose red
          dark: '#db2777',         // rose-600
        },
        gold: {
          light: '#fde047',        // yellow-300 subtle yellow
          DEFAULT: '#fbbf24',      // amber-400 premium touch
        },
        // Optional: softer bg
        background: '#f8fafc',     // slate-50 light
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  //plugins: [require("tailwindcss-animate")],
}