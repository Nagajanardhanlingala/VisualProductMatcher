import { useState, useEffect } from 'react';
import { Search, Loader2 } from 'lucide-react';
import ImageUpload from './components/ImageUpload';
import SearchResults from './components/SearchResults';
import { supabase, Product } from './lib/supabase';
import { seedProducts } from './lib/seedProducts';
import { findSimilarProducts } from './lib/imageSimilarity';

function App() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [searchResults, setSearchResults] = useState<Array<Product & { similarity: number }>>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      await seedProducts();

      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      setProducts(data || []);
    } catch (error) {
      console.error('Error initializing app:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageSelect = (imageUrl: string) => {
    setUploadedImage(imageUrl);
    setHasSearched(false);
    setSearchResults([]);
  };

  const handleSearch = async () => {
    if (!uploadedImage) return;

    setIsSearching(true);
    setHasSearched(false);

    try {
      const results = await findSimilarProducts(uploadedImage, products);
      setSearchResults(results);
      setHasSearched(true);

      await supabase.from('search_history').insert({
        uploaded_image_url: uploadedImage,
        results_count: results.length
      });
    } catch (error) {
      console.error('Error searching for similar products:', error);
    } finally {
      setIsSearching(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Search className="w-10 h-10 text-blue-600" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Visual Product Matcher
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Upload an image to find visually similar products from our catalog
          </p>
        </header>

        {!hasSearched ? (
          <div className="max-w-2xl mx-auto">
            <ImageUpload
              onImageSelect={handleImageSelect}
              currentImage={uploadedImage}
            />

            {uploadedImage && (
              <div className="mt-6 text-center">
                <button
                  onClick={handleSearch}
                  disabled={isSearching}
                  className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium text-lg shadow-lg hover:shadow-xl flex items-center gap-2 mx-auto"
                >
                  {isSearching ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Searching...
                    </>
                  ) : (
                    <>
                      <Search className="w-5 h-5" />
                      Find Similar Products
                    </>
                  )}
                </button>
              </div>
            )}

            {products.length > 0 && (
              <div className="mt-16">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                  Browse Our Catalog
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {products.slice(0, 8).map(product => (
                    <div
                      key={product.id}
                      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
                    >
                      <div className="relative aspect-square overflow-hidden bg-gray-100">
                        <img
                          src={product.image_url}
                          alt={product.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="font-semibold text-gray-900 line-clamp-2 flex-1 text-sm">
                            {product.name}
                          </h3>
                          <span className="text-sm font-bold text-blue-600 whitespace-nowrap">
                            ${product.price.toFixed(2)}
                          </span>
                        </div>
                        <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium">
                          {product.category}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div>
            <SearchResults
              uploadedImage={uploadedImage!}
              results={searchResults}
            />

            <div className="text-center mt-8">
              <button
                onClick={() => {
                  setHasSearched(false);
                  setUploadedImage(null);
                  setSearchResults([]);
                }}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-white transition-colors font-medium shadow-md"
              >
                Start New Search
              </button>
            </div>
          </div>
        )}
      </div>

      <footer className="border-t border-gray-200 mt-16 py-8 bg-white">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>Visual Product Matcher - Find similar products instantly</p>
          <p className="text-sm mt-2">{products.length} products in catalog</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
