/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-0': 'var(--c-bg-0)',
        'bg-1': 'var(--c-bg-1)',
        'bg-2': 'var(--c-bg-2)',
        'pearl': 'var(--c-pearl)',
        'stone': 'var(--c-stone)',
        'gold': 'var(--c-gold)',
        'gold-bright': 'var(--c-gold-bright)',
        'crimson-text': 'var(--c-crimson-text)',

        // Compatibility aliases (mapped into the unified dark palette)
        'ink-950': 'var(--c-bg-0)',
        'ink-900': 'var(--c-bg-1)',
        'ink-800': 'var(--c-bg-2)',
        'ink-700': '#232B38',
        'ivory': 'var(--c-pearl)',
        'muted-dark': 'var(--c-stone)',
        'brass': 'var(--c-gold)',
        'crimson-dark': 'var(--c-crimson-text)',
        'crimson-btn': 'var(--c-crimson-btn)',
        'crimson-hover': '#9E1B26',
        'signal-ok': '#43C58B',
        'signal-warn': '#E3B34B',
        'text-paper': 'var(--c-pearl)',
        'muted-paper': 'var(--c-stone)',
        'crimson-paper': 'var(--c-gold)',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Noto Serif SC"', '"Songti SC"', 'serif'],
        sans: ['"Noto Sans SC"', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Noto Sans SC"', 'monospace'],
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
