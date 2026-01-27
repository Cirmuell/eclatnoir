import { Heart, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Product } from '@/types/product';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  isInWishlist?: boolean;
  onToggleWishlist?: (productId: string, productName: string) => void;
}

export const ProductCard = ({ 
  product, 
  onAddToCart, 
  onQuickView,
  isInWishlist = false,
  onToggleWishlist
}: ProductCardProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="product-card group cursor-pointer" 
      onClick={() => onQuickView(product)}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-[3/4]">
        <motion.img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6 }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
        
        {/* Overlay Actions - Improved contrast */}
        <div className="absolute inset-0 bg-background/70 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-3"
          >
            <Button 
              className="bg-accent text-background hover:bg-accent/90 font-medium uppercase tracking-widest text-xs px-6 py-3"
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
            >
              Add to Cart
            </Button>
            <Button 
              variant="outline"
              className="border-foreground bg-background/80 text-foreground hover:bg-foreground hover:text-background uppercase tracking-widest text-xs"
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
            >
              <Eye className="h-3 w-3 mr-2" />
              Quick View
            </Button>
          </motion.div>
        </div>

        {/* Wishlist Button */}
        <Button 
          size="icon" 
          variant="ghost" 
          className={`absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm ${
            isInWishlist 
              ? 'text-accent bg-background/80 hover:bg-background' 
              : 'text-foreground bg-background/60 hover:bg-background/80 hover:text-accent'
          }`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist?.(product.id, product.name);
          }}
        >
          <Heart className={`h-4 w-4 ${isInWishlist ? 'fill-accent' : ''}`} />
        </Button>

        {/* Featured Badge */}
        {product.featured && (
          <span className="absolute top-3 left-3 bg-accent text-accent-foreground px-3 py-1 text-[10px] font-medium uppercase tracking-widest">
            Featured
          </span>
        )}

        {/* Out of Stock */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-background/70 flex items-center justify-center">
            <span className="text-foreground/70 uppercase tracking-widest text-xs">Coming Soon</span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4 sm:p-6">
        <div className="mb-2">
          <p className="text-accent text-[10px] uppercase tracking-[0.2em] mb-1">
            {product.scent}
          </p>
          <h3 className="font-display text-lg sm:text-xl text-foreground group-hover:text-accent transition-colors">
            {product.name}
          </h3>
        </div>
        
        <p className="text-muted-foreground text-xs sm:text-sm mb-4 line-clamp-2 font-light">
          {product.description}
        </p>
        
        {/* Notes Preview */}
        {product.notes && (
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            {product.notes.top.slice(0, 2).map((note, index) => (
              <span 
                key={index}
                className="text-[10px] px-2 py-1 border border-border/50 text-muted-foreground"
              >
                {note}
              </span>
            ))}
          </div>
        )}
        
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xl sm:text-2xl font-light text-foreground">
              ${product.price}
            </span>
            {product.size && (
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
                {product.size}
              </span>
            )}
          </div>
          
          {product.intensity && (
            <div className="text-right">
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider block mb-1">
                Intensity
              </span>
              <div className="flex gap-0.5">
                {['Light', 'Moderate', 'Intense', 'Very Intense'].map((level, i) => (
                  <div 
                    key={level}
                    className={`w-2 h-2 ${
                      ['Light', 'Moderate', 'Intense', 'Very Intense'].indexOf(product.intensity || '') >= i 
                        ? 'bg-accent' 
                        : 'bg-border'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};