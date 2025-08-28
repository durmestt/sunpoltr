<?php
$file = __DIR__ . '/../data/products.json';
$json = json_decode(file_get_contents($file), true);

// Silme işlemi
if(isset($_GET['delete'])) {
  $delId = intval($_GET['delete']);
  $json = array_filter($json, fn($p) => $p['id'] !== $delId);
}

// Ekleme/Güncelleme işlemi
if($_SERVER['REQUEST_METHOD'] === 'POST') {
  $item = [
    'id'        => intval($_POST['id']),
    'name'      => $_POST['name'],
    'slug'      => $_POST['slug'],
    'image'     => $_POST['image'],
    'price'     => $_POST['price'],
    'shortDesc' => $_POST['shortDesc'],
    'features'  => array_filter(array_map('trim', explode("\n", $_POST['features'])))
  ];

  // Güncelle varsa değiştir, yoksa ekle
  $found = false;
  foreach($json as &$p) {
    if($p['id'] === $item['id']) {
      $p = $item;
      $found = true;
      break;
    }
  }
  if(!$found) {
    $json[] = $item;
  }
}

// Dosyaya JSON olarak yaz
file_put_contents($file, json_encode(array_values($json), JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

// İşlem tamam: listeye döndür
header('Location: index.php');
exit;
