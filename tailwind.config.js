/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#009688",
          hover: "#00796b",
          light: "#4db6ac",
        },
        text: {
          primary: "#000000",
          secondary: "#374151",
        },
        background: {
          DEFAULT: "#ffffff",
          alt: "#f9fafb",
        },
      },
    },
  },
  plugins: [],
};
