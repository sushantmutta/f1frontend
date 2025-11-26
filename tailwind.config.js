/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ferrariRed: "#FF2800",
        ferrariDarkRed: "#cc0000",
        ferrariBlack: "#15151e", // Darker, slightly blueish black
        ferrariGray: "#2b2b3b", // Lighter gray for cards
        ferrariYellow: "#FFF200",
        carbonFiber: "#1a1a1a",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Orbitron', 'sans-serif'],
      },
      boxShadow: {
        'neon': '0 0 5px theme("colors.ferrariRed"), 0 0 20px theme("colors.ferrariRed")',
        'glass': '0 8px 32px 0 rgba( 31, 38, 135, 0.37 )',
      },
      backgroundImage: {
        'carbon-pattern': "url('https://www.transparenttextures.com/patterns/carbon-fibre.png')",
      }
    },
  },
  plugins: [],
}
