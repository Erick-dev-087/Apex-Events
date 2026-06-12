import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      colors: {
        surface: "#fff8f7",
        "surface-dim": "#f1d3d0",
        "surface-bright": "#fff8f7",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#fff0ef",
        "surface-container": "#ffe9e7",
        "surface-container-high": "#ffe2de",
        "surface-container-highest": "#f9dcd9",
        "on-surface": "#271816",
        "on-surface-variant": "#5b403d",
        "inverse-surface": "#3e2c2a",
        "inverse-on-surface": "#ffedeb",
        outline: "#8f6f6c",
        "outline-variant": "#e4beba",
        "surface-tint": "#ba1a20",
        primary: "#af101a",
        "on-primary": "#ffffff",
        "primary-container": "#d32f2f",
        "on-primary-container": "#fff2f0",
        secondary: "#8b5000",
        "secondary-container": "#f89300",
        tertiary: "#2a614e",
        background: "#F8F7F2",
        "on-background": "#271816",
        "surface-variant": "#f9dcd9",
        "culinary-red": "#B71C1C",
        "vibrant-orange": "#FF9100",
        "fresh-mint": "#2E7D32",
        "paper-white": "#FFFFFF",
        "bone-white": "#F8F7F2",
      },
      borderRadius: {
        sm: "0.25rem",
        DEFAULT: "0.5rem",
        md: "0.75rem",
        lg: "0.5rem",
        xl: "1rem",
        "2xl": "1rem",
        full: "9999px",
      },
      spacing: {
        unit: "8px",
        gutter: "24px",
        "margin-mobile": "16px",
        "margin-desktop": "64px",
        "max-width": "1280px",
      },
      fontFamily: {
        display: ["var(--font-plus-jakarta)", "sans-serif"],
        headline: ["var(--font-plus-jakarta)", "sans-serif"],
        body: ["var(--font-nunito)", "sans-serif"],
        label: ["var(--font-nunito)", "sans-serif"],
      },
      fontSize: {
        "display-lg": [
          "72px",
          { lineHeight: "80px", letterSpacing: "-0.04em", fontWeight: "800" },
        ],
        "headline-lg": [
          "48px",
          { lineHeight: "56px", letterSpacing: "-0.02em", fontWeight: "700" },
        ],
        "headline-md": ["32px", { lineHeight: "40px", fontWeight: "700" }],
        "body-lg": ["20px", { lineHeight: "32px", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "label-bold": ["14px", { lineHeight: "20px", fontWeight: "700" }],
      },
      boxShadow: {
        "flat-plus": "0 20px 40px -15px rgba(175, 16, 26, 0.1)",
        "red-glow": "0 20px 40px -15px rgba(183, 28, 28, 0.18)",
      },
      maxWidth: {
        layout: "1280px",
      },
    },
  },
};

export default config;
