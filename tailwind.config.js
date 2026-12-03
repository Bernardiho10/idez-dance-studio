/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#060508',
          900: '#0c0a0f',
          850: '#131018',
          800: '#1c1722',
        },
        champagne: {
          50: '#fdfaf3',
          100: '#f8f0dc',
          200: '#f3d98b',
          300: '#e5c158',
          400: '#d4af37',
          500: '#b88b26',
          600: '#926b1a',
        },
        brand: {
          dark: '#060508',
          darker: '#040306',
          card: '#0e0b12',
          cardBorder: '#231d29',
          red: '#ed1b35',
          crimson: '#e11d38',
          accent: '#fb4d64',
          gold: '#d4af37',
          goldDark: '#b88b26',
          goldLight: '#f3d98b',
          ivory: '#f8f4ee',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        editorial: ['Cormorant Garamond', 'Georgia', 'serif'],
        luxury: ['Cinzel', 'Cormorant Garamond', 'serif'],
        mono: ['JetBrains Mono', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(220%)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        shimmer: 'shimmer 3s ease-in-out infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
