<?php
$file = __DIR__ . '/../data/products.json';
$products = json_decode(file_get_contents($file), true);

// Düzenleme moduysa id parametresi ile ürünü bul
$id       = $_GET['id'] ?? null;
$product  = null;
if($id !== null) {
  foreach($products as $p) {
    if($p['id'] == $id) { $product = $p; break; }
  }
}
?>
<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title><?= $product ? 'Ürün Düzenle' : 'Yeni Ürün Ekle' ?></title>
  <style>
    label { display: block; margin: 12px 0 4px; font-weight: bold; }
    input, textarea { width: 100%; padding: 8px; box-sizing: border-box; }
    button { margin-top: 16px; padding: 10px 16px; background: #383E42; color: #fff; border: none; cursor: pointer; }
    button:hover { opacity: 0.9; }
  </style>
</head>
<body>
  <h1><?= $product ? 'Ürün Düzenle' : 'Yeni Ürün Ekle' ?></h1>
  <form action="save.php<?= $product ? '?id='.$product['id'] : '' ?>" method="post">
    <!-- ID, varsa düzenleme için, yoksa zaman damgası -->
    <input type="hidden" name="id" value="<?= $product['id'] ?? time() ?>">

    <label>Ürün Adı</label>
    <input type="text" name="name" value="<?= htmlspecialchars($product['name'] ?? '') ?>" required>

    <label>Slug</label>
    <input type="text" name="slug" value="<?= htmlspecialchars($product['slug'] ?? '') ?>" required>

    <label>Görsel URL</label>
    <input type="text" name="image" value="<?= htmlspecialchars($product['image'] ?? '') ?>" required>

    <label>Fiyat</label>
    <input type="text" name="price" value="<?= htmlspecialchars($product['price'] ?? '') ?>" required>

    <label>Kısa Açıklama</label>
    <textarea name="shortDesc" rows="3" required><?= htmlspecialchars($product['shortDesc'] ?? '') ?></textarea>

    <label>Özellikler (her satır bir madde)</label>
    <textarea name="features" rows="4"><?= isset($product) ? implode("\n", $product['features']) : '' ?></textarea>

    <button type="submit"><?= $product ? 'Güncelle' : 'Kaydet' ?></button>
  </form>
  <p><a href="index.php">← Ürün Listesine Dön</a></p>
</body>
</html>
