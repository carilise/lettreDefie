import type { Config } from "tailwindcss";

const config: Config = {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            colors: {
                orange: '#f97415',         // couleur principale
                dark: '#19101c',           // fond sombre
                grayish: '#b4b2b5',        // gris doux
                blackish: '#110b14',       // noir profond
                blue: '#0898e2',           // bleu vif
                light: '#fafafa',          // fond clair
            },
        },
    },
    plugins: [],
}

export default config;