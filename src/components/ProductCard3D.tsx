import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ShoppingCart } from 'lucide-react';
import { Product } from '@/types/product';

interface ProductCard3DProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const sizeOptions = ['30ml', '50ml', '75ml', '100ml'];
const colorOptions = [
  { name: 'Classic', color: 'hsl(var(--accent))' },
  { name: 'Noir', color: 'hsl(120 10% 15%)' },
  { name: 'Rose', color: 'hsl(350 70% 60%)' },
  { name: 'Vert', color: 'hsl(150 64% 25%)' },
];

export const ProductCard3D = ({ product, onAddToCart }: ProductCard3DProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('100ml');
  const [selectedColor, setSelectedColor] = useState(colorOptions[0].name);
  const cardRef = useRef<HTMLDivElement>(null);

  // Simulated gallery images (would be product images array in production)
  const images = [product.image, product.image, product.image];

  const handleViewDetails = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFlipped(true);
  };

  const handleFlipBack = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFlipped(false);
    setCurrentImageIndex(0);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentImageIndex < images.length - 1) {
      setCurrentImageIndex(prev => prev + 1);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentImageIndex > 0) {
      setCurrentImageIndex(prev => prev - 1);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
  };

  return (
    <div 
      className="perspective-[800px] w-full max-w-[340px] h-[500px] mx-auto"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <motion.div
        ref={cardRef}
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{
          rotateY: isFlipped ? 180 : isHovered ? -5 : 0,
        }}
        transition={{ 
          duration: isFlipped ? 0.6 : 0.3,
          ease: [0.23, 1, 0.32, 1]
        }}
        onHoverStart={() => !isFlipped && setIsHovered(true)}
        onHoverEnd={() => !isFlipped && setIsHovered(false)}
      >
        {/* Front of Card */}
        <div 
          className={`absolute inset-0 bg-card border border-border/30 overflow-hidden transition-all duration-300 ${
            isHovered && !isFlipped ? 'shadow-luxury' : 'shadow-card'
          }`}
          style={{ 
            backfaceVisibility: 'hidden',
            transform: isHovered && !isFlipped ? 'translateY(-5px)' : 'translateY(0)'
          }}
        >
          {/* Shadow gradient on hover */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-background/20 pointer-events-none z-[2]"
            animate={{ opacity: isHovered && !isFlipped ? 1 : 0 }}
          />

          {/* Product Image */}
          <div className="relative h-[280px] overflow-hidden">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
            
            {/* Image Overlay */}
            <motion.div 
              className="absolute inset-0 bg-accent/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered && !isFlipped ? 0.7 : 0 }}
              transition={{ duration: 0.3 }}
            />

            {/* View Details Button */}
            <motion.button
              onClick={handleViewDetails}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-foreground text-foreground hover:bg-foreground hover:text-accent px-6 py-3 uppercase tracking-widest text-xs font-bold transition-colors z-10"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ 
                opacity: isHovered && !isFlipped ? 1 : 0,
                scale: isHovered && !isFlipped ? 1 : 0.9
              }}
              transition={{ duration: 0.2 }}
            >
              View Details
            </motion.button>
          </div>

          {/* Product Stats */}
          <motion.div 
            className="absolute bottom-0 left-0 right-0 bg-card p-6"
            animate={{ 
              y: isHovered && !isFlipped ? -80 : 0 
            }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-lg font-medium text-foreground">{product.name}</h3>
                <p className="text-sm text-muted-foreground">{product.scent}</p>
              </div>
              <span className="text-lg font-semibold text-accent">${product.price}</span>
            </div>

            {/* Expanded Options */}
            <motion.div
              className="mt-4 space-y-4"
              initial={{ opacity: 0, height: 0 }}
              animate={{ 
                opacity: isHovered && !isFlipped ? 1 : 0,
                height: isHovered && !isFlipped ? 'auto' : 0
              }}
              transition={{ duration: 0.3 }}
            >
              <div>
                <span className="text-xs font-bold text-foreground uppercase tracking-wider">Sizes</span>
                <p className="text-xs text-muted-foreground mt-1">{sizeOptions.join(', ')}</p>
              </div>
              
              <div>
                <span className="text-xs font-bold text-foreground uppercase tracking-wider">Colors</span>
                <div className="flex gap-2 mt-2">
                  {colorOptions.map((option) => (
                    <button
                      key={option.name}
                      onClick={(e) => { e.stopPropagation(); setSelectedColor(option.name); }}
                      className={`w-4 h-4 rounded-full border transition-transform hover:scale-110 ${
                        selectedColor === option.name ? 'ring-2 ring-accent ring-offset-2 ring-offset-card' : 'border-border/50'
                      }`}
                      style={{ backgroundColor: option.color }}
                      title={option.name}
                    />
                  ))}
                </div>
              </div>

              {/* Add to Cart Button */}
              <motion.button
                onClick={handleAddToCart}
                className="w-full flex items-center justify-center gap-2 bg-accent text-accent-foreground py-3 uppercase tracking-widest text-xs font-bold hover:bg-accent/90 transition-colors mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: isHovered && !isFlipped ? 1 : 0 }}
                transition={{ delay: 0.1 }}
              >
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Featured Badge */}
          {product.featured && (
            <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-1 text-[10px] uppercase tracking-widest font-medium z-10">
              Featured
            </div>
          )}
        </div>

        {/* Back of Card */}
        <div 
          className="absolute inset-0 bg-card border border-border/30 overflow-hidden shadow-luxury"
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          {/* Shadow gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-background/20 via-transparent to-transparent pointer-events-none z-[3]" />

          {/* Image Carousel */}
          <div className="relative w-full h-full">
            <motion.div 
              className="flex h-full"
              animate={{ x: `-${currentImageIndex * 100}%` }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              {images.map((img, index) => (
                <div key={index} className="min-w-full h-full flex-shrink-0">
                  <img 
                    src={img} 
                    alt={`${product.name} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </motion.div>

            {/* Carousel Controls */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-2 z-10">
              <motion.button
                onClick={prevImage}
                className={`w-12 h-14 flex items-center justify-center bg-muted/80 hover:bg-muted transition-all ${
                  currentImageIndex === 0 ? 'opacity-50 cursor-not-allowed' : ''
                }`}
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: isFlipped ? 0 : -30, opacity: isFlipped ? 1 : 0 }}
                transition={{ delay: 0.3, duration: 0.2 }}
                disabled={currentImageIndex === 0}
              >
                <ChevronLeft className="w-5 h-5 text-accent" />
              </motion.button>
              
              <motion.button
                onClick={nextImage}
                className={`w-12 h-14 flex items-center justify-center bg-muted/80 hover:bg-muted transition-all ${
                  currentImageIndex === images.length - 1 ? 'opacity-50 cursor-not-allowed' : ''
                }`}
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: isFlipped ? 0 : 30, opacity: isFlipped ? 1 : 0 }}
                transition={{ delay: 0.3, duration: 0.2 }}
                disabled={currentImageIndex === images.length - 1}
              >
                <ChevronRight className="w-5 h-5 text-accent" />
              </motion.button>
            </div>

            {/* Close/Flip Back Button */}
            <motion.button
              onClick={handleFlipBack}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center cursor-pointer z-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: isFlipped ? 1 : 0 }}
              transition={{ delay: 0.4 }}
            >
              <motion.div 
                className="absolute w-6 h-0.5 bg-muted-foreground hover:bg-foreground transition-colors"
                animate={{ rotate: isFlipped ? 45 : 0 }}
              />
              <motion.div 
                className="absolute w-6 h-0.5 bg-muted-foreground hover:bg-foreground transition-colors"
                animate={{ rotate: isFlipped ? 135 : 0 }}
              />
            </motion.button>

            {/* Image Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={(e) => { e.stopPropagation(); setCurrentImageIndex(index); }}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentImageIndex ? 'bg-accent' : 'bg-foreground/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
