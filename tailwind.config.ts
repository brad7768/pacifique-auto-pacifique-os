import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { 950: '#050E24', 900: '#09183A', 800: '#0D2055', 700: '#16306E' },
        red: { DEFAULT: '#D91A2A', hover: '#C01523' },
        blue: { DEFAULT: '#1F6FEB', soft: '#E8F0FD' },
        ink: { DEFAULT: '#0B1A33', 2: '#475569', 3: '#64748B' },
        line: '#E2E8F0',
        paper: '#F6F8FB',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Inter Tight Variable"', 'Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '1240px' },
      boxShadow: {
        soft: '0 1px 2px rgba(9,24,58,.04), 0 8px 24px -12px rgba(9,24,58,.12)',
        lift: '0 2px 4px rgba(9,24,58,.04), 0 24px 48px -20px rgba(9,24,58,.25)',
      },
      transitionTimingFunction: { out: 'cubic-bezier(.22,1,.36,1)' },
    },
  },
  plugins: [],
};
export default config;
