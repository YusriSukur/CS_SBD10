-- Drop tables if they exist
DROP TABLE IF EXISTS transactions, items, users CASCADE;

-- Create tables for SBD Store

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(20),
    password VARCHAR(255) NOT NULL,
    balance INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS items (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(15, 2) NOT NULL,
    stock INTEGER NOT NULL,
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS transactions (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    item_id INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL,
    total INTEGER NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Truncate existing data
TRUNCATE TABLE transactions, items, users CASCADE;

-- Insert sample users
INSERT INTO users (name, username, email, phone, password, balance) VALUES
('Alice', 'alice', 'alice@example.com', '+1-555-0100', '$2b$10$9DtbGXv7rqf3IXw7LUCSU.3GdeBc6mnOSVqZFvajImIlWS/DW9vC.', 50000),
('Bob', 'bob', 'bob@example.com', '+1-555-0101', '$2b$10$ilibROd7gIHhlQSWQ32n0OdGzPuPYVxQzR3LMfR7WF2GglADcuUWK', 0),
('Charlie', 'charlie', 'charlie@example.com', '+1-555-0102', '$2b$10$Ep/lp/gzriH41bSOQKGCrujr6W5lUBpbdmGupAaMJzoYB2TxGTGYO', 100000);

-- Insert premium items as requested by user
INSERT INTO items (name, description, price, stock, image_url) VALUES
('Laptop', 'High performance laptop for work and gaming.', 1000000.00, 10, '/images/laptop.png'),
('Mouse', 'Ergonomic wireless gaming mouse with RGB.', 50000.00, 100, '/images/mouse.png'),
('Keyboard', 'Mechanical RGB keyboard with custom switches.', 150000.00, 50, '/images/keyboard.png'),
('Monitor', 'Curved ultra-wide display for immersive experience.', 300000.00, 20, '/images/monitor.png');

-- Insert sample transactions with descriptions
INSERT INTO transactions (user_id, item_id, quantity, total, status, description) VALUES
(3, 4, 1, 300000, 'pending', 'Monitor buy');