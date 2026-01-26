import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { ProductDetailModal } from '@/components/ProductDetailModal';
import { ShoppingCart } from '@/components/ShoppingCart';
import { PageTransition } from '@/components/PageTransition';
import { Product, CartItem } from '@/types/product';
import { products } from '@/data/products';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';

const Shop = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [filter, setFilter] = useState<'all' | 'perfume' | 'collection'>('all');
  const { toast } = useToast();

  const filteredProducts = products.filter(p => filter === 'all' || p.category === filter);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { product, quantity: 1 }];
    });
    toast({ title: "Added to cart", description: `${product.name} added.` });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity === 0) { setCartItems(prev => prev.filter(item => item.product.id !== productId)); return; }
    setCartItems(prev => prev.map(item => item.product.id === productId ? { ...item, quantity } : item));
  };

  const handleRemoveItem = (productId: string) => setCartItems(prev => prev.filter(item => item.product.id !== productId));
  const handleCheckout = () => toast({ title: "Checkout", description: "Sign in to complete your purchase.", variant: "destructive" });

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <Header cartItemCount={cartItems.reduce((s, i) => s + i.quantity, 0)} onCartClick={() => setIsCartOpen(true)} />
        <main className="pt-24 sm:pt-32 pb-16">
          <div className="container mx-auto px-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
              <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">Explore</p>
              <h1 className="text-4xl sm:text-5xl font-display font-light mb-4">All <span className="text-gradient-gold">Fragrances</span></h1>
              <div className="elegant-line w-24 mx-auto mt-6" />
            </motion.div>
            
            <div className="flex justify-center gap-4 mb-12">
              {['all', 'perfume', 'collection'].map(f => (
                <button 
                  key={f} 
                  onClick={() => setFilter(f as typeof filter)} 
                  className={`uppercase tracking-widest text-xs px-4 py-2 border transition-all ${
                    filter === f 
                      ? 'border-accent bg-accent text-background' 
                      : 'border-border/50 text-muted-foreground hover:text-foreground hover:border-foreground/50'
                  }`}
                >
                  {f === 'all' ? 'All' : f === 'perfume' ? 'Eau de Parfum' : 'Collections'}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <ProductCard product={product} onAddToCart={handleAddToCart} onQuickView={setSelectedProduct} />
                </motion.div>
              ))}
            </div>
          </div>
        </main>
        <Footer />
        <ShoppingCart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cartItems={cartItems} onUpdateQuantity={handleUpdateQuantity} onRemoveItem={handleRemoveItem} onCheckout={handleCheckout} />
        <ProductDetailModal product={selectedProduct} isOpen={!!selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={handleAddToCart} />
      </div>
    </PageTransition>
  );
};

export default Shop;