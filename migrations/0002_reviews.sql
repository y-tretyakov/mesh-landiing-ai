CREATE TABLE IF NOT EXISTS reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  author TEXT NOT NULL,
  district TEXT,
  tariff_id TEXT,
  rating INTEGER NOT NULL DEFAULT 5,
  text TEXT NOT NULL,
  is_published INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

INSERT INTO reviews (author, district, tariff_id, rating, text) VALUES
  ('Олександр К.', 'м. Чугуїв', 'premium', 5, 'Перейшов на Premium для ігор — пінг стабільний, лагів немає. Підключили за 2 дні, все чітко.'),
  ('Марина В.', 'Нова Покровка', 'standart', 5, 'Вся сім''я одночасно дивиться 4K і ніхто не скаржиться. Роутер в оренду — зручно.'),
  ('Дмитро П.', 'м. Чугуїв', 'standart', 4, 'Працюю з дому, Zoom не зависає. Підтримка відповідає швидко, рекомендую.'),
  ('Ірина С.', 'Малинівка', 'econom', 5, 'Для базових потреб Econom цілком вистачає. Ціна адекватна, інтернет стабільний.'),
  ('Андрій М.', 'Есхар', 'premium', 5, 'Гігабіт реальний — перевірив speedtest. MESH — найкращий провайдер в районі.'),
  ('Тетяна Л.', 'Стара Покровка', 'standart', 5, 'Підключення без проблем, майстер приїхав вчасно. Оплата через кабінет — зручно.');