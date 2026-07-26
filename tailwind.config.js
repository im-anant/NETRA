/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          900: '#0E6973', // Primary Dark
          500: '#118C8C', // Primary Light
          100: '#BAD9CE', // Light Mint
        },
        gold: {
          500: '#F2BB16', // Yellow/Gold
          700: '#BF820F', // Dark Gold
        },
        // We will keep a neutral dark background for the dashboard to let the teal/gold pop
        navy: {
          950: '#020f12', // Very dark teal-tinted black for background
          900: '#04161a', // Slightly lighter for cards
          800: '#0a2329', // Borders
        },
        accent: {
          red: '#f43f5e',
          'red-light': '#fb7185',
        },
        glass: {
          border: 'rgba(255,255,255,0.08)',
          bg: 'rgba(17,140,140,0.05)',
          'bg-hover': 'rgba(17,140,140,0.1)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(rgba(186,217,206,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(186,217,206,0.05) 1px, transparent 1px)',
        'hero-gradient': 'linear-gradient(135deg, #020f12 0%, #04161a 50%, #0E6973 150%)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'aurora': 'aurora 60s linear infinite',
        'spotlight': 'spotlight 2s ease .75s 1 forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        aurora: {
          from: { backgroundPosition: '50% 50%, 50% 50%' },
          to: { backgroundPosition: '350% 50%, 350% 50%' },
        },
        spotlight: {
          '0%': { opacity: 0, transform: 'translate(-72%, -62%) scale(0.5)' },
          '100%': { opacity: 1, transform: 'translate(-50%,-40%) scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)',
        'glow-teal': '0 0 20px rgba(17,140,140,0.4)',
        'glow-gold': '0 0 20px rgba(242,187,22,0.4)',
        'card': '0 4px 24px rgba(0,0,0,0.5)',
      },
    },
  },
  plugins: [],
}
