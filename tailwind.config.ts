import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#eff6ff',
                    100: '#dbeafe',
                    200: '#bfdbfe',
                    300: '#93c5fd',
                    400: '#60a5fa',
                    500: '#3b82f6',
                    600: '#2563eb',
                    700: '#1d4ed8',
                    800: '#1e40af',
                    900: '#1e3a8a',
                },
            },
            fontFamily: {
                sans: ['system-ui', '-apple-system', 'sans-serif'],
                serif: ['Georgia', 'serif'],
                mono: ['ui-monospace', 'monospace'],
                dyslexic: ['OpenDyslexic', 'sans-serif'],
            },
        },
    },
    safelist: [
        // Font sizes for RSVP display - must be safelisted for dynamic usage
        'text-3xl',
        'text-5xl',
        'text-7xl',
        'text-8xl',
        // Font families
        'font-sans',
        'font-serif',
        'font-mono',
        'font-dyslexic',
    ],
    plugins: [],
};

export default config;
