INSERT INTO categories (title, img_path) VALUES 
('Men', 'men.jpg'),
('Women', 'women.jpg'),
('Kids', 'kids.jpg');

INSERT INTO brands (title, img_path) VALUES 
('Nike', 'nike.jpg'),
('Adidas', 'adidas.jpg'),
('Puma', 'puma.jpg');

INSERT INTO shoes (title, gender, price, img_path, qt_stock, color, rating, category_id, brand_id, created_at, updated_at) VALUES 
('Air Max 90', 'Men', 120.0, 'shoe1.jpg', 10, 'Red', 4.5, 1, 1, NOW(), NOW()),
('UltraBoost', 'Women', 180.0, 'shoe2.jpg', 15, 'White', 4.8, 2, 2, NOW(), NOW()),
('Suede Classic', 'Kids', 60.0, 'shoe3.jpg', 20, 'Blue', 4.2, 3, 3, NOW(), NOW());
