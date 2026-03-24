/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vaporBase: '#0A0A0F',
        vaporPrimary: '#8A2BE2',
        vaporAccent: '#FF2D95',
        vaporSecondary: '#00D4FF',
        vaporText: '#F5F5F7',
        vaporCard: '#1A1A22',
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
