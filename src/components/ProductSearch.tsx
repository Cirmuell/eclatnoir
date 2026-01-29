import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, SlidersHorizontal, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Product } from '@/types/product';
import { products } from '@/data/products';
import { Link } from 'react-router-dom';

interface ProductSearchProps {
  onProductSelect?: (product: Product) => void;
  className?: string;
}

const scentTypes = ['All', 'Oriental Woody', 'Amber Floral', 'Green Floral', 'Oud', 'Fresh Musky', 'Woody Aromatic', 'Rose', 'Oriental Spicy'];
const intensityLevels = ['All', 'Light', 'Moderate', 'Intense', 'Very Intense'];

export const ProductSearch = ({ onProductSelect, className = '' }: ProductSearchProps) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedScent, setSelectedScent] = useState('All');
  const [selectedIntensity, setSelectedIntensity] = useState('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 700]);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesQuery = query === '' || 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()) ||
        product.scent?.toLowerCase().includes(query.toLowerCase());
      
      const matchesScent = selectedScent === 'All' || product.scent === selectedScent;
      const matchesIntensity = selectedIntensity === 'All' || product.intensity === selectedIntensity;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];

      return matchesQuery && matchesScent && matchesIntensity && matchesPrice;
    });
  }, [query, selectedScent, selectedIntensity, priceRange]);

  const hasActiveFilters = selectedScent !== 'All' || selectedIntensity !== 'All' || priceRange[0] > 0 || priceRange[1] < 700;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setShowFilters(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleProductClick = (product: Product) => {
    onProductSelect?.(product);
    setIsOpen(false);
    setQuery('');
  };

  const clearFilters = () => {
    setSelectedScent('All');
    setSelectedIntensity('All');
    setPriceRange([0, 700]);
  };

  return (
    <div ref={searchRef} className={`relative ${className}`}>
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          ref={inputRef}
          type="text"
          placeholder="Search fragrances..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          className="pl-10 pr-20 bg-background border-border/50 focus:border-accent transition-colors"
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {query && (
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={() => setQuery('')}
            >
              <X className="h-3 w-3" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            className={`h-7 w-7 ${hasActiveFilters ? 'text-accent' : 'text-muted-foreground'}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 bg-card border border-border/50 shadow-xl z-50 max-h-[70vh] overflow-hidden flex flex-col"
          >
            {/* Filters Panel */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-b border-border/50 overflow-hidden"
                >
                  <div className="p-4 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase tracking-widest text-accent flex items-center gap-2">
                        <Sparkles className="h-3 w-3" />
                        Filters
                      </span>
                      {hasActiveFilters && (
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={clearFilters}
                          className="text-xs text-muted-foreground hover:text-foreground"
                        >
                          Clear All
                        </Button>
                      )}
                    </div>

                    {/* Scent Type */}
                    <div>
                      <label className="text-xs text-muted-foreground mb-2 block">Scent Type</label>
                      <div className="flex flex-wrap gap-2">
                        {scentTypes.map((scent) => (
                          <button
                            key={scent}
                            onClick={() => setSelectedScent(scent)}
                            className={`text-xs px-3 py-1.5 border transition-all ${
                              selectedScent === scent
                                ? 'border-accent bg-accent text-background'
                                : 'border-border/50 text-muted-foreground hover:text-foreground hover:border-foreground/50'
                            }`}
                          >
                            {scent}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Intensity */}
                    <div>
                      <label className="text-xs text-muted-foreground mb-2 block">Intensity</label>
                      <div className="flex flex-wrap gap-2">
                        {intensityLevels.map((intensity) => (
                          <button
                            key={intensity}
                            onClick={() => setSelectedIntensity(intensity)}
                            className={`text-xs px-3 py-1.5 border transition-all ${
                              selectedIntensity === intensity
                                ? 'border-accent bg-accent text-background'
                                : 'border-border/50 text-muted-foreground hover:text-foreground hover:border-foreground/50'
                            }`}
                          >
                            {intensity}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Price Range */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-xs text-muted-foreground">Price Range</label>
                        <span className="text-xs text-accent">${priceRange[0]} - ${priceRange[1]}</span>
                      </div>
                      <Slider
                        value={priceRange}
                        onValueChange={(value) => setPriceRange(value as [number, number])}
                        min={0}
                        max={700}
                        step={25}
                        className="w-full"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Results */}
            <div className="overflow-y-auto max-h-80 p-2">
              {filteredProducts.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground text-sm">No fragrances found</p>
                  {hasActiveFilters && (
                    <Button 
                      variant="link" 
                      onClick={clearFilters}
                      className="text-accent text-xs mt-2"
                    >
                      Clear filters
                    </Button>
                  )}
                </div>
              ) : (
                <div className="space-y-1">
                  {filteredProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03 }}
                    >
                      <Link
                        to="/shop"
                        onClick={() => handleProductClick(product)}
                        className="flex items-center gap-3 p-2 hover:bg-muted/50 transition-colors cursor-pointer group"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-12 h-14 object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-display text-sm group-hover:text-accent transition-colors truncate">
                            {product.name}
                          </p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                              {product.scent}
                            </span>
                            {product.intensity && (
                              <span className="text-[10px] px-1.5 py-0.5 border border-border/50 text-muted-foreground">
                                {product.intensity}
                              </span>
                            )}
                          </div>
                        </div>
                        <span className="text-sm font-light">${product.price}</span>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {filteredProducts.length > 0 && (
              <div className="border-t border-border/50 p-3 bg-muted/30">
                <Link
                  to="/shop"
                  onClick={() => setIsOpen(false)}
                  className="text-xs text-accent hover:text-accent/80 transition-colors flex items-center justify-center gap-1"
                >
                  View all {filteredProducts.length} results
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
