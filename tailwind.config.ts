import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        "pmba-navy": "#0A192F",
        "pmba-navy-light": "#1E293B",
        "pmba-ice": "#F8FAFC",
        "pmba-ice-dark": "#F1F5F9",
        "pmba-gold": "#FBBF24",
        "pmba-red": "#EF4444"
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      borderRadius: {
        lg: "0.75rem"
      }
    }
  },
  plugins: []
} satisfies Config;
