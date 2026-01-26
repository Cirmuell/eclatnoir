import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShoppingBag, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductDetailModal } from './ProductDetailModal';
import { Product } from '@/types/product';
import collectionNoirImg from '@/assets/collection-noir.jpg';
import collectionJardinImg from '@/assets/collection-jardin.jpg';
import collectionOudImg from '@/assets/collection-oud.jpg';

// Collection products for add to cart functionality
const collectionProducts: Product[] = [
  {
    id: 'collection-noir',
    name: 'Noir Collection Set',
    price: 895,
    image: collectionNoirImg,
    category: 'collection',
    description: 'The complete Noir Collection featuring three signature dark fragrances. Perfect for those who embrace mystery.',
    inStock: true,
    featured: true,
    scent: 'Oriental Dark',
    notes: {
      top: ['Black Pepper', 'Bergamot', 'Dark Spices'],
      heart: ['Oud', 'Black Rose', 'Incense'],
      base: ['Amber', 'Leather', 'Dark Musk']
    },
    size: '3 x 30ml',
    intensity: 'Very Intense'
  },
  {
    id: 'collection-jardin',
    name: 'Jardin Collection Set',
    price: 725,
    image: collectionJardinImg,
    category: 'collection',
    description: 'A fresh journey through secret gardens. Three verdant fragrances capturing the essence of dawn.',
    inStock: true,
    scent: 'Green Floral',
    notes: {
      top: ['Green Tea', 'Citrus', 'Fresh Herbs'],
      heart: ['White Flowers', 'Lily', 'Jasmine'],
      base: ['White Cedar', 'Moss', 'Clean Musk']
    },
    size: '3 x 30ml',
    intensity: 'Moderate'
  },
  {
    id: 'collection-oud',
    name: 'Oud Collection Set',
    price: 1295,
    image: collectionOudImg,
    category: 'collection',
    description: 'The pinnacle of luxury. Three rare oud compositions from the finest sources in the world.',
    inStock: true,
    featured: true,
    scent: 'Precious Oud',
    notes: {
      top: ['Royal Oud', 'Saffron', 'Rose de Mai'],
      heart: ['Aged Agarwood', 'Incense', 'Amber'],
      base: ['Sandalwood', 'Ambergris', 'Musk']
    },
    size: '3 x 30ml',
    intensity: 'Very Intense'
  }
];

interface CollectionShowcaseProps {
  onAddToCart?: (product: Product) => void;
}

export const CollectionShowcase = ({ onAddToCart }: CollectionShowcaseProps) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleAddToCart = (product: Product) => {
    if (onAddToCart) {
      onAddToCart(product);
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-card relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--accent)) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">
            Curated Excellence
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light mb-4">
            <span className="text-foreground">Our</span>{' '}
            <span className="text-gradient-gold">Collections</span>
          </h2>
          <div className="elegant-line w-24 mx-auto mt-6" />
        </motion.div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {collectionProducts.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
            >
              <div className="relative overflow-hidden aspect-[4/5]">
                <motion.img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                
                {/* Hover Actions */}
                <div className="absolute inset-0 bg-background/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                  <div className="flex flex-col gap-3">
                    <Button 
                      className="btn-luxury"
                      onClick={() => handleAddToCart(collection)}
                    >
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                    <Button 
                      variant="outline"
                      className="border-foreground/30 text-foreground hover:border-accent hover:text-accent uppercase tracking-widest text-xs"
                      onClick={() => setSelectedProduct(collection)}
                    >
                      <Eye className="h-3 w-3 mr-2" />
                      View Details
                    </Button>
                  </div>
                </div>
                
                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end pointer-events-none group-hover:opacity-0 transition-opacity duration-300">
                  <h3 className="font-display text-xl sm:text-2xl text-foreground mb-2">
                    {collection.name.replace(' Set', '')}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-2">
                    {collection.scent}
                  </p>
                  <p className="text-accent text-lg font-light">
                    ${collection.price}
                  </p>
                </div>
                
                {/* Border Accent */}
                <div className="absolute inset-0 border border-accent/0 group-hover:border-accent/30 transition-colors pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12 sm:mt-16"
        >
          <Link to="/shop">
            <Button className="btn-hero group">
              View All Products
              <ArrowRight className="ml-3 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />
    </section>
  );
};
