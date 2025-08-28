const translations = {
  tr: {
    home: "Anasayfa",
    about: "Kurumsal",
    services: "Hizmetler",
    products: "Ürünler",
    blog: "Blog",
    contact: "İletişim",
    heroTitle: "Mühendislik Plastikleri ve Hammadde Tedariki",
    heroText: "Doğru zamanda, doğru malzeme. Güvenilir tedarik, rekabetçi fiyat ve lojistik desteği ile yanınızdayız."
  },
  en: {
    home: "Home",
    about: "About",
    services: "Services",
    products: "Products",
    blog: "Blog",
    contact: "Contact",
    heroTitle: "Engineering Plastics and Raw Material Supply",
    heroText: "The right material at the right time. Reliable supply, competitive pricing, and logistics support."
  }
};

document.getElementById('lang-switch').addEventListener('change', (e) => {
  const lang = e.target.value;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = translations[lang][key];
  });
});