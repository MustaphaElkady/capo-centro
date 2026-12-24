import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    container: { center: true, padding: '1rem', screens: { '2xl': '1280px' } },
    extend: {
      colors: {
        brand: {
          50: '#EAF4F6',
          100: '#CFE6EA',
          200: '#A3CDD5',
          300: '#71AFBB',
          400: '#3F8F9E',
          500: '#1E7484',
          600: '#0F5C6E',
          700: '#0B4654',
          800: '#08323D',
          900: '#052128',
        },
        sand: {
          50: '#FBF7F1',
          100: '#F5EDE0',
          200: '#EADCC6',
          300: '#DCC7A5',
        },
        amber: {
          400: '#F5B841',
          500: '#E9A020',
          600: '#C9821A',
        },
        whatsapp: '#25D366',
        canvas: '#F8FAFC',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 92, 110, 0.06), 0 8px 24px -12px rgba(15, 92, 110, 0.18)',
        lift: '0 12px 40px -16px rgba(15, 92, 110, 0.35)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'fade-in': 'fade-in 0.5s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
