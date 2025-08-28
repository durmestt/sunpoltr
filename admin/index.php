<?php
// products.json dosyasını oku
$file = __DIR__ . '/../data/products.json';
$products = json_decode(file_get_contents($file), true);
?>
<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>Ürün Yönetimi - Admin Panel</title>
  <style>
    table { border-collapse: collapse; width: 100%; }
    th, td { padding: 8px; border: 1px solid #ccc; text-align: left; }
    a { margin-right: 8px; }
    .btn { padding: 6px 12px; background: #BF150F; color: #fff; text-decoration: none; border-radius: 4px;}
    .btn:hover { opacity: 0.9; }
  </style>
</head>
<body>
  <h1>Ürün Yönetimi</h1>
  <p><a href="edit.php" class="btn">+ Yeni Ürün Ekle</a></p>
  <table>
    <thead>
      <tr>
        <th>ID</th><th>Ad</th><th>Fiyat</th><th>Slug</th><th>İşlemler</th>
      </tr>
    </thead>
    <tbody>
      <?php foreach($products as $p): ?>
      <tr>
        <td><?= htmlspecialchars($p['id']) ?></td>
        <td><?= htmlspecialchars($p['name']) ?></td>
        <td><?= htmlspecialchars($p['price']) ?></td>
        <td><?= htmlspecialchars($p['slug']) ?></td>
        <td>
          <a href="edit.php?id=<?= $p['id'] ?>" class="btn">Düzenle</a>
          <a href="save.php?delete=<?= $p['id'] ?>" class="btn" 
             onclick="return confirm('Bu ürünü silmek istediğinize emin misiniz?');">
            Sil
          </a>
        </td>
      </tr>
      <?php endforeach; ?>
    </tbody>
  </table>
</body>
</html>
