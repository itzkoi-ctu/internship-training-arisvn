use plant_shop_db;

CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL 
);

INSERT INTO roles (id, name) VALUES (1, "ROLE_USER");
INSERT INTO roles (id, name) VALUES (2, "ROLE_ADMIN");


CREATE TABLE user_roles (
    user_id BIGINT NOT NULL,
    role_id INT NOT NULL,
    PRIMARY KEY (user_id, role_id),
    CONSTRAINT fk_ur_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_ur_role FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE
);
CREATE TABLE categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,      
    code VARCHAR(50) UNIQUE NOT NULL, 
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE plants (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category_id BIGINT NOT NULL,     
    price DECIMAL(15, 2) NOT NULL,
    quantity INT NOT NULL DEFAULT 0,
    planted_date DATE NOT NULL,
    description TEXT,
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    

    CONSTRAINT fk_plant_category FOREIGN KEY (category_id) REFERENCES categories(id)
);


CREATE INDEX idx_plant_category_id ON plants(category_id);

INSERT INTO categories (id, name, code, description) VALUES
(1, 'Cây trong nhà', 'INDOOR', 'Các loại cây trồng trong nhà, ưa bóng râm hoặc ánh sáng yếu, giúp lọc không khí.'),
(2, 'Cây ngoài trời', 'OUTDOOR', 'Các loại cây chịu nắng tốt, trồng ngoài sân vườn hoặc ban công.'),
(3, 'Cây ăn quả', 'FRUIT', 'Cây cho trái thu hoạch, cần không gian và nhiều ánh sáng.');


-- Chú ý cột ngày tháng (planted_date) trong MySQL phải tuân theo chuẩn YYYY-MM-DD
INSERT INTO plants (name, category_id, price, quantity, planted_date, description, image_url) VALUES
(
    'Sen đá', 
    1, -- Cây trong nhà
    85000,
    15,
    '2026-01-10', 
    'Cây mọng nước dễ chăm, ưa sáng gián tiếp.', 
    'https://images.unsplash.com/photo-1611735341450-74d61e660ad2?w=400&q=80'
),
(
    'Trầu bà', 
    1, -- Cây trong nhà
    120000,
    10,
    '2026-02-15', 
    'Giúp thanh lọc không khí cực kỳ hiệu quả, phát triển nhanh, dễ nhân giống.', 
    'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=400&q=80'
),
(
    'Hoa hồng', 
    2, -- Cây ngoài trời
    250000,
    8,
    '2026-03-03', 
    'Cho hoa đẹp, có mùi hương nhẹ, cần tưới nước đều đặn và nhiều nắng.', 
    'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=400&q=80'
),
(
    'Xoài cát Hòa Lộc', 
    3, -- Cây ăn quả
    450000,
    5,
    '2026-04-01', 
    'Giống xoài nổi tiếng đặc sản, cho trái to, màu vàng ươm và cực kỳ ngọt.', 
    'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=400&q=80'
),
(
    'Xương rồng', 
    2, -- Cây ngoài trời
    60000,
    20,
    '2026-05-20', 
    'Chịu hạn cực tốt, thích hợp trồng ở những nơi nhiều nắng gắt, không cần tưới nhiều.', 
    'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80'
);

ALTER TABLE plants
ADD CONSTRAINT uk_plant_name UNIQUE(name);
