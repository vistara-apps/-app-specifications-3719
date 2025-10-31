/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 13%, 9%)',
        text: 'hsl(0, 0%, 98%)',
        accent: 'hsl(47, 100%, 50%)',
        danger: 'hsl(0, 84%, 60%)',
        primary: 'hsl(142, 76%, 36%)',
        success: 'hsl(142, 76%, 36%)',
        surface: 'hsl(220, 13%, 13%)',
        warning: 'hsl(38, 92%, 50%)',
        'text-muted': 'hsl(0, 0%, 65%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0, 0%, 0%, 0.24)',
        'glow': '0 0 24px hsla(142, 76%, 36%, 0.3)',
        'elevated': '0 8px 32px hsla(0, 0%, 0%, 0.32)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      animation: {
        'pulse-glow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}