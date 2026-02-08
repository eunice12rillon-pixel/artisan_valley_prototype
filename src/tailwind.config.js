module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#8B4513", // Earthy brown for Artisan Alley
        secondary: "#228B22", // Forest green
        accent: "#FFD700", // Gold for highlights
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"], // Artistic font
      },
    },
  },
  plugins: [require("daisyui")],
};
