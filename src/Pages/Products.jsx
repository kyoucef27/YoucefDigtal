import React, { useState, useMemo } from 'react'
import Items from '../components/Items'
import NavBar from '../components/NavBar'
import FilterSidebar from '../components/FilterSidebar'
import { useCart } from '../Hooks/Hooks'
import { SlidersHorizontal, Grid, List } from 'lucide-react'

const Products = () => {
  const {
    ProductNumber,
    handleAddToCart,
    currentFilter,
    handleFilter,
    data,
    productsLoading,
    productsError
  } = useCart();
  
  const [priceRange, setPriceRange] = useState({ min: 0, max: 999999 });
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [selectedDelivery, setSelectedDelivery] = useState('all');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [sortBy, setSortBy] = useState('featured');

  // Filter products based on all criteria
  const filteredProducts = useMemo(() => {
    return data.filter(product => {
      const categoryMatch = currentFilter === 'all' || product.category === currentFilter;
      const priceMatch = product.price >= priceRange.min && product.price <= priceRange.max;
      const platformMatch = selectedPlatform === 'all' || product.platform === selectedPlatform;
      const deliveryMatch = selectedDelivery === 'all' || product.deliveryMethod === selectedDelivery;
      return categoryMatch && priceMatch && platformMatch && deliveryMatch;
    });
  }, [data, currentFilter, priceRange, selectedPlatform, selectedDelivery]);

  const sortedProducts = useMemo(() => {
    const result = [...filteredProducts];
    if (sortBy === 'price-low') result.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') result.sort((a, b) => b.price - a.price);
    if (sortBy === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'featured') result.sort((a, b) => (b.stars || 0) - (a.stars || 0));
    return result;
  }, [filteredProducts, sortBy]);
  
  return (          
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      
      <div className="flex justify-center h-[calc(100vh-64px)]">
        {/* Filter Sidebar */}
        <FilterSidebar 
          currentFilter={currentFilter}
          onFilterChange={handleFilter}
          priceRange={priceRange}
          onPriceRangeChange={setPriceRange}
          selectedPlatform={selectedPlatform}
          onPlatformChange={setSelectedPlatform}
          selectedDelivery={selectedDelivery}
          onDeliveryChange={setSelectedDelivery}
          isMobileOpen={isMobileFilterOpen}
          onMobileClose={() => setIsMobileFilterOpen(false)}
        />

        {/* Main Content */}
        <div className="flex-1 max-w-7xl overflow-y-auto">
          <div className="px-6 py-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-cyan-600">
                  Digital Products
                </h1>
                <p className="text-gray-600 mt-1">
                  {sortedProducts.length} {sortedProducts.length === 1 ? 'product' : 'products'} found
                </p>
              </div>

              <div className="flex items-center gap-3">
                {/* Mobile Filter Button */}
                <button
                  onClick={() => setIsMobileFilterOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <SlidersHorizontal size={18} />
                  <span className="font-medium">Filters</span>
                </button>

                {/* View Mode Toggle */}
                <div className="hidden sm:flex items-center bg-white border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-purple-600 text-white' : 'text-gray-600 hover:bg-gray-50'} transition-colors`}
                    title="Grid view"
                  >
                    <Grid size={18} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-purple-600 text-white' : 'text-gray-600 hover:bg-gray-50'} transition-colors`}
                    title="List view"
                  >
                    <List size={18} />
                  </button>
                </div>

                {/* Sort Dropdown */}
                <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </div>
            </div>

            {/* Active Filters */}
            {(currentFilter !== 'all' || priceRange.min > 0 || priceRange.max < 999999 || selectedPlatform !== 'all' || selectedDelivery !== 'all') && (
              <div className="flex flex-wrap items-center gap-2 mb-6 p-4 bg-white rounded-lg border border-gray-200">
                <span className="text-sm font-medium text-gray-700">Active filters:</span>
                
                {currentFilter !== 'all' && (
                  <span className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                    {currentFilter}
                    <button
                      onClick={() => handleFilter('all')}
                      className="hover:bg-purple-200 rounded-full p-0.5"
                    >
                      ×
                    </button>
                  </span>
                )}
                
                {(priceRange.min > 0 || priceRange.max < 999999) && (
                  <span className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                    {priceRange.min} - {priceRange.max} DA
                    <button
                      onClick={() => setPriceRange({ min: 0, max: 999999 })}
                      className="hover:bg-purple-200 rounded-full p-0.5"
                    >
                      ×
                    </button>
                  </span>
                )}
                
                {selectedPlatform !== 'all' && (
                  <span className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                    Platform: {selectedPlatform}
                    <button
                      onClick={() => setSelectedPlatform('all')}
                      className="hover:bg-purple-200 rounded-full p-0.5"
                    >
                      ×
                    </button>
                  </span>
                )}
                
                {selectedDelivery !== 'all' && (
                  <span className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                    Delivery: {selectedDelivery}
                    <button
                      onClick={() => setSelectedDelivery('all')}
                      className="hover:bg-purple-200 rounded-full p-0.5"
                    >
                      ×
                    </button>
                  </span>
                )}
                
                <button
                  onClick={() => {
                    handleFilter('all');
                    setPriceRange({ min: 0, max: 999999 });
                    setSelectedPlatform('all');
                    setSelectedDelivery('all');
                  }}
                  className="ml-auto text-sm text-purple-600 hover:text-purple-700 font-medium"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Products Grid/List */}
            {productsLoading ? (
              <div role="status" className="rounded-xl bg-white py-16 text-center text-gray-600">Loading products…</div>
            ) : productsError ? (
              <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-6 py-10 text-center text-red-700">
                <p>{productsError}</p>
                <button onClick={() => window.location.reload()} className="mt-4 rounded-lg bg-white px-4 py-2 font-semibold text-indigo-700 shadow">Try again</button>
              </div>
            ) : sortedProducts.length > 0 ? (
              <Items 
                onAddToCart={handleAddToCart} 
                filter={currentFilter} 
                ProductNumber={ProductNumber}
                products={sortedProducts}
                viewMode={viewMode}
              />
            ) : (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">No products found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your filters to see more results</p>
                <button
                  onClick={() => {
                    handleFilter('all');
                    setPriceRange({ min: 0, max: 999999 });
                    setSelectedPlatform('all');
                    setSelectedDelivery('all');
                  }}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg transition-all"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Products