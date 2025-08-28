// … önceki kodlar (smooth scroll, mobil menü) aynı …

let allProducts = [];

// API'den Ürünleri Çek ve Render Et
fetch('api/products.php')
  .then(res => res.json())
  .then(items => {
    allProducts = items;
    renderProducts(allProducts);
    attachDetailEvents();
  })
  .catch(err => console.error('Ürün yüklenirken hata:', err));

// renderProducts ve attachDetailEvents fonksiyonları aynı…
