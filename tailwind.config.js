/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        brand: {
          50:  '#f0f4ff',
          100: '#e0eaff',
          200: '#c5d5ff',
          300: '#9eb5fd',
          400: '#7690fa',
          500: '#5567f5',
          600: '#3d42e8',
          700: '#3133cc',
          800: '#282ba5',
          900: '#252882',
          950: '#16174e',
        },
        accent: {
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
        },
        surface: {
          900: '#0a0b14',
          800: '#0e1020',
          700: '#141628',
          600: '#1c1f35',
          500: '#252844',
        }
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0a0b14 0%, #141628 40%, #1a1040 70%, #0a0b14 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
        'brand-gradient': 'linear-gradient(135deg, #5567f5 0%, #8b5cf6 100%)',
        'glow-gradient': 'radial-gradient(circle at 50% 50%, rgba(85,103,245,0.15) 0%, transparent 70%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
