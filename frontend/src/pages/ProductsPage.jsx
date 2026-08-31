import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import ProductCard from '../components/common/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { 
  Filter, 
  X, 
  Search, 
  SlidersHorizontal, 
  ChevronDown, 
  Check, 
  RotateCcw, 
  Sparkles,
  ArrowUpDown
} from 'lucide-react';

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  
  // Filter lists
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  // Active filter values from URL
  const currentCategory = searchParams.get('category') || '';
  const currentSearch = searchParams.get('search') || '';
  const currentSort = searchParams.get('sort') || 'newest';
  const currentGender = searchParams.get('gender') || '';
  const currentBrand = searchParams.get('brand') || '';
  const currentMinPrice = searchParams.get('minPrice') || '';
  const currentMaxPrice = searchParams.get('maxPrice') || '';
  const currentColor = searchParams.get('color') || '';
  const currentSize = searchParams.get('size') || '';

  const colorsList = ['Black', 'White', 'Blue', 'Grey', 'Red', 'Navy Blue', 'Pink', 'Green', 'Yellow', 'Beige', 'Brown'];
  const sizesList = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', '36', '38', '40'];

  const priceRanges = [
    { label: 'All Prices', min: '', max: '' },
    { label: 'Under ₹1,000', min: '0', max: '1000' },
    { label: '₹1,000 - ₹2,000', min: '1000', max: '2000' },
    { label: '₹2,000 - ₹3,500', min: '2000', max: '3500' },
    { label: 'Above ₹3,500', min: '3500', max: '' }
  ];

  useEffect(() => {
    api.get('/categories').then(res => setCategories(res.data || [])).catch(console.error);
    api.get('/brands').then(res => setBrands(res.data || [])).catch(console.error);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams(searchParams);
        const res = await api.get(`/products?${queryParams.toString()}`);
        setProducts(res.data.products || []);
        setTotal(res.data.total || 0);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [searchParams]);

  const handleFilterChange = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value !== undefined && value !== null && value !== '') {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    newParams.delete('page');
    setSearchParams(newParams);
  };

  const handlePriceRange = (min, max) => {
    const newParams = new URLSearchParams(searchParams);
    if (min) newParams.set('minPrice', min); else newParams.delete('minPrice');
    if (max) newParams.set('maxPrice', max); else newParams.delete('maxPrice');
    newParams.delete('page');
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  const activeFilterCount = [
    currentCategory, 
    currentGender, 
    currentBrand, 
    currentMinPrice || currentMaxPrice, 
    currentColor, 
    currentSize, 
    currentSearch
  ].filter(Boolean).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-100 mb-8">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Fashion Catalog</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            {loading ? 'Searching curated catalog...' : `Showing ${total} items`}
          </p>
        </div>

        {/* Sort & Mobile Filter Toggle */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setMobileFilterOpen(true)}
            className="md:hidden flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-800 rounded-xl text-xs font-bold"
          >
            <Filter className="w-4 h-4" /> Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
          </button>

          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
            <select 
              value={currentSort}
              onChange={(e) => handleFilterChange('sort', e.target.value)}
              className="bg-transparent text-xs font-semibold text-gray-800 focus:outline-none cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-xs font-semibold text-gray-500 mr-1">Active filters:</span>
          {currentCategory && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-semibold">
              Category: {currentCategory}
              <button onClick={() => handleFilterChange('category', '')}><X className="w-3 h-3 hover:text-indigo-900" /></button>
            </span>
          )}
          {currentGender && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-semibold capitalize">
              Gender: {currentGender}
              <button onClick={() => handleFilterChange('gender', '')}><X className="w-3 h-3 hover:text-purple-900" /></button>
            </span>
          )}
          {currentBrand && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-pink-50 text-pink-700 rounded-full text-xs font-semibold">
              Brand: {currentBrand}
              <button onClick={() => handleFilterChange('brand', '')}><X className="w-3 h-3 hover:text-pink-900" /></button>
            </span>
          )}
          {(currentMinPrice || currentMaxPrice) && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-semibold">
              Price: ₹{currentMinPrice || '0'} - ₹{currentMaxPrice || 'Max'}
              <button onClick={() => handlePriceRange('', '')}><X className="w-3 h-3 hover:text-emerald-900" /></button>
            </span>
          )}
          {currentColor && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">
              Color: {currentColor}
              <button onClick={() => handleFilterChange('color', '')}><X className="w-3 h-3 hover:text-gray-900" /></button>
            </span>
          )}
          {currentSize && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">
              Size: {currentSize}
              <button onClick={() => handleFilterChange('size', '')}><X className="w-3 h-3 hover:text-gray-900" /></button>
            </span>
          )}
          {currentSearch && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs font-semibold">
              Search: "{currentSearch}"
              <button onClick={() => handleFilterChange('search', '')}><X className="w-3 h-3 hover:text-indigo-950" /></button>
            </span>
          )}
          <button 
            onClick={clearFilters}
            className="text-xs font-bold text-red-500 hover:text-red-700 ml-2 underline"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Layout: Sidebar + Grid */}
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-64 flex-shrink-0 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm space-y-6 sticky top-24">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <span className="font-bold text-gray-900 text-sm flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-indigo-600" /> Filters
              </span>
              {activeFilterCount > 0 && (
                <button onClick={clearFilters} className="text-xs text-indigo-600 font-semibold hover:underline">
                  Reset
                </button>
              )}
            </div>

            {/* Gender Filter */}
            <div>
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2.5">Gender</h4>
              <div className="grid grid-cols-3 gap-1.5">
                {['men', 'women', 'unisex'].map(g => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => handleFilterChange('gender', currentGender === g ? '' : g)}
                    className={`py-1.5 px-2 rounded-xl text-xs font-bold capitalize transition ${
                      currentGender === g 
                        ? 'bg-indigo-600 text-white shadow-sm' 
                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2.5">Category</h4>
              <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                <button
                  type="button"
                  onClick={() => handleFilterChange('category', '')}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold flex justify-between items-center transition ${
                    !currentCategory ? 'bg-indigo-50 text-indigo-700 font-bold' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <span>All Categories</span>
                  {!currentCategory && <Check className="w-3.5 h-3.5" />}
                </button>
                {categories.map(c => {
                  const isSelected = currentCategory.toLowerCase() === (c.slug || c.name).toLowerCase();
                  return (
                    <button
                      key={c._id || c.slug}
                      type="button"
                      onClick={() => handleFilterChange('category', isSelected ? '' : (c.slug || c.name.toLowerCase()))}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold flex justify-between items-center transition ${
                        isSelected ? 'bg-indigo-50 text-indigo-700 font-bold' : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <span className="truncate">{c.icon || '•'} {c.name}</span>
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Ranges */}
            <div>
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2.5">Price Range</h4>
              <div className="space-y-1.5">
                {priceRanges.map((r, idx) => {
                  const isSelected = currentMinPrice === r.min && currentMaxPrice === r.max;
                  return (
                    <label key={idx} className="flex items-center gap-2 text-xs font-medium text-gray-700 cursor-pointer hover:text-indigo-600">
                      <input 
                        type="radio" 
                        name="priceRange" 
                        checked={isSelected}
                        onChange={() => handlePriceRange(r.min, r.max)}
                        className="text-indigo-600 focus:ring-indigo-500"
                      />
                      <span>{r.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Brands Filter */}
            <div>
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2.5">Brand</h4>
              <div className="space-y-1 max-h-40 overflow-y-auto pr-1">
                {brands.map(b => {
                  const isSelected = currentBrand === b.name;
                  return (
                    <label key={b._id} className="flex items-center gap-2 text-xs font-medium text-gray-700 cursor-pointer hover:text-indigo-600">
                      <input 
                        type="checkbox" 
                        checked={isSelected}
                        onChange={() => handleFilterChange('brand', isSelected ? '' : b.name)}
                        className="rounded text-indigo-600 focus:ring-indigo-500"
                      />
                      <span className="truncate">{b.name}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Color Filter */}
            <div>
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2.5">Colors</h4>
              <div className="flex flex-wrap gap-1.5">
                {colorsList.map(c => {
                  const isSelected = currentColor.toLowerCase() === c.toLowerCase();
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => handleFilterChange('color', isSelected ? '' : c)}
                      className={`px-2 py-1 rounded-md text-[11px] font-semibold border transition ${
                        isSelected 
                          ? 'bg-gray-900 text-white border-gray-900' 
                          : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Filter */}
            <div>
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2.5">Sizes</h4>
              <div className="grid grid-cols-4 gap-1.5">
                {sizesList.map(s => {
                  const isSelected = currentSize === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => handleFilterChange('size', isSelected ? '' : s)}
                      className={`py-1 rounded-md text-xs font-bold border transition ${
                        isSelected 
                          ? 'bg-indigo-600 text-white border-indigo-600' 
                          : 'bg-white text-gray-700 border-gray-200 hover:border-indigo-300'
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>
        </aside>

        {/* Product Grid Area */}
        <main className="flex-1">
          {loading ? (
            <div className="py-24 flex flex-col items-center justify-center">
              <LoadingSpinner />
              <p className="text-xs font-semibold text-gray-400 mt-4">Loading fashion catalog...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white rounded-3xl border border-gray-200/80 p-12 text-center max-w-lg mx-auto shadow-sm">
              <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">No matching items found</h3>
              <p className="text-xs text-gray-500 mb-6">
                Try loosening your filters, searching with different keywords, or exploring other categories.
              </p>
              <button 
                onClick={clearFilters}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6">
              {products.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filter Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden md:hidden">
          <div onClick={() => setMobileFilterOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-xs bg-white shadow-2xl p-6 overflow-y-auto space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                <h3 className="font-bold text-gray-900 text-base">Filter Catalog</h3>
                <button onClick={() => setMobileFilterOpen(false)}><X className="w-5 h-5 text-gray-400" /></button>
              </div>

              {/* Gender */}
              <div>
                <h4 className="text-xs font-bold text-gray-700 uppercase mb-2">Gender</h4>
                <div className="grid grid-cols-3 gap-1.5">
                  {['men', 'women', 'unisex'].map(g => (
                    <button
                      key={g}
                      onClick={() => handleFilterChange('gender', currentGender === g ? '' : g)}
                      className={`py-1.5 rounded-lg text-xs font-bold capitalize ${currentGender === g ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700'}`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div>
                <h4 className="text-xs font-bold text-gray-700 uppercase mb-2">Category</h4>
                <div className="space-y-1 max-h-48 overflow-y-auto">
                  {categories.map(c => (
                    <button
                      key={c._id}
                      onClick={() => { handleFilterChange('category', c.slug || c.name.toLowerCase()); setMobileFilterOpen(false); }}
                      className="block w-full text-left py-1.5 text-xs font-semibold text-gray-700"
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl text-xs"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductsPage;
