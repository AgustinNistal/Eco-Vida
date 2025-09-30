/** @type {import('tailwindcss').Config} */
module.exports = {
content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
 
    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        boldonse: ['Boldonse', 'sans-serif'],
        chilanka: ['Chilanka', 'cursive'],
        dynapuff: ['DynaPuff', 'cursive'],
        knewave: ['Knewave', 'cursive'],
        pompiere: ['Pompiere', 'cursive'],
        rubikmaps: ['Rubik Maps', 'cursive'],
        vt323: ['VT323', 'monospace'],
      },

    },
  },
  plugins: [],
}

