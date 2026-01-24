import { useState } from 'react';
import { X, Heart, Minus, Plus, Sparkles } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Product } from '@/types/product';
import { motion, AnimatePresence } from 'framer-motion';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

const sizeOptions = [
  { size: '30ml', priceMultiplier: 0.5 },
  { size: '50ml', priceMultiplier: 0.75 },
  { size: '75ml', priceMultiplier: 0.9 },
  { size: '100ml', priceMultiplier: 1 },
];

export const ProductDetailModal = ({ product, isOpen, onClose, onAddToCart }: ProductDetailModalProps) => {
  const [selectedSize, setSelectedSize] = useState('100ml');
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!product) return null;

  const selectedSizeOption = sizeOptions.find(s => s.size === selectedSize);
  const calculatedPrice = Math.round(product.price * (selectedSizeOption?.priceMultiplier || 1));

  const images = [product.image, product.image, product.image]; // Simulated gallery

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl w-[95vw] p-0 bg-card border-border/50 overflow-hidden max-h-[90vh] overflow-y-auto">
        <VisuallyHidden>
          <DialogTitle>{product.name}</DialogTitle>
        </VisuallyHidden>
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 text-foreground/60 hover:text-accent transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid md:grid-cols-2 gap-0">
          {/* Image Gallery */}
          <div className="relative bg-background/50 p-4 sm:p-8">
            {/* Main Image */}
            <motion.div 
              className="aspect-square overflow-hidden mb-4"
              key={activeImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <img 
                src={images[activeImageIndex]} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            {/* Thumbnail Gallery */}
            <div className="flex gap-2 justify-center">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImageIndex(index)}
                  className={`w-16 h-16 sm:w-20 sm:h-20 overflow-hidden border-2 transition-all ${
                    activeImageIndex === index 
                      ? 'border-accent' 
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Featured Badge */}
            {product.featured && (
              <div className="absolute top-6 left-6 sm:top-10 sm:left-10 flex items-center gap-2 bg-accent/90 text-accent-foreground px-3 py-1">
                <Sparkles className="h-3 w-3" />
                <span className="text-[10px] uppercase tracking-widest font-medium">Featured</span>
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="p-6 sm:p-10 flex flex-col">
            {/* Category & Name */}
            <div className="mb-6">
              <p className="text-accent uppercase tracking-[0.3em] text-xs mb-2">{product.scent}</p>
              <h2 className="text-3xl sm:text-4xl font-display font-light text-foreground mb-3">{product.name}</h2>
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            </div>

            {/* Fragrance Notes */}
            {product.notes && (
              <div className="mb-8">
                <h3 className="text-xs uppercase tracking-widest text-foreground/70 mb-4">Fragrance Notes</h3>
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-accent block mb-2">Top Notes</span>
                    <div className="flex flex-wrap gap-2">
                      {product.notes.top.map((note, i) => (
                        <span key={i} className="text-xs px-3 py-1.5 border border-border/50 text-foreground/80 bg-background/50">
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-accent block mb-2">Heart Notes</span>
                    <div className="flex flex-wrap gap-2">
                      {product.notes.heart.map((note, i) => (
                        <span key={i} className="text-xs px-3 py-1.5 border border-border/50 text-foreground/80 bg-background/50">
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-accent block mb-2">Base Notes</span>
                    <div className="flex flex-wrap gap-2">
                      {product.notes.base.map((note, i) => (
                        <span key={i} className="text-xs px-3 py-1.5 border border-border/50 text-foreground/80 bg-background/50">
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Intensity */}
            {product.intensity && (
              <div className="mb-6">
                <h3 className="text-xs uppercase tracking-widest text-foreground/70 mb-3">Intensity</h3>
                <div className="flex items-center gap-3">
                  <div className="flex gap-1">
                    {['Light', 'Moderate', 'Intense', 'Very Intense'].map((level, i) => (
                      <div 
                        key={level}
                        className={`w-8 h-2 ${
                          ['Light', 'Moderate', 'Intense', 'Very Intense'].indexOf(product.intensity || '') >= i 
                            ? 'bg-accent' 
                            : 'bg-border'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">{product.intensity}</span>
                </div>
              </div>
            )}

            {/* Size Selection */}
            <div className="mb-6">
              <h3 className="text-xs uppercase tracking-widest text-foreground/70 mb-3">Size</h3>
              <div className="flex flex-wrap gap-2">
                {sizeOptions.map((option) => (
                  <button
                    key={option.size}
                    onClick={() => setSelectedSize(option.size)}
                    className={`px-4 py-2 text-xs uppercase tracking-wider border transition-all ${
                      selectedSize === option.size
                        ? 'border-accent bg-accent text-accent-foreground'
                        : 'border-border/50 text-foreground/70 hover:border-accent/50 hover:text-foreground'
                    }`}
                  >
                    {option.size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <h3 className="text-xs uppercase tracking-widest text-foreground/70 mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 border border-border/50 text-foreground/70 hover:border-accent hover:text-accent transition-colors"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="text-lg font-light w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 border border-border/50 text-foreground/70 hover:border-accent hover:text-accent transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Price & Actions */}
            <div className="mt-auto pt-6 border-t border-border/30">
              <div className="flex items-end justify-between mb-6">
                <div>
                  <span className="text-3xl sm:text-4xl font-light text-foreground">${calculatedPrice}</span>
                  <span className="text-sm text-muted-foreground ml-2">/ {selectedSize}</span>
                </div>
                {product.inStock ? (
                  <span className="text-xs text-accent uppercase tracking-wider">In Stock</span>
                ) : (
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Coming Soon</span>
                )}
              </div>
              
              <div className="flex gap-3">
                <Button 
                  className="flex-1 btn-luxury py-4"
                  onClick={() => onAddToCart(product)}
                  disabled={!product.inStock}
                >
                  Add to Cart
                </Button>
                <Button 
                  variant="outline"
                  className="px-4 border-border/50 text-foreground/70 hover:border-accent hover:text-accent"
                >
                  <Heart className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
