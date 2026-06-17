import type { Config } from 'tailwindcss'
import typography from '@tailwindcss/typography'

export default {
  content: [],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Syne', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        mesh: {
          void: 'var(--mesh-void)',
          surface: 'var(--mesh-surface)',
          'text-primary': 'var(--mesh-text-primary)',
          'text-secondary': 'var(--mesh-text-secondary)',
          accent: 'var(--mesh-accent-primary)',
          violet: 'var(--mesh-accent-secondary)',
          warm: 'var(--mesh-accent-warm)',
          success: 'var(--mesh-success)',
          econom: '#F59E0B',
          standart: '#10B981',
          premium: '#8B5CF6',
        },
      },
      borderRadius: {
        mesh: '12px',
        'mesh-lg': '16px',
        'mesh-xl': '24px',
      },
      boxShadow: {
        mesh: '0 4px 24px var(--mesh-shadow)',
        'mesh-glow': '0 0 40px var(--mesh-glow)',
        'mesh-lg': '0 12px 40px var(--mesh-shadow-lg)',
      },
      animation: {
        'mesh-pulse': 'mesh-pulse 3s ease-in-out infinite',
        'fade-up': 'fade-up 0.6s var(--ease-mesh) forwards',
      },
      keyframes: {
        'mesh-pulse': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      spacing: {
        'safe-bottom': 'env(safe-area-inset-bottom, 0px)',
        'header': 'var(--header-height)',
      },
      maxWidth: {
        mesh: '80rem',
      },
    },
  },
  plugins: [typography],
} satisfies Config