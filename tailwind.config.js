/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  theme: {
    // Points de rupture "desktop d'abord" : du plus large au plus petit
    screens: {
      desktop: { max: "1300px" },
      laptop: { max: "1100px" },
      small: { max: "1024px" },
      tablet: { max: "900px" },
    },
    extend: {
      fontFamily: {
        sans: ["Nunito Sans", "Arial", "sans-serif"],
      },
      colors: {
        navy:    "#10302A",
        green:   "#44DD8A",   // inchangé (logo)
        neutral: "#F1F7F3",
        soft:    "#D3E6DA",   // nouveau : fond des sections Formations et Avis
      },
    },
  },
  plugins: [],
};