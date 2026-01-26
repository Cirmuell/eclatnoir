import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CollectionShowcase } from '@/components/CollectionShowcase';
import { ShoppingCart } from '@/components/ShoppingCart';
import { PageTransition } from '@/components/PageTransition';
import { motion } from 'framer-motion';
import { Product, CartItem } from '@/types/product';
import { useToast } from '@/hooks/use-toast';

const Collections = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { toast } = useToast();

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.product.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    toast({ title: "Added to cart", description: `${product.name} has been added.` });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity === 0) { setCartItems(prev => prev.filter(item => item.product.id !== productId)); return; }
    setCartItems(prev => prev.map(item => item.product.id === productId ? { ...item, quantity } : item));
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <Header cartItemCount={cartItemCount} onCartClick={() => setIsCartOpen(true)} />
        <main className="pt-24 sm:pt-32">
          <div className="container mx-auto px-4 mb-16">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
              <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">Curated</p>
              <h1 className="text-4xl sm:text-5xl font-display font-light mb-4">Our <span className="text-gradient-gold">Collections</span></h1>
              <div className="elegant-line w-24 mx-auto mt-6 mb-6" />
              <p className="text-muted-foreground max-w-xl mx-auto">Each collection tells a unique story, crafted with passion and precision.</p>
            </motion.div>
          </div>
          <CollectionShowcase onAddToCart={handleAddToCart} />
        </main>
        <Footer />
        <ShoppingCart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cartItems={cartItems} onUpdateQuantity={handleUpdateQuantity} onRemoveItem={handleRemoveItem} onCheckout={() => toast({ title: "Checkout", description: "Sign in to complete your purchase." })} />
      </div>
    </PageTransition>
  );
};

export default Collections;