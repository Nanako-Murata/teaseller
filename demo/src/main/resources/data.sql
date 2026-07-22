INSERT ignore INTO admins (login_id, password, name, created_at)
VALUES (
    'admin001',
    '$2a$10$wH8QfZ7YqZrXQJv7p9uE0uYp8nH0gkqZ0xE8u8m0yJjFJ8Yp9qZ0',
    '管理者太郎',
    NOW()
);
--パスワードはpassword

INSERT ignore INTO products 
(name, origin, category, description, price, stock, image_url, is_deleted)
VALUES
('桜ほうじ茶', '日本（京都）', 'ほうじ茶', 'ふんわり桜の香りが広がる春限定ほうじ茶です', 980, 50, '/images/sakura_hojicha.jpg', FALSE),

('ゆめかわ抹茶ラテ', '日本（静岡）', 'ラテ', '甘くてクリーミーな抹茶ラテ。ゆめかわ系の人気商品', 1200, 40, '/images/yumekawa_matcha_latte.jpg', FALSE),

('桃の香り緑茶', '日本（山梨）', '緑茶', '桃の香りがふわっと広がる爽やかな緑茶', 850, 60, '/images/peach_green_tea.jpg', FALSE),

('はちみつ紅茶', 'インド（アッサム）', '紅茶', 'やさしい甘さのはちみつ紅茶。リラックスしたい時にぴったり', 760, 80, '/images/honey_black_tea.jpg', FALSE),

('ミルキー玄米茶', '日本（新潟）', '玄米茶', 'まろやかで飲みやすいミルキーな玄米茶', 900, 45, '/images/milky_genmaicha.jpg', FALSE);
