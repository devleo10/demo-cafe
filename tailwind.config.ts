import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#fdfbf7',
        foreground: '#2d2d2d',
        muted: '#e5e0d8',
        accent: '#ff4d4d',
        border: '#2d2d2d',
        secondary: '#2d5da1',
        'post-it': '#fff9c4',
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'cursive'],
        body: ['var(--font-body)', 'cursive'],
      },
      boxShadow: {
        'hard': '4px 4px 0px 0px #2d2d2d',
        'hard-lg': '8px 8px 0px 0px #2d2d2d',
        'hard-sm': '2px 2px 0px 0px #2d2d2d',
        'hard-subtle': '3px 3px 0px 0px rgba(45, 45, 45, 0.1)',
      },
    },
  },
  plugins: [],
}
export default config

