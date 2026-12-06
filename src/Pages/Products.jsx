import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Items from '../components/Items';
import NavBar from '../components/NavBar';
import FilterSidebar from '../components/FilterSidebar';
import { useCart } from '../Hooks/Hooks';
import { ArrowRight, Grid2X2, List, SlidersHorizontal, X } from 'lucide-react';

const Products = () => {
    const {
        ProductNumber,
        handleAddToCart,
        currentFilter,
        handleFilter,
        data,
        productsLoading,
        productsError,
    } = useCart();

    const [priceRange, setPriceRange] = useState({ min: 0, max: 999999 });
    const [selectedPlatform, setSelectedPlatform] = useState('all');
    const [selectedDelivery, setSelectedDelivery] = useState('all');
    const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
    const [viewMode, setViewMode] = useState('grid');
    const [sortBy, setSortBy] = useState('featured');

    const filteredProducts = useMemo(() => data.filter((product) => {
        const categoryMatch = currentFilter === 'all' || product.category === currentFilter;
        const priceMatch = product.price >= priceRange.min && product.price <= priceRange.max;
        const platformMatch = selectedPlatform === 'all' || product.platform === selectedPlatform;
        const deliveryMatch = selectedDelivery === 'all' || product.deliveryMethod === selectedDelivery;
        return categoryMatch && priceMatch && platformMatch && deliveryMatch;
    }), [data, currentFilter, priceRange, selectedPlatform, selectedDelivery]);

    const sortedProducts = useMemo(() => {
        const result = [...filteredProducts];
        if (sortBy === 'price-low') result.sort((a, b) => a.price - b.price);
        if (sortBy === 'price-high') result.sort((a, b) => b.price - a.price);
        if (sortBy === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
        if (sortBy === 'featured') result.sort((a, b) => (b.stars || 0) - (a.stars || 0));
        return result;
    }, [filteredProducts, sortBy]);

    const clearAllFilters = () => {
        handleFilter('all');
        setPriceRange({ min: 0, max: 999999 });
        setSelectedPlatform('all');
        setSelectedDelivery('all');
    };

    const hasActiveFilters = currentFilter !== 'all'
        || priceRange.min > 0 || priceRange.max < 999999
        || selectedPlatform !== 'all' || selectedDelivery !== 'all';

    return (
        <div className="catalog-page">
            <NavBar />

            <div className="catalog-layout">
                <FilterSidebar
                    products={data}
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

                <main className="catalog-main">
                    <div className="catalog-content">
                        <nav className="catalog-breadcrumb" aria-label="Breadcrumb">
                            <Link to="/">Home</Link><span>/</span><span>Collection</span>
                        </nav>

                        <div className="catalog-heading">
                            <div>
                                <span className="section-eyebrow">The Velorian collection</span>
                                <h1 className="catalog-title">Digital products</h1>
                                <p className="catalog-subtitle">
                                    {productsLoading ? 'Loading the collection…' : `${sortedProducts.length} ${sortedProducts.length === 1 ? 'product' : 'products'} to explore`}
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setIsMobileFilterOpen(true)}
                                className="catalog-filter-button lg:hidden"
                            >
                                <SlidersHorizontal size={16} /> Filters
                            </button>
                        </div>

                        <div className="catalog-toolbar">
                            <div className="catalog-toolbar__left">
                                <span className="catalog-results-count">{sortedProducts.length} results</span>
                                {hasActiveFilters && (
                                    <button type="button" className="catalog-clear-button" onClick={clearAllFilters}>
                                        Clear filters <X size={13} />
                                    </button>
                                )}
                            </div>
                            <div className="catalog-toolbar__right">
                                <label className="catalog-sort">
                                    <span>Sort by</span>
                                    <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                                        <option value="featured">Featured</option>
                                        <option value="price-low">Price: low to high</option>
                                        <option value="price-high">Price: high to low</option>
                                        <option value="name">Name: A to Z</option>
                                    </select>
                                </label>
                                <div className="catalog-view-toggle" aria-label="Product layout">
                                    <button
                                        type="button"
                                        onClick={() => setViewMode('grid')}
                                        className={viewMode === 'grid' ? 'is-active' : ''}
                                        aria-label="Grid view"
                                    ><Grid2X2 size={16} /></button>
                                    <button
                                        type="button"
                                        onClick={() => setViewMode('list')}
                                        className={viewMode === 'list' ? 'is-active' : ''}
                                        aria-label="List view"
                                    ><List size={17} /></button>
                                </div>
                            </div>
                        </div>

                        {hasActiveFilters && (
                            <div className="catalog-active-filters" aria-label="Active filters">
                                {currentFilter !== 'all' && <button onClick={() => handleFilter('all')}>{currentFilter}<X size={12} /></button>}
                                {(priceRange.min > 0 || priceRange.max < 999999) && (
                                    <button onClick={() => setPriceRange({ min: 0, max: 999999 })}>Price range<X size={12} /></button>
                                )}
                                {selectedPlatform !== 'all' && <button onClick={() => setSelectedPlatform('all')}>{selectedPlatform}<X size={12} /></button>}
                                {selectedDelivery !== 'all' && <button onClick={() => setSelectedDelivery('all')}>{selectedDelivery}<X size={12} /></button>}
                            </div>
                        )}

                        {productsLoading ? (
                            <div role="status" className="catalog-state"><span className="catalog-spinner" />Preparing your collection…</div>
                        ) : productsError ? (
                            <div role="alert" className="catalog-state catalog-state--error">
                                <p>{productsError}</p>
                                <button type="button" onClick={() => window.location.reload()} className="site-primary-button">Try again <ArrowRight size={15} /></button>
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
                            <div className="catalog-state">
                                <SlidersHorizontal size={24} />
                                <h2>No products match these filters</h2>
                                <p>Adjust your selection to see more of the collection.</p>
                                <button type="button" className="site-primary-button" onClick={clearAllFilters}>Clear filters</button>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Products;
