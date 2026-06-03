-- MySQL Database Setup for The Freedom Art
-- Run this script on your phpMyAdmin

-- Create database
CREATE DATABASE IF NOT EXISTS freedom_art;
USE freedom_art;

-- Products Table
CREATE TABLE IF NOT EXISTS products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image_url VARCHAR(500),
  technique VARCHAR(255),
  dimensions VARCHAR(100),
  year INT,
  materials JSON,
  care_instructions TEXT,
  in_stock BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_price (price),
  INDEX idx_year (year)
);

-- Orders Table
CREATE TABLE IF NOT EXISTS orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  paypal_order_id VARCHAR(255) UNIQUE,
  paypal_transaction_id VARCHAR(255),
  product_id INT NOT NULL,
  quantity INT DEFAULT 1,
  amount DECIMAL(10, 2) NOT NULL,
  status ENUM('CREATED', 'APPROVED', 'CAPTURED', 'FAILED', 'CANCELLED') DEFAULT 'CREATED',
  customer_email VARCHAR(255),
  customer_name VARCHAR(255),
  shipping_address JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id),
  INDEX idx_status (status),
  INDEX idx_paypal_order_id (paypal_order_id),
  INDEX idx_created_at (created_at)
);

-- Newsletter Subscribers Table
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) UNIQUE NOT NULL,
  subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  unsubscribed_at TIMESTAMP NULL,
  is_active BOOLEAN DEFAULT true,
  INDEX idx_email (email),
  INDEX idx_active (is_active)
);

-- Contact Messages Table
CREATE TABLE IF NOT EXISTS contact_messages (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_created_at (created_at),
  INDEX idx_is_read (is_read)
);

-- Admin Users Table
CREATE TABLE IF NOT EXISTS admin_users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_username (username)
);

-- Site Settings Table (para SEO y configuración)
CREATE TABLE IF NOT EXISTS site_settings (
  id INT PRIMARY KEY AUTO_INCREMENT,
  setting_key VARCHAR(100) UNIQUE NOT NULL,
  setting_value LONGTEXT,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_setting_key (setting_key)
);

-- Create indexes for performance
CREATE INDEX idx_products_year ON products(year DESC);
CREATE INDEX idx_orders_created ON orders(created_at DESC);
CREATE INDEX idx_newsletter_active ON newsletter_subscribers(is_active);
CREATE INDEX idx_contact_unread ON contact_messages(is_read, created_at DESC);

-- Insert default admin user (usuario: admin, password: admin)
-- Password hash es bcryptjs de "admin"
INSERT IGNORE INTO admin_users (username, password_hash) VALUES
('admin', '$2a$10$eImiTXuWVxfaHNYY0iNAeuK2kRabMmwWG82poG7p7KE8sKoIW2S.O');

-- Insert default site settings for SEO and configuration
INSERT IGNORE INTO site_settings (setting_key, setting_value) VALUES
('meta_title', 'The Freedom Art - Contemporary Abstract Paintings'),
('meta_description', 'Discover original contemporary abstract paintings and limited edition prints built on texture, meaning, and freedom.'),
('meta_keywords', 'abstract art, contemporary paintings, mixed media, freedom art'),
('hero_title', 'Where Texture Meets Freedom'),
('hero_subtitle', 'Discover art built on meaning, not trends'),
('contact_email', 'contact@thefreedomart.com'),
('instagram_url', 'https://instagram.com/thefreedomart'),
('twitter_url', 'https://twitter.com/thefreedomart');

-- Insert Sample Products
INSERT INTO products (title, description, price, technique, dimensions, year, materials, care_instructions, in_stock) VALUES
('The Infinite Stars', 'A stunning exploration of texture and color, this piece combines multiple mediums to create depth and movement. The golden and blue tones evoke both celestial wonder and earthly warmth.', 450.00, 'Mixed Media on Canvas', '36" x 48"', 2025, '["Canvas", "Acrylic", "Mixed Media", "Gold Leaf"]', 'Hang in a well-lit area away from direct sunlight. Dust gently with a soft cloth.', true),
('Color Baby', 'Vibrant and expressive, this piece captures the energy of creation itself. Layered textures and bold color choices make this work come alive in any space.', 380.00, 'Acrylic & Texture', '30" x 40"', 2025, '["Canvas", "Acrylic", "Textured Medium"]', 'Keep away from moisture. Ideal for interior spaces with controlled climate.', true),
('Man in The Box', 'A powerful statement piece exploring themes of constraint and freedom. The interplay of light and shadow creates a mesmerizing visual experience.', 520.00, 'Mixed Media', '40" x 50"', 2025, '["Canvas", "Mixed Media", "Acrylic", "Collage Elements"]', 'Professional framing recommended. Protect from direct sunlight.', true),
('But the Spirit', 'Ethereal and moving, this work captures the essence of spiritual freedom. Multiple layers of paint and texture create a sense of depth and contemplation.', 490.00, 'Canvas & Layers', '35" x 45"', 2025, '["Canvas", "Acrylic", "Oil", "Mixed Texture"]', 'Suitable for any interior. Rotate display seasonally to ensure even aging.', true),
('Love is Free', 'A celebration of freedom and emotion expressed through bold colors and dynamic composition. This piece radiates warmth and positive energy.', 410.00, 'Contemporary Mix', '32" x 42"', 2025, '["Canvas", "Acrylic", "Watercolor", "Ink"]', 'Keep in a cool, dry place. Avoid excessive heat sources nearby.', true);
