/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#101826',      // primary text, deep navy-black
        deep: '#14304F',     // deep atmosphere blue — hero base
        storm: '#6C5CE0',    // storm violet — gradient mid-tone
        electric: '#43C6E8', // electric sky cyan — primary accent, cool end
        flare: '#FF6B57',    // vivid flare coral — warm end / alerts
        surface: '#F4F7FA',  // cool near-white surface
        mist: '#6B7A8F',     // muted slate — secondary text
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      keyframes: {
        'pulse-slow': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.7' },
        },
      },
      animation: {
        'pulse-slow': 'pulse-slow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
