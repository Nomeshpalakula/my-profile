// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }

module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#00ff9d', // Neon Green
        dark: '#0a0a0a',
        card: 'rgba(20, 20, 20, 0.6)',
      },
    },
  },
  plugins: [],
};