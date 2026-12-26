import type { Config } from 'tailwindcss';

const tokens = ['ground', 'surface', 'ink', 'ink2', 'line', 'accent', 'act', 'on-act', 'act-soft', 'note', 'on-note', 'note-soft', 'board', 'dot'] as const;

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        body: ['var(--font-body)', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: Object.fromEntries(tokens.map((name) => [name, `var(--${name})`])),
      maxWidth: {
        wrap: '1240px',
      },
    },
  },
  plugins: [],
};

export default config;
