import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Open Sans', 'sans-serif'],
        marcellus: ['Marcellus SC', 'serif'],
      },
      backgroundImage: {
        'subscribe-gradient': 'linear-gradient(90deg, #A2913E 8%, #D7C590 27%, #A2913E 61%, #D7C58F 100%)',
      },
      
    },
  },
  plugins: [],
};
export default config;
