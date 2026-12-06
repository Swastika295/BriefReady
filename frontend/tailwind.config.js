/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFCFA',
          100: '#FAF8F4',
          200: '#F4F0E8',
          300: '#EAE3D5',
        },
        charcoal: {
          700: '#3D3B38',
          800: '#2A2826',
          900: '#1C1B19',
        },
        taupe: {
          400: '#9E8E7E',
          500: '#857463',
          600: '#6E5F50',
          700: '#564A3E',
        },
        status: {
          greenBg: '#EDF5F0',
          greenText: '#2A6344',
          greenBorder: '#C6DFD0',
          amberBg: '#FDF6EA',
          amberText: '#8A5A19',
          amberBorder: '#F0DEC0',
          redBg: '#FBEFEE',
          redText: '#8C3230',
          redBorder: '#ECC8C6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 2px 12px -2px rgba(28, 27, 25, 0.05)',
        elevated: '0 8px 30px -6px rgba(28, 27, 25, 0.08)',
      },
    },
  },
  plugins: [],
};
