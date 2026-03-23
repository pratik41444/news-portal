<?php
// Simple PHP + MySQL endpoint for news data.
// Expected table schema:
// id (INT, PK), title (VARCHAR), description (TEXT), content (LONGTEXT), image (TEXT), category (VARCHAR), author (VARCHAR), source (VARCHAR), read_time (VARCHAR), tags (TEXT, comma-separated), created_at (DATETIME)

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

$mode = $_GET['mode'] ?? 'top';
$category = $_GET['category'] ?? null;
$id = $_GET['id'] ?? null;
$query = $_GET['q'] ?? '';

$dbHost = getenv('DB_HOST') ?: '127.0.0.1';
$dbName = getenv('DB_NAME') ?: 'news_portal';
$dbUser = getenv('DB_USER') ?: 'root';
$dbPass = getenv('DB_PASS') ?: '';

function respond($payload) {
  echo json_encode($payload);
  exit;
}

try {
  $pdo = new PDO("mysql:host={$dbHost};dbname={$dbName};charset=utf8mb4", $dbUser, $dbPass, [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
  ]);
} catch (Throwable $e) {
  http_response_code(503);
  respond(['error' => 'Database unavailable', 'details' => $e->getMessage()]);
}

function mapArticle($row) {
  return [
    'id' => (string)($row['id'] ?? ''),
    'title' => $row['title'] ?? '',
    'summary' => $row['description'] ?? ($row['content'] ?? ''),
    'content' => $row['content'] ?? '',
    'category' => $row['category'] ?? 'all',
    'image' => $row['image'] ?? 'https://images.unsplash.com/photo-1529429617124-aee1f1650a5e?auto=format&fit=crop&w=1600&q=80',
    'author' => $row['author'] ?? 'Pulse Desk',
    'source' => $row['source'] ?? 'Pulse Newsroom',
    'publishedAt' => $row['created_at'] ?? date(DATE_ATOM),
    'readTime' => $row['read_time'] ?? '4 min read',
    'tags' => !empty($row['tags']) ? array_filter(array_map('trim', explode(',', $row['tags']))) : [],
    'featured' => (bool)($row['featured'] ?? false),
  ];
}

try {
  switch ($mode) {
    case 'detail':
      if (!$id) respond(['error' => 'Missing id']);
      $stmt = $pdo->prepare('SELECT * FROM news WHERE id = :id LIMIT 1');
      $stmt->execute(['id' => $id]);
      $article = $stmt->fetch();
      respond($article ? mapArticle($article) : ['error' => 'Not found']);
    case 'category':
      $stmt = $pdo->prepare('SELECT * FROM news WHERE (:category = "all" OR category = :category) ORDER BY created_at DESC LIMIT 24');
      $stmt->execute(['category' => $category ?? 'all']);
      respond(['articles' => array_map('mapArticle', $stmt->fetchAll())]);
    case 'search':
      $term = "%{$query}%";
      $stmt = $pdo->prepare('SELECT * FROM news WHERE title LIKE :term OR description LIKE :term OR tags LIKE :term ORDER BY created_at DESC LIMIT 24');
      $stmt->execute(['term' => $term]);
      respond(['articles' => array_map('mapArticle', $stmt->fetchAll())]);
    case 'trending':
      $stmt = $pdo->query('SELECT * FROM news ORDER BY created_at DESC LIMIT 12');
      respond(['articles' => array_map('mapArticle', $stmt->fetchAll())]);
    case 'top':
    default:
      $stmt = $pdo->query('SELECT * FROM news WHERE featured = 1 ORDER BY created_at DESC LIMIT 6');
      respond(['articles' => array_map('mapArticle', $stmt->fetchAll())]);
  }
} catch (Throwable $e) {
  http_response_code(500);
  respond(['error' => 'Query failed', 'details' => $e->getMessage()]);
}
