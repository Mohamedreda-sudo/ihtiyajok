-- Maison Alia — Products Table
-- Run this in your Supabase SQL Editor (Dashboard → SQL Editor → New Query)

-- 1. Create the products table
CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    price NUMERIC NOT NULL DEFAULT 0,
    description TEXT DEFAULT '',
    fabric TEXT DEFAULT '',
    images JSONB DEFAULT '[]'::jsonb,
    sizes JSONB DEFAULT '[]'::jsonb,
    stock INTEGER DEFAULT 0,
    featured BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Enable Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- 3. Allow public read access (so website visitors can see products)
CREATE POLICY "Allow public read" ON products
    FOR SELECT USING (true);

-- 4. Allow full access for anon (admin portal uses anon key)
CREATE POLICY "Allow anon insert" ON products
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow anon update" ON products
    FOR UPDATE USING (true);

CREATE POLICY "Allow anon delete" ON products
    FOR DELETE USING (true);

-- 5. Seed the 4 default products
INSERT INTO products (id, slug, title, price, description, fabric, images, sizes, stock, featured) VALUES
(
    'default-1',
    'abaya-soie-de-medine',
    'Abaya Soie de Médine',
    450,
    'Une abaya élégante en soie de Médine, offrant un drapé fluide et un confort inégalé. Parfaite pour toutes les occasions.',
    'Soie de Médine',
    '["/product-1.jpeg"]'::jsonb,
    '[{"size":"52","inStock":true},{"size":"54","inStock":true},{"size":"56","inStock":true},{"size":"58","inStock":true}]'::jsonb,
    12,
    true
),
(
    'default-2',
    'ensemble-nidha-luxury',
    'Ensemble Nidha Luxury',
    650,
    'Un ensemble luxueux en tissu Nidha premium, alliant modernité et tradition. Design minimaliste et finitions soignées.',
    'Nidha Premium',
    '["/product-2.jpeg"]'::jsonb,
    '[{"size":"52","inStock":true},{"size":"54","inStock":true},{"size":"56","inStock":false},{"size":"58","inStock":true}]'::jsonb,
    8,
    true
),
(
    'default-3',
    'khimar-dubai-3-voiles',
    'Khimar Dubai 3 Voiles',
    300,
    'Un khimar élégant à trois voiles, inspiré du style dubaïote. Tissu léger et respirant pour un confort quotidien.',
    'Crêpe Émirati',
    '["/product-3.jpeg"]'::jsonb,
    '[{"size":"S","inStock":true},{"size":"M","inStock":true},{"size":"L","inStock":true}]'::jsonb,
    15,
    true
),
(
    'default-4',
    'robe-de-priere-premium',
    'Robe de Prière Premium',
    250,
    'Robe de prière en tissu doux et confortable, avec une coupe ample et élégante. Idéale pour vos moments de dévotion.',
    'Coton Premium',
    '["/product-4.jpeg"]'::jsonb,
    '[{"size":"S","inStock":true},{"size":"M","inStock":true},{"size":"L","inStock":true},{"size":"XL","inStock":true}]'::jsonb,
    20,
    true
)
ON CONFLICT (id) DO NOTHING;

-- 6. Create storage bucket for product images
INSERT INTO storage.buckets (id, name, public) VALUES ('product-images', 'product-images', true)
ON CONFLICT (id) DO NOTHING;

-- 7. Allow public read access to product images
CREATE POLICY "Public read images" ON storage.objects
    FOR SELECT USING (bucket_id = 'product-images');

-- 8. Allow anon upload/delete of product images
CREATE POLICY "Anon upload images" ON storage.objects
    FOR INSERT WITH CHECK (bucket_id = 'product-images');

CREATE POLICY "Anon update images" ON storage.objects
    FOR UPDATE USING (bucket_id = 'product-images');

CREATE POLICY "Anon delete images" ON storage.objects
    FOR DELETE USING (bucket_id = 'product-images');
