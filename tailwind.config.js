/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1C1C1C',
        muted: '#555555',
        accent: '#1A5276',
        navy: '#0F2433',
        line: '#E7EDF1',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 45px rgba(15, 36, 51, 0.08)',
      },
    },
  },
  plugins: [],
};
