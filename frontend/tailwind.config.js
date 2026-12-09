/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        // One family for the whole interface; numerals are tabular where it counts.
        sans: ['"Geist Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ['"Geist Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        display: ['"Geist Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        // Small captions and column heads.
        mono: ['"Geist Mono Variable"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
};
