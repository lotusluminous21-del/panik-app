const { hairlineWidth } = require('nativewind/theme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        none: '0rem', // Panik style - sharp corners
      },
      fontSize: {
        // Panik typography scale from brand analysis
        'panik-xs': ['10px', { lineHeight: '12px', letterSpacing: '2px' }], // Caption
        'panik-sm': ['12px', { lineHeight: '16px' }], // Body small
        'panik-base': ['14px', { lineHeight: '20px' }], // Body
        'panik-lg': ['16px', { lineHeight: '24px' }], // Body large
        'panik-xl': ['18px', { lineHeight: '24px' }], // Button/H5
        'panik-2xl': ['20px', { lineHeight: '28px' }], // H4
        'panik-3xl': ['22px', { lineHeight: '30px' }], // H3
        'panik-4xl': ['24px', { lineHeight: '32px' }], // H2
        'panik-5xl': ['28px', { lineHeight: '36px' }], // H1
      },
      letterSpacing: {
        'panik-wide': '2px', // For uppercase text like "HOT PICKS"
        'panik-wider': '1px', // For navigation
      },
      spacing: {
        // Panik 5px unit system
        'panik-xs': '5px',   // Small gaps
        'panik-sm': '10px',  // Standard small spacing
        'panik-md': '15px',  // Medium spacing
        'panik-lg': '20px',  // Large spacing
        'panik-xl': '25px',  // Extra large
        'panik-2xl': '30px', // Navigation padding
        'panik-3xl': '40px', // Section margin
      },
      borderWidth: {
        hairline: hairlineWidth(),
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  future: {
    hoverOnlyWhenSupported: true,
  },
  plugins: [require('tailwindcss-animate')],
};
