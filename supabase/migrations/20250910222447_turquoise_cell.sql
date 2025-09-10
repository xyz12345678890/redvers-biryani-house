-- Database Schema for Redvers Biryani House
-- Run this in your Supabase SQL editor or database management tool

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Categories table
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0,
    is_visible BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Menu items table
CREATE TABLE menu_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    category_id UUID REFERENCES categories(id) ON DELETE CASCADE,
    image_url TEXT,
    is_vegetarian BOOLEAN NOT NULL DEFAULT false,
    is_vegan BOOLEAN NOT NULL DEFAULT false,
    spicy_level INTEGER NOT NULL DEFAULT 0 CHECK (spicy_level >= 0 AND spicy_level <= 3),
    is_available BOOLEAN NOT NULL DEFAULT true,
    tags TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders table
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_name VARCHAR(100) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    customer_email VARCHAR(255),
    order_type VARCHAR(20) NOT NULL CHECK (order_type IN ('pickup', 'delivery')),
    items JSONB NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled')),
    scheduled_time TIMESTAMP WITH TIME ZONE,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Reservations table
CREATE TABLE reservations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_name VARCHAR(100) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    customer_email VARCHAR(255),
    reservation_date DATE NOT NULL,
    reservation_time TIME NOT NULL,
    party_size INTEGER NOT NULL CHECK (party_size > 0),
    status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
    special_requests TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for better performance
CREATE INDEX idx_menu_items_category ON menu_items(category_id);
CREATE INDEX idx_menu_items_available ON menu_items(is_available);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at);
CREATE INDEX idx_reservations_date ON reservations(reservation_date);
CREATE INDEX idx_reservations_status ON reservations(status);

-- Row Level Security (RLS)
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

-- Public read access for categories and menu items
CREATE POLICY "Public can read categories" ON categories FOR SELECT USING (is_visible = true);
CREATE POLICY "Public can read menu items" ON menu_items FOR SELECT USING (is_available = true);

-- Public can insert orders and reservations
CREATE POLICY "Public can create orders" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can create reservations" ON reservations FOR INSERT WITH CHECK (true);

-- Admin access (you'll need to set up authentication)
CREATE POLICY "Admin full access categories" ON categories FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Admin full access menu_items" ON menu_items FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Admin full access orders" ON orders FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Admin full access reservations" ON reservations FOR ALL USING (auth.role() = 'service_role');

-- Insert sample categories
INSERT INTO categories (name, sort_order, is_visible) VALUES
('Quick Bites', 1, true),
('Biryani Specials', 2, true),
('Curries', 3, true),
('Tandoor Items', 4, true),
('Vegetarian', 5, true),
('Breads', 6, true),
('Drinks', 7, true),
('Desserts', 8, true);

-- Insert sample menu items
INSERT INTO menu_items (name, description, price, category_id, is_vegetarian, is_vegan, spicy_level, is_available, tags) VALUES
('Chicken Biryani', 'Aromatic basmati rice cooked with tender chicken and traditional spices', 16.99, (SELECT id FROM categories WHERE name = 'Biryani Specials'), false, false, 2, true, '{"popular", "signature"}'),
('Vegetable Biryani', 'Fragrant basmati rice with mixed vegetables and aromatic spices', 14.99, (SELECT id FROM categories WHERE name = 'Biryani Specials'), true, true, 1, true, '{"vegetarian", "vegan"}'),
('Butter Chicken', 'Creamy tomato-based curry with tender chicken pieces', 15.99, (SELECT id FROM categories WHERE name = 'Curries'), false, false, 1, true, '{"popular", "mild"}'),
('Dal Tadka', 'Yellow lentils tempered with cumin, garlic, and spices', 11.99, (SELECT id FROM categories WHERE name = 'Vegetarian'), true, true, 1, true, '{"vegetarian", "vegan", "healthy"}'),
('Tandoori Chicken', 'Marinated chicken cooked in traditional clay oven', 18.99, (SELECT id FROM categories WHERE name = 'Tandoor Items'), false, false, 2, true, '{"grilled", "protein"}'),
('Naan Bread', 'Fresh baked Indian flatbread', 3.99, (SELECT id FROM categories WHERE name = 'Breads'), true, false, 0, true, '{"bread", "side"}'),
('Mango Lassi', 'Refreshing yogurt drink with mango', 4.99, (SELECT id FROM categories WHERE name = 'Drinks'), true, false, 0, true, '{"drink", "refreshing"}'),
('Gulab Jamun', 'Sweet milk dumplings in rose syrup', 5.99, (SELECT id FROM categories WHERE name = 'Desserts'), true, false, 0, true, '{"sweet", "traditional"});