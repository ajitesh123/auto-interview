// @ts-check
const { fontFamily } = require('tailwindcss/defaultTheme')
const colors = require('tailwindcss/colors')

// Signal Paper tokens (see the signal-paper-ui skill). Colours are CSS variables in css/tailwind.css.
const v = (n) => `rgb(var(--${n}) / <alpha-value>)`

/** @type {import("tailwindcss/types").Config } */
module.exports = {
  content: [
    './node_modules/pliny/**/*.js',
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,tsx}',
    './components/**/*.{js,ts,tsx}',
    './layouts/**/*.{js,ts,tsx}',
    './features/**/*.{js,ts,jsx,tsx}',
    './data/**/*.mdx',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      lineHeight: {
        11: '2.75rem',
        12: '3rem',
        13: '3.25rem',
        14: '3.5rem',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Outfit', ...fontFamily.sans],
        display: ['var(--font-sans)', 'Outfit', ...fontFamily.sans],
        // Lesson Cards (Dec 2026): one typeface everywhere. Code blocks keep a real monospace (css).
        mono: ['var(--font-sans)', 'Outfit', ...fontFamily.sans],
        inter: ['var(--font-sans)', 'Outfit', 'sans-serif'],
        'instrument-serif': ['var(--font-sans)', 'Outfit', 'sans-serif'],
        // Lesson Cards: no serif any more; "font-serif" headings render in Outfit too
        serif: ['var(--font-sans)', 'Outfit', ...fontFamily.sans],
      },
      fontSize: {
        display: [
          'clamp(2.25rem, 1.5rem + 3.2vw, 3.5rem)',
          { lineHeight: '1.05', letterSpacing: '-0.03em' },
        ],
        h1: [
          'clamp(1.875rem, 1.4rem + 2vw, 2.75rem)',
          { lineHeight: '1.1', letterSpacing: '-0.025em' },
        ],
        h2: [
          'clamp(1.5rem, 1.2rem + 1.2vw, 2rem)',
          { lineHeight: '1.2', letterSpacing: '-0.02em' },
        ],
        h3: [
          'clamp(1.1875rem, 1.1rem + 0.35vw, 1.375rem)',
          { lineHeight: '1.35', letterSpacing: '-0.01em' },
        ],
        h4: ['1.0625rem', { lineHeight: '1.4' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6' }],
        body: ['1rem', { lineHeight: '1.65' }],
        prose: ['1.0625rem', { lineHeight: '1.7' }],
        small: ['0.875rem', { lineHeight: '1.5' }],
        caption: ['0.8125rem', { lineHeight: '1.45' }],
        kicker: ['0.75rem', { lineHeight: '1.3' }],
      },
      transitionDuration: { fast: '120ms', base: '200ms', slow: '320ms' },
      transitionTimingFunction: {
        standard: 'cubic-bezier(0.2, 0, 0, 1)',
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      colors: {
        // Signal Paper roles
        bg: v('bg'),
        surface: v('surface'),
        muted: v('muted'),
        border: { DEFAULT: v('border'), strong: v('border-strong'), input: v('border-input') },
        fg: { DEFAULT: v('fg'), 2: v('fg-2'), 3: v('fg-3') },
        ink: { DEFAULT: v('ink'), 2: v('ink-2'), fg: v('on-ink'), 'fg-2': v('on-ink-2') },

        // Data visuals (components/viz). Charts only, never UI. Validated with the dataviz
        // skill's validator on the white card surface (Nov 2026): categorical 1-3 pass CVD
        // (worst pair dE 13.5), normal-vision (24.5) and 3:1 contrast; s1-s5 is the one-hue
        // ordinal ramp. Default is ONE series in viz-1; 2 and 3 only when series must differ.
        viz: {
          1: '#4A6CF7',
          2: '#E07A1F',
          3: '#12A594',
          mute: '#A3A3A3',
          s1: '#94A8FF',
          s2: '#6680FF',
          s3: '#4A6CF7',
          s4: '#2439B5',
          s5: '#141D52',
        },

        // Vercel Monochrome Scale
        'paper-white': '#F7F5F0',
        'pure-white': '#ffffff',
        hairline: '#ebebeb',
        ash: '#c9c9c9',
        smoke: '#a8a8a8',
        graphite: '#8f8f8f',
        slate: '#7d7d7d',
        stone: '#666666',
        charcoal: '#4d4d4d',
        obsidian: '#171717',
        carbon: '#000000',
        'terminal-green': '#297a3a',

        // Keep white/black
        white: '#FFFFFF',
        black: '#000000',

        // Replicate colors (preserved for blog pages backward compat)
        replicate: {
          dark: '#171717',
          red: '#ea2804',
          green: '#297a3a',
          secondaryRed: '#dd4425',
          githubDark: '#1a1a1a',
        },

        // Domain — now light theme
        domain: {
          bg: '#F7F5F0',
          fg: '#141414',
          muted: '#666666',
          border: '#ebebeb',
          card: '#ffffff',
          'card-hover': '#ffffff',
        },

        // Clean Gray Scale
        gray: {
          50: '#F7F5F0',
          100: '#EFECE5',
          200: '#E4E1DA',
          300: '#c9c9c9',
          400: '#a8a8a8',
          500: '#8f8f8f',
          600: '#666666',
          700: '#4d4d4d',
          800: '#2a2a2a',
          900: '#171717',
          950: '#0a0a0a',
        },

        // Primary — obsidian for buttons
        primary: {
          DEFAULT: '#171717',
          50: '#fafafa',
          100: '#f5f5f5',
          500: '#171717',
          600: '#2a2a2a',
          700: '#171717',
          800: '#0a0a0a',
          900: '#000000',
        },

        // Signal blue: the single brand accent (matches Poster Kit visuals). Nov 2026.
        signal: {
          DEFAULT: '#4A6CF7', // Lesson Cards blue: accent and buttons (white text 4.6:1)
          soft: '#A0B2FF', // accent on dark backgrounds
          tint: '#EEF1FF', // highlight backgrounds
          ink: '#2A44C9', // text on tint
          strong: v('accent-strong'), // links and hover on paper (Signal Paper)
          'on-ink': v('accent-on-ink'), // accent text on ink bands
        },

        // Accent (rare use only)
        accent: {
          DEFAULT: '#297a3a',
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#297a3a',
          600: '#1e6b2e',
          700: '#166534',
        },

        // Lesson Cards companions: sun (yellow cards, highlights) and leaf (right answers, progress)
        sun: { DEFAULT: v('sun'), soft: v('sun-soft'), ink: '#6B4E00' },
        leaf: { DEFAULT: v('leaf'), soft: v('leaf-soft'), ink: '#1E7A42' },

        // Status colors
        success: { DEFAULT: '#297a3a', soft: v('success-soft'), strong: v('success') },
        warn: { DEFAULT: v('warn'), soft: v('warn-soft') },
        danger: { DEFAULT: v('danger'), soft: v('danger-soft') },
        warning: '#f59e0b',
        error: '#ef4444',
        info: '#3b82f6',
      },
      borderRadius: {
        nav: '2px',
        card: '16px',
        button: '9999px',
        pill: '9999px',
        // Lesson Cards: rounder, friendlier cards everywhere
        lg: '0.875rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.75rem',
      },
      boxShadow: {
        subtle: 'rgba(0, 0, 0, 0.08) 0px 0px 0px 1px, rgb(250, 250, 250) 0px 0px 0px 2px',
        'subtle-2': 'rgb(235, 235, 235) 0px 0px 0px 1px',
        'ghost-border': '0 0 0 1px #ebebeb',
        e1: '0 1px 2px rgb(14 20 36 / 0.06)',
        e2: '0 6px 16px -6px rgb(14 20 36 / 0.12), 0 2px 4px rgb(14 20 36 / 0.04)',
        lift: '0 24px 48px -28px rgb(20 20 20 / 0.35)',
        e3: '0 16px 40px -12px rgb(14 20 36 / 0.22), 0 0 0 1px rgb(14 20 36 / 0.06)',
      },
      zIndex: {
        60: '60',
        70: '70',
        80: '80',
      },
      maxWidth: {
        page: '1280px',
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            a: {
              color: theme('colors.obsidian'),
              '&:hover': {
                color: theme('colors.charcoal'),
              },
              code: { color: theme('colors.obsidian') },
            },
            'h1,h2': {
              fontWeight: '500',
              letterSpacing: theme('letterSpacing.tight'),
            },
            h3: {
              fontWeight: '500',
            },
            code: {
              color: theme('colors.obsidian'),
            },
          },
        },
        invert: {
          css: {
            a: {
              color: theme('colors.gray.300'),
              '&:hover': {
                color: theme('colors.gray.200'),
              },
              code: { color: theme('colors.gray.300') },
            },
            'h1,h2,h3,h4,h5,h6': {
              color: theme('colors.gray.100'),
            },
          },
        },
      }),
      keyframes: {
        shuttle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-3px)' },
        },
        gradient: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
      animation: {
        shuttle: 'shuttle 1s ease-in-out infinite',
        gradient: 'gradient 15s ease infinite',
        'fade-in': 'fadeIn 1s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
}
