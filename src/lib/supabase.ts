import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image_url: string;
  price: number;
  tags: string[];
  created_at: string;
}

export interface SearchHistory {
  id: string;
  uploaded_image_url: string;
  search_timestamp: string;
  results_count: number;
}
