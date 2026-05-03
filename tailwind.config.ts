import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  darkMode: ["class"],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        // Paleta inspirada na Microsoft Learn com identidade propria.
        brand: {
          DEFAULT: "#0078D4", // azul primario
          dark: "#005A9E",
          light: "#E5F1FB",
        },
        accent: {
          DEFAULT: "#5C2D91", // roxo secundario
          dark: "#43206B",
          light: "#EFE6F7",
        },
        success: {
          DEFAULT: "#107C10",
          dark: "#0B5A0B",
          light: "#E6F4E6",
        },
        warning: {
          DEFAULT: "#A86F00",
          light: "#FFF4E5",
        },
        danger: {
          DEFAULT: "#A4262C",
          light: "#FBEAEA",
        },
        // Neutros acessiveis (todos com contraste adequado sobre branco/preto).
        ink: {
          900: "#0B0F14",
          800: "#1A222C",
          700: "#2B3744",
          600: "#3F4D5C",
          500: "#5A6878",
          400: "#7A8898",
          300: "#A8B2BD",
          200: "#D7DCE2",
          100: "#EDEFF2",
          50: "#F7F8FA",
        },
      },
      fontFamily: {
        sans: [
          "Segoe UI",
          "Inter",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.125rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(11,15,20,0.06), 0 4px 12px rgba(11,15,20,0.04)",
        focus: "0 0 0 3px rgba(0,120,212,0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
