/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'app-bg': 'hsl(220 15% 95%)',
        'app-accent': 'hsl(180 75% 50%)',
        'app-primary': 'hsl(240 75% 50%)',
        'app-surface': 'hsl(0 0% 100%)',
      },
      borderRadius: {
        'app-lg': '16px',
        'app-md': '10px',
        'app-sm': '6px',
      },
      boxShadow: {
        'app-card': '0 4px 12px hsla(220, 15%, 50%, 0.1)',
      },
      spacing: {
        'app-lg': '20px',
        'app-md': '12px',
        'app-sm': '8px',
      },
      animation: {
        'fill-jar': 'fillJar 2s ease-out forwards',
        'bounce-soft': 'bounceSoft 0.6s ease-out',
      },
      keyframes: {
        fillJar: {
          '0%': { height: '0%' },
          '100%': { height: 'var(--fill-height)' },
        },
        bounceSoft: {
          '0%, 20%, 50%, 80%, 100%': { transform: 'translateY(0)' },
          '40%': { transform: 'translateY(-4px)' },
          '60%': { transform: 'translateY(-2px)' },
        },
      },
    },
  },
  plugins: [],
}