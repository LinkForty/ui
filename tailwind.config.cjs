/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // Dialogs: the panel fades in while moving down into place; the backdrop fades.
      // `backwards`, not `both`: a transform left on the panel would make it the
      // containing block for fixed-position menus inside it.
      keyframes: {
        'modal-in': {
          from: { opacity: '0', transform: 'translateY(-12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'backdrop-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      animation: {
        'modal-in': 'modal-in 220ms cubic-bezier(0.16, 1, 0.3, 1) backwards',
        'backdrop-in': 'backdrop-in 180ms ease-out backwards',
      },
      colors: {
        // LinkForty teal, as in the dashboard: primary buttons, selected
        // options, links and focus rings.
        brand: {
          DEFAULT: '#26adae',
          dark: '#145757',
          light: '#92d5d6',
        },
      },
    },
  },
  plugins: [],
}
