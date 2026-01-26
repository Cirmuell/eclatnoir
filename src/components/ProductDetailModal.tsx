import { useState, useRef } from 'react';
import { X, Heart, Minus, Plus, Sparkles, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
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
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const imageRef = useRef<HTMLDivElement>(null);

  if (!product) return null;

  const selectedSizeOption = sizeOptions.find(s => s.size === selectedSize);
  const calculatedPrice = Math.round(product.price * (selectedSizeOption?.priceMultiplier || 1));

  // Create gallery with variations (in real app, these would be different angles)
  const images = [product.image, product.image, product.image];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current || !isZoomed) return;
    
    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  };

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl w-[95vw] p-0 bg-card border-border/50 overflow-hidden max-h-[95vh] overflow-y-auto">
        <VisuallyHidden>
          <DialogTitle>{product.name}</DialogTitle>
        </VisuallyHidden>
        
        {/* Close Button */}
        <motion.button 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-3 bg-background/80 backdrop-blur-sm rounded-full text-foreground/60 hover:text-accent hover:bg-background transition-all duration-300"
        >
          <X className="h-5 w-5" />
        </motion.button>

        <div className="grid md:grid-cols-2 gap-0">
          {/* Image Gallery with Zoom */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative bg-background/50 p-4 sm:p-8"
          >
            {/* Main Image with Zoom */}
            <div 
              ref={imageRef}
              className="relative aspect-square overflow-hidden mb-4 cursor-zoom-in group"
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
              onClick={() => setIsZoomed(!isZoomed)}
            >
              <AnimatePresence mode="wait">
                <motion.img 
                  key={activeImageIndex}
                  src={images[activeImageIndex]} 
                  alt={product.name}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ 
                    opacity: 1, 
                    scale: isZoomed ? 2 : 1,
                    transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              
              {/* Zoom Indicator */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: isZoomed ? 0 : 1 }}
                className="absolute bottom-4 right-4 bg-background/80 backdrop-blur-sm px-3 py-2 rounded-full flex items-center gap-2 text-xs text-foreground/70"
              >
                <ZoomIn className="h-3 w-3" />
                <span>Hover to zoom</span>
              </motion.div>

              {/* Navigation Arrows */}
              <button
                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-background/80 backdrop-blur-sm rounded-full text-foreground/60 hover:text-accent hover:bg-background transition-all opacity-0 group-hover:opacity-100"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); nextImage(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-background/80 backdrop-blur-sm rounded-full text-foreground/60 hover:text-accent hover:bg-background transition-all opacity-0 group-hover:opacity-100"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            
            {/* Thumbnail Gallery */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex gap-3 justify-center"
            >
              {images.map((img, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveImageIndex(index)}
                  className={`w-16 h-16 sm:w-20 sm:h-20 overflow-hidden border-2 transition-all duration-300 ${
                    activeImageIndex === index 
                      ? 'border-accent shadow-lg shadow-accent/20' 
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </motion.button>
              ))}
            </motion.div>

            {/* Featured Badge */}
            {product.featured && (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="absolute top-6 left-6 sm:top-10 sm:left-10 flex items-center gap-2 bg-accent/90 text-accent-foreground px-4 py-2"
              >
                <Sparkles className="h-3 w-3" />
                <span className="text-[10px] uppercase tracking-widest font-medium">Featured</span>
              </motion.div>
            )}
          </motion.div>

          {/* Product Details */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-6 sm:p-10 flex flex-col"
          >
            {/* Category & Name */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-6"
            >
              <p className="text-accent uppercase tracking-[0.3em] text-xs mb-2">{product.scent}</p>
              <h2 className="text-3xl sm:text-4xl font-display font-light text-foreground mb-3">{product.name}</h2>
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            </motion.div>

            {/* Fragrance Notes */}
            {product.notes && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-8"
              >
                <h3 className="text-xs uppercase tracking-widest text-foreground/70 mb-4">Fragrance Notes</h3>
                <div className="space-y-4">
                  {['top', 'heart', 'base'].map((noteType, i) => (
                    <motion.div
                      key={noteType}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                    >
                      <span className="text-[10px] uppercase tracking-wider text-accent block mb-2">
                        {noteType === 'top' ? 'Top Notes' : noteType === 'heart' ? 'Heart Notes' : 'Base Notes'}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {product.notes[noteType as keyof typeof product.notes].map((note, j) => (
                          <motion.span 
                            key={j} 
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5 + i * 0.1 + j * 0.05 }}
                            className="text-xs px-3 py-1.5 border border-border/50 text-foreground/80 bg-background/50 hover:border-accent/50 transition-colors"
                          >
                            {note}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Intensity */}
            {product.intensity && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mb-6"
              >
                <h3 className="text-xs uppercase tracking-widest text-foreground/70 mb-3">Intensity</h3>
                <div className="flex items-center gap-3">
                  <div className="flex gap-1">
                    {['Light', 'Moderate', 'Intense', 'Very Intense'].map((level, i) => (
                      <motion.div 
                        key={level}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 0.6 + i * 0.1 }}
                        className={`w-8 h-2 origin-left ${
                          ['Light', 'Moderate', 'Intense', 'Very Intense'].indexOf(product.intensity || '') >= i 
                            ? 'bg-accent' 
                            : 'bg-border'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">{product.intensity}</span>
                </div>
              </motion.div>
            )}

            {/* Size Selection */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mb-6"
            >
              <h3 className="text-xs uppercase tracking-widest text-foreground/70 mb-3">Size</h3>
              <div className="flex flex-wrap gap-2">
                {sizeOptions.map((option, i) => (
                  <motion.button
                    key={option.size}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + i * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedSize(option.size)}
                    className={`px-4 py-2 text-xs uppercase tracking-wider border transition-all ${
                      selectedSize === option.size
                        ? 'border-accent bg-accent text-accent-foreground shadow-lg shadow-accent/20'
                        : 'border-border/50 text-foreground/70 hover:border-accent/50 hover:text-foreground'
                    }`}
                  >
                    {option.size}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Quantity */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mb-8"
            >
              <h3 className="text-xs uppercase tracking-widest text-foreground/70 mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 border border-border/50 text-foreground/70 hover:border-accent hover:text-accent transition-colors"
                >
                  <Minus className="h-4 w-4" />
                </motion.button>
                <span className="text-lg font-light w-8 text-center">{quantity}</span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 border border-border/50 text-foreground/70 hover:border-accent hover:text-accent transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </motion.button>
              </div>
            </motion.div>

            {/* Price & Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-auto pt-6 border-t border-border/30"
            >
              <div className="flex items-end justify-between mb-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 }}
                >
                  <span className="text-3xl sm:text-4xl font-light text-foreground">${calculatedPrice}</span>
                  <span className="text-sm text-muted-foreground ml-2">/ {selectedSize}</span>
                </motion.div>
                {product.inStock ? (
                  <motion.span 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="text-xs text-accent uppercase tracking-wider flex items-center gap-1"
                  >
                    <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                    In Stock
                  </motion.span>
                ) : (
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Coming Soon</span>
                )}
              </div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="flex gap-3"
              >
                <Button 
                  className="flex-1 btn-luxury py-4"
                  onClick={() => {
                    onAddToCart(product);
                    onClose();
                  }}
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
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
