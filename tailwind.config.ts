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
                background: "var(--background)",
                foreground: "var(--foreground)",
                skillet: {
                    dark: "#0D0D0D",
                    charcoal: "#1A1A1A",
                    gold: "#FFC107",
                    "gold-bright": "#FFD54F",
                    "gold-dim": "#C79100",
                    red: "#D32F2F",
                    text: "#F5F5F5",
                    muted: "#9E9E9E",
                },
            },
            fontFamily: {
                sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'subtle-glow': 'radial-gradient(ellipse at center, rgba(255, 193, 7, 0.08) 0%, rgba(13, 13, 13, 0) 60%)',
                'ambient-gradient': 'linear-gradient(135deg, rgba(255, 193, 7, 0.03) 0%, transparent 50%, rgba(211, 47, 47, 0.02) 100%)',
            },
            animation: {
                'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
                'subtle-float': 'subtle-float 6s ease-in-out infinite',
                'shimmer': 'shimmer 3s linear infinite',
                'gradient-shift': 'gradient-shift 15s ease infinite',
                'status-pulse': 'status-pulse 2s ease-in-out infinite',
                'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
            },
            screens: {
                'uhd': '3840px', // 4K displays
                'tv': '1920px', // Standard HD TV
            },
            spacing: {
                'safe': 'var(--safe-area)',
            },
        },
    },
    plugins: [],
};

export default config;
