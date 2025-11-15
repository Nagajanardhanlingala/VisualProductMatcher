/*
  # Visual Product Matcher - Database Schema

  ## Overview
  This migration creates the core database structure for the Visual Product Matcher application.

  ## New Tables
  
  ### 1. `products`
  Stores the product catalog with images and metadata for visual matching.
  - `id` (uuid, primary key) - Unique product identifier
  - `name` (text) - Product name
  - `category` (text) - Product category for filtering
  - `description` (text) - Product description
  - `image_url` (text) - URL to product image
  - `price` (numeric) - Product price
  - `tags` (text[]) - Array of searchable tags
  - `created_at` (timestamptz) - Record creation timestamp

  ### 2. `search_history`
  Tracks user searches for analytics and potential future features.
  - `id` (uuid, primary key) - Unique search identifier
  - `uploaded_image_url` (text) - URL of the uploaded search image
  - `search_timestamp` (timestamptz) - When the search was performed
  - `results_count` (integer) - Number of results returned

  ## Security
  - Enable RLS on all tables
  - `products` table is publicly readable (no authentication required)
  - `search_history` table is publicly insertable for anonymous search tracking
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  description text DEFAULT '',
  image_url text NOT NULL,
  price numeric(10, 2) DEFAULT 0,
  tags text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS search_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  uploaded_image_url text NOT NULL,
  search_timestamp timestamptz DEFAULT now(),
  results_count integer DEFAULT 0
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE search_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Products are publicly readable"
  ON products FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Search history is publicly insertable"
  ON search_history FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_price ON products(price);
CREATE INDEX IF NOT EXISTS idx_search_history_timestamp ON search_history(search_timestamp DESC);