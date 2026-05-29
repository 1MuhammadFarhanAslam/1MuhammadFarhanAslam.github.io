/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./docs/**/*.{md,mdx}"],
  theme: {
    extend: {},
  },
  plugins: [],
  corePlugins: {
    preflight: false, // Docusaurus handles preflight
  },
  darkMode: ['class', '[data-theme="dark"]'], // Docusaurus dark mode
}
