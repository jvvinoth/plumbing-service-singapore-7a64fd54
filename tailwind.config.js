/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF6B35',
          dark: '#E55A28',
        },
        secondary: {
          DEFAULT: '#004E89',
        },
        accent: {
          DEFAULT: '#00D9FF',
          dark: '#00C4E6',
        },
        background: '#0A0E27',
        surface: '#1A1F3A',
        text: {
          DEFAULT: '#FFFFFF',
          muted: '#94A3B8',
        },
        border: '#2D3548',
        success: '#10B981',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
