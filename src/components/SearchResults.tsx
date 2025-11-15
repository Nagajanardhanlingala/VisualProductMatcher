import { useState, useMemo } from 'react';
import { Product } from '../lib/supabase';
import ProductCard from './ProductCard';
import { SlidersHorizontal, X } from 'lucide-react';

interface SearchResultsProps {
  uploadedImage: string;
  results: Array<Product & { similarity: number }>;
}

export default function SearchResults({ uploadedImage, results }: SearchResultsProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [minSimilarity, setMinSimilarity] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(1000);
  const [sortBy, setSortBy] = useState<'similarity' | 'price-low' | 'price-high'>('similarity');

  const categories = useMemo(() => {
    const cats = new Set(results.map(p => p.category));
    return ['all', ...Array.from(cats)];
  }, [results]);

  const filteredAndSortedResults = useMemo(() => {
    let filtered = results.filter(product => {
      if (product.similarity < minSimilarity) return false;
      if (selectedCategory !== 'all' && product.category !== selectedCategory) return false;
      if (product.price > maxPrice) return false;
      return true;
    });

    filtered.sort((a, b) => {
      if (sortBy === 'similarity') {
        return b.similarity - a.similarity;
      } else if (sortBy === 'price-low') {
        return a.price - b.price;
      } else {
        return b.price - a.price;
      }
    });

    return filtered;
  }, [results, minSimilarity, selectedCategory, maxPrice, sortBy]);

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="mb-8 flex flex-col lg:flex-row gap-6">
        <div className="lg:w-1/3">
          <div className="bg-white rounded-lg shadow-md p-4 sticky top-4">
            <h3 className="font-semibold text-gray-900 mb-3">Search Image</h3>
            <img
              src={uploadedImage}
              alt="Search query"
              className="w-full h-auto max-h-64 object-contain rounded-lg border border-gray-200"
            />
          </div>
        </div>

        <div className="lg:w-2/3">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Similar Products
              </h2>
              <p className="text-gray-600 mt-1">
                {filteredAndSortedResults.length} results found
              </p>
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <SlidersHorizontal className="w-5 h-5" />
              Filters
            </button>
          </div>

          {showFilters && (
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Filters</h3>
                <button
                  onClick={() => setShowFilters(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sort By
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="similarity">Best Match</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Minimum Similarity: {minSimilarity}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={minSimilarity}
                    onChange={(e) => setMinSimilarity(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>
                        {cat === 'all' ? 'All Categories' : cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max Price: ${maxPrice}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    step="50"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>

                <button
                  onClick={() => {
                    setMinSimilarity(0);
                    setSelectedCategory('all');
                    setMaxPrice(1000);
                    setSortBy('similarity');
                  }}
                  className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          )}

          {filteredAndSortedResults.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <p className="text-gray-600 text-lg">
                No products match your filters. Try adjusting them.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filteredAndSortedResults.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  showSimilarity={true}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
