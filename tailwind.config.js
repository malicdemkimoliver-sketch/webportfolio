/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          950: '#0a0e17',
          900: '#0d1220',
          800: '#131a2b',
          700: '#1b2438',
        },
        accent: {
          400: '#60a5fa',
          500: '#3b82f6',
          violet: '#8b5cf6',
          cyan: '#22d3ee',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(59,130,246,0.35)',
      },
    },
  },
  plugins: [],
}
