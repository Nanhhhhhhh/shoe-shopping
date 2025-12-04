-- Disable foreign key checks to allow truncation
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE cart_det;
TRUNCATE TABLE carts;
TRUNCATE TABLE comments;
TRUNCATE TABLE saved_shoes;
TRUNCATE TABLE shoes;
TRUNCATE TABLE brands;
TRUNCATE TABLE categories;
SET FOREIGN_KEY_CHECKS = 1;

-- Insert Categories
INSERT INTO categories (id, title, img_path) VALUES 
(1, 'Men', 'men.jpg'),
(2, 'Women', 'women.jpg'),
(3, 'Kids', 'kids.jpg');

-- Insert Brands
INSERT INTO brands (id, title, img_path) VALUES 
(1, 'Nike', 'nike.jpg'),
(2, 'Adidas', 'adidas.jpg'),
(3, 'Puma', 'puma.jpg'),
(4, 'Reebok', 'reebok.jpg'),
(5, 'New Balance', 'newbalance.jpg');

-- Insert Shoes (30 items)
INSERT INTO shoes (title, gender, price, img_path, qt_stock, color, rating, category_id, brand_id, created_at, updated_at) VALUES 
('Air Max 90', 'Men', 120.0, 'shoe1.jpg', 10, 'Red', 4.5, 1, 1, NOW(), NOW()),
('UltraBoost 21', 'Women', 180.0, 'shoe2.jpg', 15, 'White', 4.8, 2, 2, NOW(), NOW()),
('Suede Classic', 'Kids', 60.0, 'shoe3.jpg', 20, 'Blue', 4.2, 3, 3, NOW(), NOW()),
('Classic Leather', 'Men', 75.0, 'shoe4.jpg', 25, 'White', 4.0, 1, 4, NOW(), NOW()),
('574 Core', 'Women', 80.0, 'shoe5.jpg', 12, 'Grey', 4.6, 2, 5, NOW(), NOW()),
('Air Force 1', 'Men', 100.0, 'shoe6.jpg', 30, 'White', 4.7, 1, 1, NOW(), NOW()),
('Stan Smith', 'Women', 85.0, 'shoe7.jpg', 18, 'Green', 4.4, 2, 2, NOW(), NOW()),
('RS-X', 'Men', 110.0, 'shoe8.jpg', 8, 'Multi', 4.3, 1, 3, NOW(), NOW()),
('Nano X1', 'Women', 130.0, 'shoe9.jpg', 14, 'Black', 4.5, 2, 4, NOW(), NOW()),
('Fresh Foam 1080', 'Men', 150.0, 'shoe10.jpg', 10, 'Blue', 4.8, 1, 5, NOW(), NOW()),
('Pegasus 38', 'Women', 120.0, 'shoe11.jpg', 22, 'Pink', 4.6, 2, 1, NOW(), NOW()),
('Superstar', 'Kids', 55.0, 'shoe12.jpg', 16, 'White', 4.5, 3, 2, NOW(), NOW()),
('Cali Star', 'Women', 90.0, 'shoe13.jpg', 20, 'White', 4.2, 2, 3, NOW(), NOW()),
('Club C 85', 'Men', 70.0, 'shoe14.jpg', 28, 'Vintage', 4.4, 1, 4, NOW(), NOW()),
('327', 'Women', 100.0, 'shoe15.jpg', 11, 'Orange', 4.7, 2, 5, NOW(), NOW()),
('Jordan 1 Mid', 'Men', 115.0, 'shoe16.jpg', 5, 'Red/Black', 4.9, 1, 1, NOW(), NOW()),
('NMD_R1', 'Women', 140.0, 'shoe17.jpg', 13, 'Black', 4.3, 2, 2, NOW(), NOW()),
('Smash v2', 'Kids', 45.0, 'shoe18.jpg', 25, 'Black', 4.1, 3, 3, NOW(), NOW()),
('Zig Kinetica', 'Men', 120.0, 'shoe19.jpg', 9, 'Neon', 4.0, 1, 4, NOW(), NOW()),
('990v5', 'Men', 175.0, 'shoe20.jpg', 7, 'Grey', 4.8, 1, 5, NOW(), NOW()),
('Blazer Mid', 'Women', 100.0, 'shoe21.jpg', 19, 'White', 4.5, 2, 1, NOW(), NOW()),
('Forum Low', 'Men', 90.0, 'shoe22.jpg', 15, 'Blue', 4.4, 1, 2, NOW(), NOW()),
('Future Rider', 'Women', 80.0, 'shoe23.jpg', 17, 'Purple', 4.3, 2, 3, NOW(), NOW()),
('Question Mid', 'Men', 140.0, 'shoe24.jpg', 6, 'White/Red', 4.6, 1, 4, NOW(), NOW()),
('XC-72', 'Men', 110.0, 'shoe25.jpg', 8, 'Yellow', 4.2, 1, 5, NOW(), NOW()),
('Dunk Low', 'Men', 100.0, 'shoe26.jpg', 4, 'Panda', 4.9, 1, 1, NOW(), NOW()),
('Gazelle', 'Women', 80.0, 'shoe27.jpg', 21, 'Red', 4.5, 2, 2, NOW(), NOW()),
('Mayze', 'Women', 90.0, 'shoe28.jpg', 14, 'Black', 4.4, 2, 3, NOW(), NOW()),
('Instapump Fury', 'Men', 160.0, 'shoe29.jpg', 5, 'Citron', 4.1, 1, 4, NOW(), NOW()),
('2002R', 'Men', 140.0, 'shoe30.jpg', 9, 'Navy', 4.7, 1, 5, NOW(), NOW());
