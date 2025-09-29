// tailwind.config.js
module.exports = {
    darkMode: "class", // <-- WAJIB
    content: [
        "./pages/**/*.{js,jsx}",
        "./components/**/*.{js,jsx}",
        "./providers/**/*.{js,jsx}",
        "./page-components/**/*.{js,jsx}",
    ],
    theme: {
        extend: {},
    },
    plugins: [],
};
