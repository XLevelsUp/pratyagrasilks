import type { Config } from "tailwindcss";

// Colours and fonts come from the shared preset
const config: Config = {
    presets: [require("@kandangi/config/tailwind-preset")],
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        // Real path, not node_modules — Tailwind doesn't follow pnpm symlinks
        "../../packages/ui/src/**/*.{js,ts,jsx,tsx}",
    ],
};

export default config;
