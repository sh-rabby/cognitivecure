/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: 'rgb(var(--color-primary) / <alpha-value>)',
          dark: '#4A6B60',
          light: '#769B8E',
          tint: 'rgb(var(--color-soft-tint) / <alpha-value>)',
        },
        cream: {
          DEFAULT: 'rgb(var(--color-cream) / <alpha-value>)',
          warm: '#F3F0EA',
        },
        taupe: {
          DEFAULT: 'rgb(var(--color-taupe) / <alpha-value>)',
          light: '#C4B7A4',
        },
        charcoal: {
          DEFAULT: 'rgb(var(--color-charcoal) / <alpha-value>)',
          muted: '#5A6360',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -15px rgba(45, 51, 49, 0.08)',
        card: '0 4px 24px -6px rgba(45, 51, 49, 0.06)',
        elevated: '0 20px 50px -12px rgba(45, 51, 49, 0.12)',
      },
    },
  },
  plugins: [],
};
