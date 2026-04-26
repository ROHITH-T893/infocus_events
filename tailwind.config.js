/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#131313",
        surface: "#0a0a0a",
        "on-surface": "#e5e2e1",
        "on-surface-variant": "#d0c5af",
        primary: "#d4af37",
        outline: "#2c2c2c",
        "outline-variant": "#4d4635",
      },
      fontFamily: {
        serif: ["var(--font-noto-serif)", "serif"],
        sans: ["var(--font-manrope)", "sans-serif"],
      },
      spacing: {
        "section-padding": "120px",
        "container-max": "1440px",
        gutter: "32px",
      },
    },
  },
  plugins: [],
};
