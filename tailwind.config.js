/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'startup-teal': '#03989e',
                'startup-teal-dark': '#027a7e',
                'startup-text': '#222222',
                'startup-text-light': '#555555',
                'startup-bg': '#f9f9f9',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
    ],
}
