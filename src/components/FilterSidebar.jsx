import React, { useState } from 'react';
import { ChevronDown, ChevronUp, X, SlidersHorizontal } from 'lucide-react';

const FilterSidebar = ({ 
  products = [],
  currentFilter, 
  onFilterChange, 
  priceRange, 
  onPriceRangeChange,
  selectedPlatform,
  onPlatformChange,
  selectedDelivery,
  onDeliveryChange,
  isMobileOpen,
  onMobileClose 
}) => {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    platform: false,
    delivery: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const categories = [
    { id: 'all', name: 'All Products', count: products.length },
    { id: 'Streaming', name: 'Streaming Services', count: products.filter(product => product.category === 'Streaming').length },
    { id: 'Gaming', name: 'Gaming Subscriptions', count: products.filter(product => product.category === 'Gaming').length },
    { id: 'Software', name: 'Software Licenses', count: products.filter(product => product.category === 'Software').length },
    { id: 'Other', name: 'Other', count: products.filter(product => product.category === 'Other').length }
  ];

  const priceRanges = [
    { id: 'all', label: 'All Prices', min: 0, max: 999999 },
    { id: 'under1000', label: 'Under 1000 DA', min: 0, max: 1000 },
    { id: '1000-2000', label: '1000 - 2000 DA', min: 1000, max: 2000 },
    { id: '2000-3000', label: '2000 - 3000 DA', min: 2000, max: 3000 },
    { id: 'over3000', label: 'Over 3000 DA', min: 3000, max: 999999 }
  ];

  const platforms = [
    { id: 'all', name: 'All Platforms' },
    { id: 'Netflix', name: 'Netflix' },
    { id: 'Spotify', name: 'Spotify' },
    { id: 'PlayStation', name: 'PlayStation' },
    { id: 'Xbox', name: 'Xbox' },
    { id: 'Adobe', name: 'Adobe' },
    { id: 'Microsoft', name: 'Microsoft' }
  ];

  const deliveryMethods = [
    { id: 'all', name: 'All Methods' },
    { id: 'email', name: 'Email Delivery' },
    { id: 'code', name: 'Code/Key Delivery' }
  ];

  const [customPriceMin, setCustomPriceMin] = useState('');
  const [customPriceMax, setCustomPriceMax] = useState('');

  const handlePriceRangeSelect = (range) => {
    onPriceRangeChange({ min: range.min, max: range.max });
    setCustomPriceMin('');
    setCustomPriceMax('');
  };

  const handleCustomPriceApply = () => {
    const min = parseInt(customPriceMin) || 0;
    const max = parseInt(customPriceMax) || 999999;
    onPriceRangeChange({ min, max });
  };

  const handleClearFilters = () => {
    onFilterChange('all');
    onPriceRangeChange({ min: 0, max: 999999 });
    onPlatformChange('all');
    onDeliveryChange('all');
    setCustomPriceMin('');
    setCustomPriceMax('');
  };

  const sidebarContent = (
    <div className="catalog-sidebar__content h-full flex flex-col">
      {/* Header */}
      <div className="catalog-sidebar__header flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={20} className="text-purple-600" />
          <h2 className="text-lg font-bold text-gray-800">Filters</h2>
        </div>
        {isMobileOpen && (
          <button
            onClick={onMobileClose}
            className="lg:hidden p-1 hover:bg-gray-100 rounded-full"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        
        {/* Clear Filters */}
        <button
          onClick={handleClearFilters}
          className="w-full py-2 px-4 text-sm font-medium text-purple-600 hover:bg-purple-50 rounded-lg border border-purple-200 transition-colors"
        >
          Clear All Filters
        </button>

        {/* Category Filter */}
        <div className="border-b border-gray-200 pb-4">
          <button
            onClick={() => toggleSection('category')}
            className="w-full flex items-center justify-between mb-3"
          >
            <h3 className="font-semibold text-gray-800">Category</h3>
            {expandedSections.category ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
          
          {expandedSections.category && (
            <div className="space-y-2">
              {categories.map(category => (
                <label
                  key={category.id}
                  className="flex items-center justify-between p-2 hover:bg-purple-50 rounded-lg cursor-pointer transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="category"
                      checked={currentFilter === category.id}
                      onChange={() => onFilterChange(category.id)}
                      className="w-4 h-4 text-purple-600 focus:ring-purple-500"
                    />
                    <span className="text-sm text-gray-700 group-hover:text-purple-600">
                      {category.name}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                    {category.count}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Price Range Filter */}
        <div className="border-b border-gray-200 pb-4">
          <button
            onClick={() => toggleSection('price')}
            className="w-full flex items-center justify-between mb-3"
          >
            <h3 className="font-semibold text-gray-800">Price Range</h3>
            {expandedSections.price ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
          
          {expandedSections.price && (
            <div className="space-y-3">
              {priceRanges.map(range => (
                <label
                  key={range.id}
                  className="flex items-center p-2 hover:bg-purple-50 rounded-lg cursor-pointer transition-colors group"
                >
                  <input
                    type="radio"
                    name="priceRange"
                    checked={priceRange.min === range.min && priceRange.max === range.max}
                    onChange={() => handlePriceRangeSelect(range)}
                    className="w-4 h-4 text-purple-600 focus:ring-purple-500"
                  />
                  <span className="ml-3 text-sm text-gray-700 group-hover:text-purple-600">
                    {range.label}
                  </span>
                </label>
              ))}
              
              {/* Custom Price Range */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm font-medium text-gray-700 mb-2">Custom Range</p>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={customPriceMin}
                    onChange={(e) => setCustomPriceMin(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <span className="text-gray-500">-</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={customPriceMax}
                    onChange={(e) => setCustomPriceMax(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <button
                  onClick={handleCustomPriceApply}
                  className="w-full mt-2 py-2 px-4 bg-purple-600 text-white text-sm font-medium rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Apply
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Platform Filter */}
        <div className="border-b border-gray-200 pb-4">
          <button
            onClick={() => toggleSection('platform')}
            className="w-full flex items-center justify-between mb-3"
          >
            <h3 className="font-semibold text-gray-800">Platform</h3>
            {expandedSections.platform ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
          
          {expandedSections.platform && (
            <div className="space-y-2">
              {platforms.map(platform => (
                <label
                  key={platform.id}
                  className="flex items-center p-2 hover:bg-purple-50 rounded-lg cursor-pointer transition-colors group"
                >
                  <input
                    type="radio"
                    name="platform"
                    checked={selectedPlatform === platform.id}
                    onChange={() => onPlatformChange(platform.id)}
                    className="w-4 h-4 text-purple-600 focus:ring-purple-500"
                  />
                  <span className="ml-3 text-sm text-gray-700 group-hover:text-purple-600">
                    {platform.name}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Delivery Method Filter */}
        <div className="pb-4">
          <button
            onClick={() => toggleSection('delivery')}
            className="w-full flex items-center justify-between mb-3"
          >
            <h3 className="font-semibold text-gray-800">Delivery Method</h3>
            {expandedSections.delivery ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
          
          {expandedSections.delivery && (
            <div className="space-y-2">
              {deliveryMethods.map(method => (
                <label
                  key={method.id}
                  className="flex items-center p-2 hover:bg-purple-50 rounded-lg cursor-pointer transition-colors group"
                >
                  <input
                    type="radio"
                    name="delivery"
                    checked={selectedDelivery === method.id}
                    onChange={() => onDeliveryChange(method.id)}
                    className="w-4 h-4 text-purple-600 focus:ring-purple-500"
                  />
                  <span className="ml-3 text-sm text-gray-700 group-hover:text-purple-600">
                    {method.name}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="catalog-sidebar hidden lg:block w-72 bg-white border-r border-gray-200 h-full sticky top-16">
        {sidebarContent}
      </div>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={onMobileClose}
          />
          <div className="catalog-sidebar catalog-sidebar--mobile lg:hidden fixed left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white z-50 shadow-2xl">
            {sidebarContent}
          </div>
        </>
      )}
    </>
  );
};

export default FilterSidebar;
