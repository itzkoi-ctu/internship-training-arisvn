use plant_shop_db;


INSERT INTO categories (id, name, code, description) VALUES
(1, 'Cây trong nhà', 'INDOOR', 'Các loại cây trồng trong nhà, ưa bóng râm hoặc ánh sáng yếu, giúp lọc không khí.'),
(2, 'Cây ngoài trời', 'OUTDOOR', 'Các loại cây chịu nắng tốt, trồng ngoài sân vườn hoặc ban công.'),
(3, 'Cây ăn quả', 'FRUIT', 'Cây cho trái thu hoạch, cần không gian và nhiều ánh sáng.');


INSERT INTO plants
(name, category_id, price, planted_date, description, image_url, created_at, quantity)
VALUES
('Sen Đá Kim Cương', 1, 95000, '2026-02-10', 'Cây mọng nước dễ chăm sóc.', 'https://images.unsplash.com/photo-1463320726281-696a485928c7', NOW(), 10),

('Trầu Bà Vàng', 1, 150000, '2026-01-15', 'Lọc không khí hiệu quả.', 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6', NOW(), 15),

('Lưỡi Hổ', 1, 180000, '2026-03-08', 'Chịu hạn tốt, thích hợp văn phòng.', 'https://images.unsplash.com/photo-1459666644539-a9755287d6b0', NOW(), 20),

('Lan Ý', 1, 220000, '2026-02-18', 'Hoa trắng đẹp, lọc không khí.', 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b', NOW(), 8),

('Kim Tiền', 1, 350000, '2026-01-20', 'Biểu tượng tài lộc.', 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e', NOW(), 12),

('Monstera', 1, 450000, '2026-04-05', 'Lá xẻ lớn, trang trí nội thất.', 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735', NOW(), 6),

('Cau Tiểu Trâm', 1, 170000, '2026-03-12', 'Thích hợp bàn làm việc.', 'https://images.unsplash.com/photo-1473773508845-188df298d2d1', NOW(), 18),

('Dương Xỉ', 1, 130000, '2026-02-25', 'Ưa bóng mát.', 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8', NOW(), 11),

('Xương Rồng Tròn', 2, 60000, '2026-05-20', 'Ít cần tưới nước.', 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a', NOW(), 25),

('Xương Rồng Tai Thỏ', 2, 85000, '2026-04-28', 'Hình dáng độc đáo.', 'https://images.unsplash.com/photo-1512428813834-c702c7702b78', NOW(), 16),

('Cây Bàng Singapore', 2, 780000, '2026-01-10', 'Trang trí phòng khách.', 'https://images.unsplash.com/photo-1483794344563-d27a8d18014e', NOW(), 5),

('Thiết Mộc Lan', 2, 520000, '2026-02-14', 'Mang ý nghĩa may mắn.', 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e', NOW(), 9),

('Phát Tài Núi', 2, 480000, '2026-03-20', 'Dễ sống, ít sâu bệnh.', 'https://images.unsplash.com/photo-1463154545680-d59320fd685d', NOW(), 7),

('Cẩm Tú Cầu', 2, 260000, '2026-05-08', 'Hoa nở đẹp.', 'https://images.unsplash.com/photo-1468327768560-75b778cbb551', NOW(), 14),

('Hoa Giấy', 2, 210000, '2026-03-18', 'Ra hoa quanh năm.', 'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa', NOW(), 17),

('Mai Vạn Phúc', 2, 320000, '2026-02-28', 'Hoa trắng nhỏ.', 'https://images.unsplash.com/photo-1465379944081-7f47de8d74ac', NOW(), 13),

('Hoa Hồng Đỏ', 2, 150000, '2026-01-30', 'Hoa thơm, màu sắc đẹp.', 'https://images.unsplash.com/photo-1490750967868-88aa4486c946', NOW(), 30),

('Hoa Cúc', 2, 95000, '2026-02-12', 'Dễ trồng.', 'https://images.unsplash.com/photo-1473773508845-188df298d2d1', NOW(), 22),

('Cam Sành', 3, 1200000, '2025-10-15', 'Cho trái ngọt.', 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc', NOW(), 4),

('Bưởi Da Xanh', 3, 1800000, '2025-09-20', 'Năng suất cao.', 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce', NOW(), 3),

('Xoài Cát Hòa Lộc', 3, 2100000, '2025-08-18', 'Giống xoài nổi tiếng.', 'https://images.unsplash.com/photo-1553279768-865429fa0078', NOW(), 5),

('Ổi Lê', 3, 780000, '2025-11-01', 'Cho trái quanh năm.', 'https://images.unsplash.com/photo-1560807707-8cc77767d783', NOW(), 8),

('Chanh Không Hạt', 3, 650000, '2025-12-05', 'Dễ chăm sóc.', 'https://images.unsplash.com/photo-1582284540020-8acbe03f4924', NOW(), 9),

('Mít Thái', 3, 1950000, '2025-07-10', 'Cho trái to.', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd', NOW(), 2),

('Sầu Riêng Ri6', 3, 3500000, '2025-06-20', 'Giống chất lượng cao.', 'https://images.unsplash.com/photo-1464226184884-fa280b87c399', NOW(), 1),

('Chuối Cau', 3, 950000, '2025-09-05', 'Sinh trưởng nhanh.', 'https://images.unsplash.com/photo-1603833665858-e61d17a86224', NOW(), 6),

('Táo Đỏ', 3, 1350000, '2025-10-28', 'Cho trái ngon.', 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce', NOW(), 4),

('Nho Xanh', 3, 2800000, '2025-05-15', 'Cần nhiều ánh sáng.', 'https://images.unsplash.com/photo-1519996529931-28324d5a630e', NOW(), 3),

('Dừa Xiêm', 3, 1700000, '2025-04-12', 'Cho nước ngọt.', 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc', NOW(), 5),

('Mận An Phước', 3, 980000, '2025-11-20', 'Cho trái quanh năm.', 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce', NOW(), 7);


