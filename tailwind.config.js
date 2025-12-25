// /** @type {import('tailwindcss').Config} */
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
//       },
//       fontFamily: {
//         sans: ['Inter', 'system-ui', 'sans-serif'],
//         serif: ['Playfair Display', 'serif'],
//       },
//       animation: {
//         'float-slow': 'float 8s ease-in-out infinite',
//         'float-medium': 'float 6s ease-in-out infinite',
//         'float-fast': 'float 4s ease-in-out infinite',
//         'spin-slow': 'spin 3s linear infinite',
//         'pulse-soft': 'pulse 2s ease-in-out infinite',
//         'bounce-slow': 'bounce 2s infinite',
//       },
//       keyframes: {
//         float: {
//           '0%, 100%': { transform: 'translateY(0)' },
//           '50%': { transform: 'translateY(-20px)' },
//         },
//       },
//     },
//   },
//   plugins: [],
// }


module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B8B',
        secondary: '#6B48FF',
        accent: '#00D4AA',
        dark: '#0A0A0F',
        light: '#F8F9FA',
        'dark-800': '#1E1E2A',
        'dark-700': '#242432',
        'dark-900': '#0A0A0F',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        mono: ['"Fira Code"', 'monospace'],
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
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}