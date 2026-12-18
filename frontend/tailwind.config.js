/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        night: {
          950: '#070B14',
          900: '#0B1120',
          850: '#0F172A',
          800: '#161F38',
          750: '#1A2544',
          700: '#223055',
          600: '#314373',
          card: '#111A2E',
          cardBorder: '#1F2E4D',
          glow: '#38BDF8',
        },
        cream: {
          50: '#FDFCF7',
          100: '#FBF8EE',
          200: '#F5EEDC',
          300: '#EDE0C4',
        },
        sage: {
          50: '#F4F7F4',
          100: '#E5EDE5',
          200: '#C9DBC9',
          300: '#A6C2A6',
          500: '#688B68',
          700: '#435E43',
        },
        lavender: {
          50: '#F7F5FC',
          100: '#EFEBF9',
          200: '#DFD7F2',
          300: '#C9BCE7',
          500: '#957DC9',
          700: '#624B94',
        },
        ocean: {
          50: '#F0F8FA',
          100: '#E0F1F5',
          200: '#BFE3EB',
          400: '#69B8CC',
          500: '#3D9DB5',
          800: '#1D4D59',
        },
        peach: {
          50: '#FFF7F2',
          100: '#FFEFE5',
          200: '#FEDCC9',
          300: '#FDBFA3',
          400: '#FA9A72',
          500: '#F37946',
        },
        mellow: {
          fur: '#B57C48',
          furDark: '#8F5C30',
          furLight: '#D09A64',
          belly: '#FCECD2',
          blush: '#FFB2B2',
          nose: '#42281D',
          eye: '#2D1B13'
        }
      },
      fontFamily: {
        sans: ['"Quicksand"', '"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Quicksand"', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(140, 110, 90, 0.08), 0 2px 6px -1px rgba(140, 110, 90, 0.04)',
        'soft-lg': '0 10px 30px -3px rgba(140, 110, 90, 0.1), 0 4px 12px -2px rgba(140, 110, 90, 0.05)',
        'soft-xl': '0 20px 40px -4px rgba(140, 110, 90, 0.12), 0 8px 16px -4px rgba(140, 110, 90, 0.06)',
        'inner-soft': 'inset 0 2px 6px 0 rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
};
