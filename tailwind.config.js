/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#080F1D',
          secondary: '#101B2D',
          blue: '#147BFF',
          glow: '#32A8FF',
          muted: '#A7B2C3',
          white: '#FFFFFF',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'tech': '0 0 35px -5px rgba(20, 123, 255, 0.25)',
        'tech-lg': '0 0 50px -10px rgba(50, 168, 255, 0.35)',
        'card': '0 10px 30px -10px rgba(4, 9, 20, 0.7)',
      },
      backgroundImage: {
        'tech-radial': 'radial-gradient(circle at 50% 0%, rgba(20, 123, 255, 0.16) 0%, rgba(8, 15, 29, 0) 70%)',
        'card-gradient': 'linear-gradient(145deg, rgba(16, 27, 45, 0.85) 0%, rgba(8, 15, 29, 0.95) 100%)',
      }
    },
  },
  plugins: [],
}
