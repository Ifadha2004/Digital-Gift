import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  // title: 'For My Love - A Digital Birthday Journey',
  title: 'A Special Gift',
  description: 'A special birthday gift, coded with love',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.className}>
      <head>
        {/* Tailwind CSS CDN - THIS WILL MAKE IT BEAUTIFUL */}
        <script src="https://cdn.tailwindcss.com"></script>
        <script dangerouslySetInnerHTML={{
          __html: `
            tailwind.config = {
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
                  },
                  fontFamily: {
                    sans: ['Inter', 'system-ui', 'sans-serif'],
                    serif: ['Playfair Display', 'serif'],
                  },
                  animation: {
                    'float-slow': 'float 8s ease-in-out infinite',
                    'float-medium': 'float 6s ease-in-out infinite',
                    'float-fast': 'float 4s ease-in-out infinite',
                    'spin-slow': 'spin 3s linear infinite',
                    'pulse-soft': 'pulse 2s ease-in-out infinite',
                    'bounce-slow': 'bounce 2s infinite',
                  },
                  keyframes: {
                    float: {
                      '0%, 100%': { transform: 'translateY(0)' },
                      '50%': { transform: 'translateY(-20px)' },
                    },
                  },
                }
              }
            }
          `
        }} />
      </head>
      <body className="bg-dark text-light">
        {children}
      </body>
    </html>
  )
}