/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./public/**/*.html'],
  theme: {
    extend: {
      colors: {
        primary: '#9B1C8D',
        secondary: '#f5f5f5',
        accent: { DEFAULT: '#FFC72C', dark: '#F5B400' }, // Call buttons and the free class offer only
        ink: '#2A0A2E', // Top bar, footer, and text on the accent
      },
      borderRadius: {
        none: '0px', sm: '4px', DEFAULT: '8px', md: '12px', lg: '16px',
        xl: '20px', '2xl': '24px', '3xl': '32px', full: '9999px', button: '8px',
      },
    },
  },
};
