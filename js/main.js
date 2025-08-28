// Smooth Scroll (Sayfa içinde çapa bağlantılar için)
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

// Mobil Menü Toggle
const hamburger = document.querySelector(".hamburger");
const navLinks  = document.querySelector(".nav-links");
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Global Ürün Verisi Saklama
let allProducts = [];

// Blog Yazılarını Yükle
fetch("data/blog.json")
  .then(res => res.json())
  .then(posts => {
    const container = document.getElementById("blogPosts");
    posts.forEach(post => {
      const el = document.createElement("div");
      el.className = "blog-post";
      el.innerHTML = `
        <h4>${post.title}</h4>
        <p>${post.summary}</p>
        <a href="#${post.slug}">Devamını oku</a>
      `;
      container.appendChild(el);
    });
  })
  .catch(err => console.error("Blog yüklenirken hata:", err));

// Ürün Verilerini API'den Çek ve Render Et
fetch("api/products.php")
  .then(res => res.json())
  .then(items => {
    allProducts = items;
    renderProducts(allProducts);
    attachDetailEvents();
  })
  .catch(err => console.error("Ürün yüklenirken hata:", err));

// Ürün Izgarasını Oluşturan Fonksiyon
function renderProducts(products) {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";         // İlk önce eski içerikleri sil
  products.forEach(item => {
    const el = document.createElement("div");
    el.className = "product-item";
    el.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <h4>${item.name}</h4>
      <p>${item.shortDesc}</p>
      <button class="btn-detail" data-id="${item.id}">Detaylı Bilgi</button>
    `;
    grid.appendChild(el);
  });
}

// “Detaylı Bilgi” Butonları için Modal Etkinlikleri
function attachDetailEvents() {
  document.querySelectorAll(".btn-detail").forEach(btn => {
    btn.addEventListener("click", () => {
      const id      = btn.getAttribute("data-id");
      const product = allProducts.find(p => p.id == id);
      if (!product) return;

      // Modal içeriklerini set et
      document.getElementById("modalImage").src        = product.image;
      document.getElementById("modalTitle").textContent = product.name;
      document.getElementById("modalDesc").textContent  = product.shortDesc;

      const ul = document.getElementById("modalFeatures");
      ul.innerHTML = "";
      if (product.features && product.features.length) {
        product.features.forEach(f => {
          const li = document.createElement("li");
          li.textContent = f;
          ul.appendChild(li);
        });
      }

      // Modal'ı göster
      document.getElementById("productModal").style.display = "flex";
    });
  });

  // Kapatma (×) butonuna tıklayınca
  document.querySelector(".modal-close").addEventListener("click", () => {
    document.getElementById("productModal").style.display = "none";
  });

  // Boş (arka plan) alana tıklayınca da kapansın
  const modal = document.getElementById("productModal");
  modal.addEventListener("click", e => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
}

// Ürün Arama Fonksiyonu
const searchInput = document.getElementById("productSearch");
searchInput.addEventListener("input", e => {
  const term     = e.target.value.toLowerCase().trim();
  const filtered = allProducts.filter(p =>
    p.name.toLowerCase().includes(term) ||
    p.shortDesc.toLowerCase().includes(term)
  );
  renderProducts(filtered);
  attachDetailEvents();
});
