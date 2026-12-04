/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['"Space Grotesk"', '"IBM Plex Sans"', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.02em',
        normal: '0',
        wide: '0.04em',
        wider: '0.08em',
        widest: '0.12em',
      },
      maxWidth: {
        '8xl': '88rem',
      }
    },
  },
  plugins: [
    require("daisyui"),
  ],
  daisyui: {
    themes: [
      {
        graphite: {
          "color-scheme": "dark",
          "primary": "#e89b5a",
          "primary-content": "#14110f",
          "secondary": "#e89b5a",
          "secondary-content": "#14110f",
          "accent": "#d4b483",
          "accent-content": "#14110f",
          "neutral": "#282c34",
          "neutral-content": "#e2e5ea",
          "base-100": "#121417",
          "base-200": "#181b20",
          "base-300": "#0e1013",
          "base-content": "#e2e5ea",
          "info": "#8fb3c9",
          "success": "#6fc28f",
          "warning": "#e8b85a",
          "error": "#e67373",
        },
        sunset: {
          "color-scheme": "dark",
          "primary": "#ff865b",
          "primary-content": "#170d09",
          "secondary": "#ff865b",
          "secondary-content": "#170d09",
          "accent": "#e8b468",
          "accent-content": "#170d09",
          "neutral": "#25343f",
          "neutral-content": "#d8e2ea",
          "base-100": "#11191f",
          "base-200": "#162028",
          "base-300": "#0c1318",
          "base-content": "#d8e2ea",
          "info": "#7eb6d4",
          "success": "#6fc28f",
          "warning": "#f0b865",
          "error": "#eb7474",
        },
      },
    ],
    base: false, // Don't let DaisyUI override base Tailwind styles
    utils: true,
  },
}
