import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./content/**/*.{mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia"]
      },
      colors: {
        sand: {
          50: "#f9f7f3",
          100: "#f2efe9",
          200: "#e6e0d6",
          300: "#d3c9bb",
          600: "#9c8f7a",
          900: "#3b2f2f"
        },
        brand: {
          50: "#ecfeff",
          100: "#cffafe",
          200: "#a5f3fc",
          300: "#67e8f9",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
          900: "#164e63"
        }
      },
      boxShadow: {
        soft: "0 20px 40px -30px rgba(15, 23, 42, 0.45)"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out"
      },
      backgroundImage: {
        "hero-glow": "radial-gradient(ellipse at top, rgba(6, 182, 212, 0.18), transparent 60%)"
      }
    }
  },
  plugins: [require("@tailwindcss/typography")]
};

export default config;
