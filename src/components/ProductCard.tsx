import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard = ({ product, onAddToCart, onQuickView }: ProductCardProps) => {
  return (
    <div className="product-card group cursor-pointer" onClick={() => onQuickView(product)}>
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-64 md:h-72 object-cover group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
          <div className="flex space-x-2">
            <Button 
              size="sm" 
              className="btn-luxury"
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
            >
              <ShoppingCart className="h-4 w-4 mr-1" />
              Add to Cart
            </Button>
          </div>
        </div>

        {/* Wishlist Button */}
        <Button 
          size="icon" 
          variant="secondary" 
          className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-background/80 hover:bg-background"
          onClick={(e) => e.stopPropagation()}
        >
          <Heart className="h-4 w-4" />
        </Button>

        {/* Featured Badge */}
        {product.featured && (
          <span className="absolute top-3 left-3 bg-primary text-primary-foreground px-2 py-1 rounded-md text-xs font-medium">
            Featured
          </span>
        )}
      </div>

      {/* Product Info */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center space-x-1 text-amber-400">
            <Star className="h-4 w-4 fill-current" />
            <span className="text-sm text-muted-foreground">4.8</span>
          </div>
        </div>
        
        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
          {product.description}
        </p>
        
        {/* Colors or Scent Info */}
        {product.colors && (
          <div className="flex items-center space-x-1 mb-3">
            {product.colors.slice(0, 3).map((color, index) => (
              <div 
                key={index} 
                className="w-5 h-5 rounded-full border-2 border-white shadow-sm" 
                style={{ backgroundColor: color }}
              />
            ))}
            {product.colors.length > 3 && (
              <span className="text-xs text-muted-foreground ml-1">+{product.colors.length - 3}</span>
            )}
          </div>
        )}
        
        {product.scent && (
          <p className="text-xs text-primary font-medium mb-3">
            Scent: {product.scent}
          </p>
        )}
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-foreground">
            ${product.price}
          </span>
          <span className={`text-sm px-2 py-1 rounded-full ${
            product.inStock 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
      </div>
    </div>
  );
};