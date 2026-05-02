import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './remotion/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: '#1A3528',
        canopy: '#1E2E20',
        basalt: '#0F1A12',
        leaf: '#3D4A1E',
        sage: '#7A9E7E',
        mist: '#A89070',
        cream: '#EDE5D0',
        parchment: '#F5EFE0',
        ochre: '#B5834A',
        prussian: '#2E5FA3',
        terra: '#C4522A',
        moonstone: '#F5F5F5',
      },
      fontFamily: {
        sans: ['Spathafold', '-apple-system', 'sans-serif'],
        spathafold: ['Spathafold', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
