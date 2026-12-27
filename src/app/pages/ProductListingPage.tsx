import { useState } from 'react';
import { motion } from 'motion/react';
import { Filter, Grid, List, Star, Heart, ChevronDown, X, ArrowLeft } from 'lucide-react';
import { useApp } from '../App';
import { products } from '../data/mockData';

type Props = {
  navigate: (page: string, productId?: string) => void;
};

export function ProductListingPage({ navigate }: Props) {
  const { toggleWishlist, wishlist, addToCart } = useApp();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    gender: [] as string[],
    category: [] as string[],
    priceRange: [0, 10000] as [number, number],
    size: [] as string[],
    fabric: [] as string[],
    occasion: [] as string[],
  });
  const [sortBy, setSortBy] = useState('featured');

  const toggleFilter = (filterType: keyof typeof filters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: (prev[filterType] as string[]).includes(value)
        ? (prev[filterType] as string[]).filter(v => v !== value)
        : [...(prev[filterType] as string[]), value]
    }));
  };

  let filteredProducts = [...products];

  if (filters.gender.length > 0) {
    filteredProducts = filteredProducts.filter(p => filters.gender.includes(p.gender));
  }
  if (filters.category.length > 0) {
    filteredProducts = filteredProducts.filter(p => filters.category.includes(p.category));
  }

  if (sortBy === 'price-low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <div className="sticky top-0 z-40 glass-card border-b border-slate-200/50 dark:border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('landing')}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ArrowLeft size={20} />
              </button>
              <div>
                <h1 className="text-2xl font-serif text-slate-900 dark:text-slate-100">
                  All Products
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {filteredProducts.length} products found
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 rounded-full glass-card hover:shadow-md transition-all"
              >
                <Filter size={18} />
                <span className="hidden sm:inline">Filters</span>
              </button>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 rounded-full glass-card focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
              <div className="hidden sm:flex gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === 'grid'
                      ? 'bg-blue-600 text-white'
                      : 'glass-card'
                  }`}
                >
                  <Grid size={18} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === 'list'
                      ? 'bg-blue-600 text-white'
                      : 'glass-card'
                  }`}
                >
                  <List size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-6">
          {/* Filters Sidebar */}
          <div
            className={`${
              showFilters ? 'block' : 'hidden'
            } md:block w-full md:w-64 shrink-0`}
          >
            <div className="glass-card rounded-2xl p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-semibold text-slate-900 dark:text-slate-100">
                  Filters
                </h2>
                <button
                  className="md:hidden"
                  onClick={() => setShowFilters(false)}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6">
                <FilterSection
                  title="Gender"
                  options={['men', 'women', 'unisex']}
                  selected={filters.gender}
                  onToggle={(val) => toggleFilter('gender', val)}
                />
                <FilterSection
                  title="Category"
                  options={['Casual', 'Festive', 'Wedding', 'Designer', 'Ethnic']}
                  selected={filters.category}
                  onToggle={(val) => toggleFilter('category', val)}
                />
                <FilterSection
                  title="Size"
                  options={['XS', 'S', 'M', 'L', 'XL', 'XXL']}
                  selected={filters.size}
                  onToggle={(val) => toggleFilter('size', val)}
                />
              </div>
            </div>
          </div>

          {/* Products Grid/List */}
          <div className="flex-1">
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'space-y-4'
              }
            >
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={
                    viewMode === 'grid'
                      ? 'glass-card rounded-2xl overflow-hidden group cursor-pointer'
                      : 'glass-card rounded-2xl overflow-hidden group cursor-pointer flex gap-4 p-4'
                  }
                >
                  <div
                    className={
                      viewMode === 'grid'
                        ? 'relative'
                        : 'relative w-40 h-52 shrink-0'
                    }
                    onClick={() => navigate('product-detail', product.id)}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className={
                        viewMode === 'grid'
                          ? 'w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-500'
                          : 'w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-500'
                      }
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product.id);
                      }}
                      className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white"
                    >
                      <Heart
                        size={18}
                        className={
                          wishlist.includes(product.id)
                            ? 'fill-red-500 text-red-500'
                            : 'text-slate-700'
                        }
                      />
                    </button>
                    {product.originalPrice && (
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-red-500 text-white text-xs font-semibold">
                        {Math.round(
                          ((product.originalPrice - product.price) /
                            product.originalPrice) *
                            100
                        )}
                        % OFF
                      </div>
                    )}
                  </div>

                  <div
                    className={viewMode === 'grid' ? 'p-4' : 'flex-1'}
                    onClick={() => navigate('product-detail', product.id)}
                  >
                    <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2 group-hover:text-blue-600 transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl font-bold text-slate-900 dark:text-slate-100">
                        ₹{product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-slate-500 line-through">
                          ₹{product.originalPrice}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-slate-600 dark:text-slate-400 mb-3">
                      <Star size={14} className="fill-amber-400 text-amber-400" />
                      <span>{product.rating}</span>
                      <span>({product.reviews})</span>
                    </div>
                    {viewMode === 'list' && (
                      <>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 line-clamp-2">
                          {product.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {product.sizes.slice(0, 5).map((size) => (
                            <span
                              key={size}
                              className="px-2 py-1 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                            >
                              {size}
                            </span>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterSection({
  title,
  options,
  selected,
  onToggle,
}: {
  title: string;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="border-b border-slate-200 dark:border-slate-700 pb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full mb-3"
      >
        <span className="font-medium text-slate-900 dark:text-slate-100">
          {title}
        </span>
        <ChevronDown
          size={18}
          className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      {isOpen && (
        <div className="space-y-2">
          {options.map((option) => (
            <label
              key={option}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={selected.includes(option)}
                onChange={() => onToggle(option)}
                className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-slate-700 dark:text-slate-300 group-hover:text-blue-600 capitalize">
                {option}
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
