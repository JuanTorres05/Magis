/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFDFB',
          100: '#FBF9F5',
          200: '#F7F2EB',
          300: '#EFE6DB',
          400: '#E2D3C1',
        },
        rose: {
          light: '#FAF0EE',
          soft: '#F3DFDA',
          accent: '#E8C4BC',
          deep: '#C98B80',
        },
        gold: {
          light: '#E5C178',
          DEFAULT: '#C5A059',
          dark: '#9A7B3E',
        },
        espresso: {
          50: '#F6F5F4',
          100: '#E7E5E3',
          700: '#3D3330',
          800: '#2C2523',
          900: '#1C1917',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        'soft-ambient': '0 10px 40px -10px rgba(44, 37, 35, 0.05)',
        'card-hover': '0 20px 40px -15px rgba(197, 160, 89, 0.12)',
        'bezel-inset': 'inset 0 1px 1px rgba(255, 255, 255, 0.6)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      }
    },
  },
  plugins: [],
}
