INSERT ignore INTO admins (login_id, password, name, created_at)
VALUES (
    'admin001',
    '$2a$10$wH8QfZ7YqZrXQJv7p9uE0uYp8nH0gkqZ0xE8u8m0yJjFJ8Yp9qZ0',
    '管理者太郎',
    NOW()
);
--パスワードはpassword