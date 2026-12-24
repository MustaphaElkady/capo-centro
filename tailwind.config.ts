import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      container: {
        center: true,
        padding: { DEFAULT: '1.5rem', lg: '2rem' },
        screens: { sm: '1200px', md: '1200px', lg: '1200px', xl: '1200px', '2xl': '1200px' },
      },
      colors: {
        brand: {
          50: '#F2F8F6',
          100: '#DCEDE9',
          200: '#B9DAD5',
          300: '#8FC3BB',
          400: '#4E9C90',
          500: '#2C8478',
          600: '#1A6A61',
          700: '#0F4C46',
          800: '#0B3B37',
          900: '#06302D',
          950: '#04211F',
        },
        sunset: {
          100: '#F7E1D5',
          300: '#E8946F',
          500: '#D2603A',
          700: '#B14A28',
        },
        sand: {
          50: '#FAF6EE',
          100: '#F4EDE0',
          200: '#E9DCC6',
          300: '#D6C4A5',
        },
        paper: '#FBF8F3',
        cream: '#F7F3EA',
        ink: '#12201F',
        stone: '#6F6759',
        line: '#E2D8C7',
        whatsapp: '#25D366',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
      fontSize: {
        'display-xl': ['56px', { lineHeight: '58px', letterSpacing: '-0.022em' }],
        'display-l': ['44px', { lineHeight: '48px', letterSpacing: '-0.020em' }],
        heading: ['34px', { lineHeight: '40px', letterSpacing: '-0.015em' }],
        subheading: ['24px', { lineHeight: '30px', letterSpacing: '-0.010em' }],
        lead: ['19px', { lineHeight: '30px' }],
        body: ['16px', { lineHeight: '26px' }],
        small: ['14px', { lineHeight: '22px' }],
        label: ['13px', { lineHeight: '18px', letterSpacing: '0.04em' }],
        overline: ['11.5px', { lineHeight: '16px', letterSpacing: '0.18em' }],
      },
      borderRadius: {
        chip: '6px',
        control: '10px',
        card: '18px',
        pill: '999px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(18, 32, 31, 0.06)',
        sticky: '0 18px 40px -28px rgba(18, 32, 31, 0.45)',
      },
      maxWidth: { container: '1200px' },
      height: { header: '76px' },
    },
  },
  plugins: [],
};

export default config;
