const path = require("path");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    path.join(__dirname, "index.html"),
    path.join(__dirname, "src", "**", "*.{js,jsx}"),
  ],
  theme: {
    extend: {
      colors: {
        header: "#c66b00",
        "tagline-red": "#c41e3a",
        "hero-green": "#66BB6A",
        gold: "#d4a84b",
        "gold-dark": "#b8923f",
      },
      fontFamily: {
        // serif: ["Cormorant Garamond", "Georgia", "serif"],
        // sans: ["Montserrat", "system-ui", "sans-serif"],
        // cinzel: ["Cinzel", "serif"],
        // sans: ["Playfair Display", "serif"],
        // serif: ["Cormorant Garamond", "Georgia", "serif"],
        // montserrat: ["Montserrat", "system-ui", "sans-serif"],
        // playfair: ["Playfair Display", "serif"],
        // cinzel: ["Cinzel", "serif"],
        // sansita: ["Sansita", "sans-serif"],
        sansita: ["Sansita", "sans-serif"], // default tailwind font
        cinzel: ["Cinzel", "serif"],
      },
    },
  },
  plugins: [],
  safelist: [
    "bg-header",
    "bg-tagline-red",
    "bg-gold",
    "text-tagline-red",
    "text-hero-green",
    "text-gold",
  ],
};
