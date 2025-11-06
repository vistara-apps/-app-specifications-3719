/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Retro Futuristic Color Palette
        bg: 'hsl(260, 40%, 5%)', // Deep purple-black
        text: 'hsl(180, 100%, 95%)', // Bright cyan-white
        accent: 'hsl(320, 100%, 60%)', // Hot magenta
        danger: 'hsl(0, 100%, 65%)', // Neon red
        primary: 'hsl(180, 100%, 50%)', // Electric cyan
        success: 'hsl(150, 100%, 50%)', // Neon green
        surface: 'hsl(260, 35%, 10%)', // Dark purple surface
        warning: 'hsl(45, 100%, 60%)', // Neon yellow
        'text-muted': 'hsl(180, 50%, 70%)', // Muted cyan
        'neon-purple': 'hsl(280, 100%, 60%)', // Neon purple
        'neon-pink': 'hsl(330, 100%, 65%)', // Neon pink
        'neon-blue': 'hsl(200, 100%, 60%)', // Neon blue
      },
      borderRadius: {
        'lg': '16px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(180, 100%, 50%, 0.15)',
        'glow': '0 0 24px hsla(180, 100%, 50%, 0.5), 0 0 48px hsla(180, 100%, 50%, 0.3)',
        'glow-pink': '0 0 24px hsla(320, 100%, 60%, 0.5), 0 0 48px hsla(320, 100%, 60%, 0.3)',
        'glow-purple': '0 0 24px hsla(280, 100%, 60%, 0.5), 0 0 48px hsla(280, 100%, 60%, 0.3)',
        'elevated': '0 8px 32px hsla(180, 100%, 50%, 0.2)',
        'neon': '0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'flicker': 'flicker 3s linear infinite',
        'scan': 'scan 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { 
            opacity: '1',
            filter: 'brightness(1)',
          },
          '50%': { 
            opacity: '0.8',
            filter: 'brightness(1.2)',
          },
        },
        'flicker': {
          '0%, 100%': { opacity: '1' },
          '41.99%': { opacity: '1' },
          '42%': { opacity: '0.8' },
          '43%': { opacity: '1' },
          '45.99%': { opacity: '1' },
          '46%': { opacity: '0.85' },
          '46.5%': { opacity: '1' },
        },
        'scan': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'glow-pulse': {
          '0%, 100%': { 
            boxShadow: '0 0 20px currentColor, 0 0 40px currentColor',
          },
          '50%': { 
            boxShadow: '0 0 30px currentColor, 0 0 60px currentColor, 0 0 80px currentColor',
          },
        },
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(hsla(180, 100%, 50%, 0.1) 1px, transparent 1px), linear-gradient(90deg, hsla(180, 100%, 50%, 0.1) 1px, transparent 1px)',
        'retro-gradient': 'linear-gradient(135deg, hsl(280, 100%, 60%) 0%, hsl(320, 100%, 60%) 50%, hsl(180, 100%, 50%) 100%)',
        'cyber-gradient': 'linear-gradient(180deg, hsl(260, 40%, 5%) 0%, hsl(260, 35%, 10%) 100%)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
    },
  },
  plugins: [],
}
