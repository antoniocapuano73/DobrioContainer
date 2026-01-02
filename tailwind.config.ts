import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                forest: {
                    DEFAULT: '#5E7D36', // Organic / Olive Green from Dobrio.sk
                    dark: '#3F5524',
                    light: '#7FA354'
                },
                sky: {
                    DEFAULT: '#E0F2F1', // Very light mint/sky for backgrounds
                    deep: '#00695C', // Teal accent
                    light: '#F1F8E9' // Light yellowish green
                }
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
        },
    },
    plugins: [],
};
export default config;
