import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#15803D',
        secondary: '#22C55E',
        accent: '#0369A1',
        background: '#F0FDF4',
        foreground: '#14532D',
        muted: '#E8F0F1',
        border: '#BBF7D0',
      },
      fontFamily: {
        rubik: ['Rubik', 'sans-serif'],
        nunito: ['Nunito Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
