/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        apollo: {
          DEFAULT: '#0B3D66',
          light: '#12507F',
          dark: '#082C4A',
        },
        sage: {
          DEFAULT: '#4F8A6D',
          light: '#7CAF92',
          soft: '#E8F2EC',
          dark: '#1F5C38',
        },
        cream: {
          DEFAULT: '#FBF8F1',
          alabaster: '#F5F0E6',
        },
        charcoal: {
          DEFAULT: '#2A2E33',
          soft: '#5B6168',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 4px 24px -4px rgba(11, 61, 102, 0.08)',
        card: '0 8px 30px -8px rgba(11, 61, 102, 0.12)',
      },
    },
  },
  plugins: [],
}
