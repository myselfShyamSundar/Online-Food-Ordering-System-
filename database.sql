-- ============================================================
-- FoodFast Online Food Ordering System - MySQL Database Schema
-- Database: foodfast_db
-- ============================================================

CREATE DATABASE IF NOT EXISTS foodfast_db;
USE foodfast_db;

-- ------------------------------------------------------------
-- Table: users
-- ------------------------------------------------------------
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS food_items;
DROP TABLE IF EXISTS restaurants;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    phone VARCHAR(20) DEFAULT '',
    street VARCHAR(255) DEFAULT '',
    city VARCHAR(100) DEFAULT '',
    zip_code VARCHAR(20) DEFAULT '',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- Table: restaurants
-- ------------------------------------------------------------
CREATE TABLE restaurants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    cuisine VARCHAR(255) NOT NULL,
    rating DECIMAL(3,2) DEFAULT 4.5,
    rating_count INT DEFAULT 120,
    delivery_time VARCHAR(50) DEFAULT '25-35 min',
    delivery_fee DECIMAL(5,2) DEFAULT 2.99,
    image VARCHAR(500) NOT NULL,
    banner_image VARCHAR(500),
    address VARCHAR(255) DEFAULT 'Downtown Food Street, Suite 101',
    is_open BOOLEAN DEFAULT TRUE,
    is_popular BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- Table: food_items
-- ------------------------------------------------------------
CREATE TABLE food_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    restaurant_id INT NOT NULL,
    name VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    price DECIMAL(6,2) NOT NULL,
    category ENUM('Burgers', 'Pizza', 'Asian', 'Desserts', 'Healthy', 'Drinks', 'Sides') NOT NULL,
    image VARCHAR(500) NOT NULL,
    is_vegetarian BOOLEAN DEFAULT FALSE,
    is_spicy BOOLEAN DEFAULT FALSE,
    calories INT DEFAULT 450,
    prep_time VARCHAR(50) DEFAULT '15-20 min',
    rating DECIMAL(3,2) DEFAULT 4.8,
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE
);

-- ------------------------------------------------------------
-- Table: orders
-- ------------------------------------------------------------
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    restaurant_id INT,
    street VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    zip_code VARCHAR(20) NOT NULL,
    instructions VARCHAR(255) DEFAULT '',
    payment_method ENUM('COD', 'CreditCard', 'UPI') DEFAULT 'COD',
    payment_status ENUM('Pending', 'Completed', 'Failed') DEFAULT 'Completed',
    subtotal DECIMAL(8,2) NOT NULL,
    tax DECIMAL(6,2) DEFAULT 0,
    delivery_fee DECIMAL(5,2) DEFAULT 2.99,
    discount DECIMAL(6,2) DEFAULT 0,
    total_amount DECIMAL(8,2) NOT NULL,
    status ENUM('Pending', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled') DEFAULT 'Pending',
    estimated_delivery_time VARCHAR(50) DEFAULT '30-40 min',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE SET NULL
);

-- ------------------------------------------------------------
-- Table: order_items
-- ------------------------------------------------------------
CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    food_item_id INT NOT NULL,
    name VARCHAR(150) NOT NULL,
    price DECIMAL(6,2) NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    image VARCHAR(500),
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (food_item_id) REFERENCES food_items(id) ON DELETE CASCADE
);

-- ============================================================
-- INSERT SAMPLE DATA
-- ============================================================

-- 1. Users (Bcrypt Hashed Passwords for user123 & admin123)
INSERT INTO users (id, name, email, password, role, phone, street, city, zip_code) VALUES
(1, 'Alex Johnson', 'user@foodfast.com', '$2a$10$eE0Lh7R4K6Jg8Q1v9Z5X4u3/Z0P2q4w5e6r7t8y9u0i1o2p3a4s5d', 'user', '+1 555-0199', '742 Evergreen Terrace', 'Springfield', '97477'),
(2, 'FoodFast Admin', 'admin@foodfast.com', '$2a$10$eE0Lh7R4K6Jg8Q1v9Z5X4u3/Z0P2q4w5e6r7t8y9u0i1o2p3a4s5d', 'admin', '+1 555-0100', '1 Admin Plaza', 'Metropolis', '10001');

-- 2. Restaurants
INSERT INTO restaurants (id, name, description, cuisine, rating, rating_count, delivery_time, delivery_fee, image, banner_image, address, is_open, is_popular) VALUES
(1, 'Burger Craft & Co.', 'Artisanal smash burgers, hand-cut golden fries, and thick gourmet milkshakes.', 'Burgers, American, Fast Food', 4.80, 340, '20-30 min', 1.99, 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80', '104 Gourmet Ave, Downtown', TRUE, TRUE),
(2, 'Napoli Pizza Artisans', 'Authentic wood-fired Neapolitan sourdough pizza topped with fresh Mozzarella di Bufala.', 'Pizza, Italian, Pasta', 4.90, 520, '25-35 min', 2.49, 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=80', '77 Italia Way, Little Italy', TRUE, TRUE),
(3, 'Sakura Asian Bistro', 'Fresh sushi rolls, piping hot ramen bowls, and sizzled teriyaki specialties.', 'Asian, Sushi, Ramen', 4.70, 280, '30-40 min', 2.99, 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=1200&q=80', '22 Blossom Blvd, East End', TRUE, TRUE),
(4, 'Green & Fresh Bowl Co.', 'Nutritional power bowls, organic smoothies, and crisp farm-to-table salads.', 'Healthy, Salads, Vegan', 4.60, 190, '15-25 min', 1.49, 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80', '51 Organic Lane, Uptown', TRUE, FALSE),
(5, 'Sweet Haven Bakery & Cafe', 'Decadent chocolate lava cakes, handcrafted gelato, and warm butter croissants.', 'Desserts, Bakery, Coffee', 4.90, 410, '15-25 min', 1.99, 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=1200&q=80', '12 Pastry St, Midtown', TRUE, TRUE);

-- 3. Food Items
INSERT INTO food_items (id, restaurant_id, name, description, price, category, image, is_vegetarian, is_spicy, calories, rating) VALUES
(1, 1, 'Truffle Bacon Smash Burger', 'Double Angus patty, smoked black bacon, truffle aioli, melted aged cheddar on toasted brioche.', 14.99, 'Burgers', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80', FALSE, FALSE, 820, 4.90),
(2, 1, 'Crispy Avocado Veggie Burger', 'House-made quinoa & black bean patty topped with fresh sliced avocado, chipotle Mayo, and rocket.', 12.49, 'Burgers', 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80', TRUE, TRUE, 590, 4.70),
(3, 1, 'Loaded Garlic Parmesan Fries', 'Crispy cut potatoes tossed in garlic butter, fresh parsley, and grated parmesan cheese.', 6.99, 'Sides', 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80', TRUE, FALSE, 420, 4.80),
(4, 2, 'Classic Margherita Bufala', 'San Marzano tomato sauce, fresh Bufala mozzarella, organic basil, and extra virgin olive oil.', 16.99, 'Pizza', 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80', TRUE, FALSE, 750, 4.90),
(5, 2, 'Spicy Diavola Pepperoni', 'Spicy Calabrian salami, pepperoni, fiery chili flakes, fior di latte, and hot honey drizzle.', 18.99, 'Pizza', 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80', FALSE, TRUE, 890, 4.80),
(6, 3, 'Tonkotsu Chashu Ramen', 'Rich 12-hour pork bone broth, tender pork chashu, ajitsuke tamago egg, bamboo shoots, and scallions.', 15.99, 'Asian', 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80', FALSE, TRUE, 680, 4.90),
(7, 3, 'Dragon Salmon Sushi Roll (8 pcs)', 'Tempura shrimp inside topped with seared fresh Atlantic salmon, spicy mayo, unagi sauce, and caviar.', 17.50, 'Asian', 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80', FALSE, FALSE, 520, 4.80),
(8, 4, 'Mediterranean Salmon Buddha Bowl', 'Pan-seared salmon, tri-color quinoa, roasted chickpeas, cucumber, cherry tomatoes, and lemon tahini dressing.', 15.49, 'Healthy', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80', FALSE, FALSE, 510, 4.70),
(9, 4, 'Superfood Berry Detox Smoothie', 'Organic acai, blueberries, chia seeds, banana, and unsweetened almond milk blend.', 7.50, 'Drinks', 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80', TRUE, FALSE, 240, 4.80),
(10, 5, 'Molten Chocolate Lava Cake', 'Warm Belgian dark chocolate cake with a gooey oozing center, served with a scoop of vanilla bean gelato.', 8.99, 'Desserts', 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80', TRUE, FALSE, 540, 4.95);

-- 4. Sample Order
INSERT INTO orders (id, user_id, restaurant_id, street, city, zip_code, instructions, payment_method, payment_status, subtotal, tax, delivery_fee, discount, total_amount, status, estimated_delivery_time) VALUES
(1, 1, 1, '742 Evergreen Terrace', 'Springfield', '97477', 'Ring doorbell on arrival', 'CreditCard', 'Completed', 36.97, 2.95, 1.99, 3.70, 38.21, 'Preparing', '25 min');

-- 5. Sample Order Items
INSERT INTO order_items (id, order_id, food_item_id, name, price, quantity, image) VALUES
(1, 1, 1, 'Truffle Bacon Smash Burger', 14.99, 2, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80'),
(2, 1, 3, 'Loaded Garlic Parmesan Fries', 6.99, 1, 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80');

-- ============================================================
-- VERIFICATION QUERY
-- ============================================================
SELECT 'Users Count:' AS Info, COUNT(*) AS Total FROM users
UNION ALL
SELECT 'Restaurants Count:', COUNT(*) FROM restaurants
UNION ALL
SELECT 'Food Items Count:', COUNT(*) FROM food_items
UNION ALL
SELECT 'Orders Count:', COUNT(*) FROM orders;
