export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1e40af',
        secondary: '#1d4ed8',
      },
      backgroundImage: {
        'hero-pattern': "url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2880')",
        'about-pattern': "url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2940')",
        'treatment-pattern': "url('https://images.unsplash.com/photo-1584982751601-97dcc096659c?q=80&w=2940')",
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}