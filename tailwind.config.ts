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
        /* Desert Soul palette. Names kept stable so existing utilities follow the new identity. */
        brand: {
          50: '#EFF3F4',
          100: '#DCE5E8',
          200: '#A9BEC7',
          300: '#5B7C8C',
          400: '#2F5C71',
          500: '#1D4459',
          600: '#123449',
          700: '#063D40',
          800: '#053436',
          900: '#042A2C',
          950: '#031F21',
        },
        sunset: {
          100: '#FBF3E2',
          300: '#F8EACA',
          500: '#F4DCAE',
          700: '#D8BC85',
        },
        gold: '#F4DCAE',
        petrol: '#063D40',
        ivory: '#FCF9F1',
        sand: {
          50: '#FAF3E9',
          100: '#F1E4D1',
          200: '#E5D3B8',
          300: '#D3BC99',
        },
        lagoon: {
          100: '#DCEDED',
          500: '#00888B',
          600: '#006D70',
          700: '#00585B',
        },
        paper: '#FCF9F1',
        cream: '#FCF9F1',
        ink: '#063D40',
        stone: '#405461',
        line: '#E3D6C2',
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
        body: ['17px', { lineHeight: '26px' }],
        small: ['14px', { lineHeight: '22px' }],
        label: ['13px', { lineHeight: '18px', letterSpacing: '0.04em' }],
        overline: ['11.5px', { lineHeight: '16px', letterSpacing: '0.18em' }],
      },
      borderRadius: {
        chip: '6px',
        control: '10px',
        card: '12px',
        pill: '999px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(18, 32, 31, 0.06)',
        lift: '0 14px 30px -20px rgba(18, 32, 31, 0.42)',
        sticky: '0 18px 40px -28px rgba(18, 32, 31, 0.45)',
      },
      /* One duration per job: micro feedback, hover, enter, image. */
      transitionDuration: {
        micro: '120ms',
        hover: '180ms',
        enter: '280ms',
        image: '600ms',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
        exit: 'cubic-bezier(0.4, 0, 1, 1)',
      },
      maxWidth: {
        container: '1200px',
        measure: '68ch',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 48s linear infinite',
      },
      height: { header: '76px' },
    },
  },
  plugins: [],
};

export default config;
