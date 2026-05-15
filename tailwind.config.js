/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        spark: {
          blue: '#1E74F2',
          gold: '#F5C518',
          green: '#22C55E',
          gray: '#6B7280',
          light: '#F3F4F6',
          dark: '#111827',
          red: '#EF4444',
        }
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        bebas: ['Bebas Neue', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
