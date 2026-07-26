/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#071A2E',
          deep: '#050f1c',
        },
        card: '#102B43',
        accent: {
          DEFAULT: '#28C76F',
          soft: '#3fe08a',
        },
        secondary: {
          DEFAULT: '#4FC3F7',
          soft: '#7ed4fa',
        },
        muted: '#B8C7D1',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Manrope"', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 20px 60px -15px rgba(0, 0, 0, 0.5)',
        glow: '0 0 40px rgba(40, 199, 111, 0.35)',
        'glow-blue': '0 0 40px rgba(79, 195, 247, 0.3)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'fog-drift': 'fogDrift 30s linear infinite',
        shimmer: 'shimmer 2.5s ease-in-out infinite',
        ripple: 'ripple 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        fogDrift: {
          '0%': { transform: 'translateX(-10%)' },
          '50%': { transform: 'translateX(5%)' },
          '100%': { transform: 'translateX(-10%)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        ripple: {
          '0%, 100%': { transform: 'scaleX(1)' },
          '50%': { transform: 'scaleX(1.04)' },
        },
      },
    },
  },
  plugins: [],
}
