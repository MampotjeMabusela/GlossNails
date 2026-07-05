import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "var(--color-cream)",
        "blush-pink": "var(--color-blush-pink)",
        "mocha-brown": "var(--color-mocha-brown)",
        "deep-brown": "var(--color-deep-brown)",
        "rose-red": "var(--color-rose-red)",
        "charcoal-ink": "var(--color-charcoal-ink)",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        arch: "50% 50% 0 0 / 20% 20% 0 0",
        "arch-lg": "50% 50% 0 0 / 25% 25% 0 0",
        pill: "9999px",
      },
      boxShadow: {
        soft: "0 4px 20px rgba(62, 42, 30, 0.08)",
        "soft-lg": "0 8px 32px rgba(62, 42, 30, 0.12)",
        pill: "0 4px 14px rgba(107, 66, 38, 0.25)",
      },
      letterSpacing: {
        wordmark: "0.35em",
        wide: "0.15em",
      },
    },
  },
  plugins: [],
};

export default config;
