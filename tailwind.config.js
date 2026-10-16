/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Lora"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        handwriting: ['"Caveat"', 'cursive'],
      },
      colors: {
        editorial: {
          bg: '#FAF8F5',        // Off-white ana zemin
          cream: '#F4EFE6',     // Sıcak krem vurgu alanı
          ivory: '#FCFBF9',     // Fildişi kart/çerçeve zemini
          sand: '#E6DFD3',      // İnce kenarlık ve ayraç tonu
          taupe: '#B5ABA0',     // İkincil ikon ve detay gri-bej
          muted: '#7A7267',     // Sıcak orta gri (yardımcı metin)
          charcoal: '#4A443E',  // Gövde metni sıcak koyu gri
          ink: '#26221E',       // Başlıklar için derin sıcak siyah
          rose: '#B86B5A',      // Zarif kiremit / gül kurusu vurgu
          roseLight: '#F3E5E1', // Çok açık gül kurusu arka plan
        },
      },
      boxShadow: {
        'editorial-card': '0 20px 50px -15px rgba(44, 40, 37, 0.07), 0 4px 16px -4px rgba(44, 40, 37, 0.04)',
        'editorial-photo': '0 24px 60px -15px rgba(44, 40, 37, 0.11), 0 6px 20px -5px rgba(44, 40, 37, 0.05)',
        'floating-player': '0 20px 50px -10px rgba(38, 34, 30, 0.14), 0 4px 16px -2px rgba(38, 34, 30, 0.06)',
      },
    },
  },
  plugins: [],
};
