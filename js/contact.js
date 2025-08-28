document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  window.location.href = `mailto:info@sunpol.com.tr?subject=İletişim Formu&body=Ad Soyad: ${this.name.value}%0AEmail