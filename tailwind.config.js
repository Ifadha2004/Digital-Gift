// module.exports = {
//   content: [
//     "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
//     "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
//     "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
//   ],
//   theme: {
//     extend: {
//       colors: {
//         primary: '#FF6B8B',
//         secondary: '#6B48FF',
//         accent: '#00D4AA',
//         dark: '#0A0A0F',
//         light: '#F8F9FA',
//         'dark-800': '#1E1E2A',
//         'dark-700': '#242432',
//         'dark-900': '#0A0A0F',
//       },
//       fontFamily: {
//         sans: ['Inter', 'system-ui', 'sans-serif'],
//         serif: ['Playfair Display', 'serif'],
//         mono: ['"Fira Code"', 'monospace'],
//       },
//       animation: {
//         'float-slow': 'float 8s ease-in-out infinite',
//         'float-medium': 'float 6s ease-in-out infinite',
//         'float-fast': 'float 4s ease-in-out infinite',
//         'spin-slow': 'spin 3s linear infinite',
//         'pulse-soft': 'pulse 2s ease-in-out infinite',
//         'bounce-slow': 'bounce 2s infinite',
//         'glitch': 'glitch 0.3s linear infinite',
//         'typewriter': 'typewriter 2s steps(20) forwards',
//         'blink': 'blink 1s step-end infinite',
//       },
//       keyframes: {
//         float: {
//           '0%, 100%': { transform: 'translateY(0)' },
//           '50%': { transform: 'translateY(-20px)' },
//         },
//         glitch: {
//           '0%, 100%': { transform: 'translate(0)' },
//           '20%': { transform: 'translate(-2px, 2px)' },
//           '40%': { transform: 'translate(-2px, -2px)' },
//           '60%': { transform: 'translate(2px, 2px)' },
//           '80%': { transform: 'translate(2px, -2px)' },
//         },
//         typewriter: {
//           from: { width: '0' },
//           to: { width: '100%' },
//         },
//         blink: {
//           '0%, 100%': { borderColor: 'transparent' },
//           '50%': { borderColor: 'white' },
//         },
//       },
//       backdropBlur: {
//         xs: '2px',
//       },
//     },
//   },
//   plugins: [],
// }

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // MAIN GEN Z PALETTE
        primary: '#00F5FF',    // Electric Cyan
        secondary: '#FF2A6D',  // Neon Pink
        accent: '#FFE66D',     // Sunny Yellow
        dark: '#0A0A0F',       // Deep Space Black
        light: '#F8F9FA',      // Pure White
        
        // EXTENDED GEN Z COLORS
        'neon-green': '#39FF14',
        'electric-purple': '#9D00FF',
        'hot-pink': '#FF00FF',
        'cyber-blue': '#0066FF',
        
        // SHADES
        'dark-800': '#1A1A2E',
        'dark-700': '#16213E',
        'dark-600': '#0F3460',
        'dark-900': '#0A0A0F',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Poppins', 'sans-serif'], // Changed from Playfair Display
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'], // More techy
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-medium': 'float 6s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'spin-slow': 'spin 3s linear infinite',
        'pulse-soft': 'pulse 2s ease-in-out infinite',
        'bounce-slow': 'bounce 2s infinite',
        'glitch': 'glitch 0.3s linear infinite',
        'typewriter': 'typewriter 2s steps(20) forwards',
        'blink': 'blink 1s step-end infinite',
        'text-shine': 'textShine 3s ease-in-out infinite alternate',
        'glow': 'glow 2s ease-in-out infinite',
        'scanline': 'scanline 2s linear infinite',
        'neon-pulse': 'neonPulse 1.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glitch: {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
        },
        typewriter: {
          from: { width: '0' },
          to: { width: '100%' },
        },
        blink: {
          '0%, 100%': { borderColor: 'transparent' },
          '50%': { borderColor: 'white' },
        },
        textShine: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
        glow: {
          '0%, 100%': { 
            filter: 'drop-shadow(0 0 10px rgb(0, 245, 255))',
            opacity: 1 
          },
          '50%': { 
            filter: 'drop-shadow(0 0 20px rgb(0, 245, 255))',
            opacity: 0.8 
          },
        },
        neonPulse: {
          '0%, 100%': { 
            boxShadow: '0 0 5px theme(colors.primary), 0 0 10px theme(colors.primary), 0 0 15px theme(colors.primary)',
          },
          '50%': { 
            boxShadow: '0 0 10px theme(colors.primary), 0 0 20px theme(colors.primary), 0 0 30px theme(colors.primary)',
          },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      },
      backgroundImage: {
        'gradient-cyber': 'linear-gradient(90deg, #00F5FF 0%, #FF2A6D 100%)',
        'gradient-sunset': 'linear-gradient(90deg, #FF2A6D 0%, #FFE66D 100%)',
        'gradient-neon': 'linear-gradient(90deg, #00F5FF 0%, #39FF14 100%)',
        'gradient-dark': 'linear-gradient(180deg, #0A0A0F 0%, #1A1A2E 50%, #0A0A0F 100%)',
        'grid-pattern': 'linear-gradient(rgba(0, 245, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 245, 255, 0.1) 1px, transparent 1px)',
      },
      boxShadow: {
        'neon': '0 0 10px theme(colors.primary), 0 0 20px theme(colors.primary), 0 0 30px theme(colors.primary)',
        'neon-secondary': '0 0 10px theme(colors.secondary), 0 0 20px theme(colors.secondary), 0 0 30px theme(colors.secondary)',
        'neon-accent': '0 0 10px theme(colors.accent), 0 0 20px theme(colors.accent), 0 0 30px theme(colors.accent)',
      },
    },
  },
  plugins: [],
}