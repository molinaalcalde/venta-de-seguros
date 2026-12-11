/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        navy: {
          50: '#e6eef5',
          100: '#c0d4e6',
          200: '#8bb3d4',
          300: '#5692c2',
          400: '#2a74ad',
          500: '#09355c',
          600: '#072d4f',
          700: '#052340',
          800: '#001c37',
          900: '#001227',
        },
        accent: {
          DEFAULT: '#004B87',
          light: '#1a6bab',
        },
        gold: {
          DEFAULT: '#FBBF24',
          light: '#FCD34D',
        },
        canvas: {
          DEFAULT: '#F8F9FA',
          card: '#F3F4F5',
          dark: '#001C37',
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-6px)' },
          '40%': { transform: 'translateX(6px)' },
          '60%': { transform: 'translateX(-4px)' },
          '80%': { transform: 'translateX(4px)' },
        },
      },
      animation: {
        shake: 'shake 0.4s ease-in-out',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
};
