import type { Config } from 'tailwindcss'

const config: Config = {
  // Only apply hover styles on devices that can really hover (mouse/trackpad).
  // Stops "sticky" hover states after a tap on phones and tablets.
  future: { hoverOnlyWhenSupported: true },
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // Same names as the Figma variables ("Mimi Care / Colour").
      colors: {
        plum: { DEFAULT: '#2B1B2E', 900: '#2B1B2E', 700: '#4A3550', 500: '#6E5A70' },
        clay: { DEFAULT: '#D7745A', 500: '#D7745A', 700: '#A84B33', 100: '#F6DED4' },
        butter: { DEFAULT: '#F3D27A', 400: '#F3D27A', 100: '#FBEFC9' },
        mist: { DEFAULT: '#B7CCD8', 300: '#B7CCD8', 100: '#E4EDF2' },
        oat: { DEFAULT: '#F8F2E9', 50: '#F8F2E9', 200: '#EFE5D6' },
        line: '#E6D9C6',
      },
      fontFamily: {
        display: ['var(--font-bricolage)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-figtree)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '1320px',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
