/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0A0A0F',
        card: '#11131A',
        primary: {
          DEFAULT: '#4F7CFF',
          light: '#7094ff'
        },
        secondary: '#7B5CFF',
        warning: {
          orange: '#FFB020'
        },
        danger: {
          red: '#FF4D4D'
        },
        success: {
          green: '#10b981'
        },
        text: {
          main: '#E6E8EE',
          muted: '#94a3b8'
        },
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'sans-serif'],
      },
      animation: {
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(15px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}

