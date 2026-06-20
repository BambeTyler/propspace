/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Grounded, architectural palette: deep ink-green + warm clay accent
        ink: {
          50: '#F4F6F3',
          100: '#E4E9E1',
          200: '#C3CDBE',
          400: '#6B7A66',
          600: '#3D4B39',
          800: '#28342B',
          900: '#1B241D',
        },
        clay: {
          100: '#FBE9D3',
          300: '#F0C18A',
          500: '#E8A24A',
          600: '#D4862C',
          700: '#A8651E',
        },
        canvas: '#FAF8F4',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '14px',
      },
    },
  },
  plugins: [],
};
