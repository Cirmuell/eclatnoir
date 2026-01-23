import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CollectionShowcase } from '@/components/CollectionShowcase';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { ShoppingCart } from '@/components/ShoppingCart';

const Collections = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Header cartItemCount={0} onCartClick={() => setIsCartOpen(true)} />
      <main className="pt-24 sm:pt-32">
        <div className="container mx-auto px-4 mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">Curated</p>
            <h1 className="text-4xl sm:text-5xl font-display font-light mb-4">Our <span className="text-gradient-gold">Collections</span></h1>
            <div className="elegant-line w-24 mx-auto mt-6 mb-6" />
            <p className="text-muted-foreground max-w-xl mx-auto">Each collection tells a unique story, crafted with passion and precision.</p>
          </motion.div>
        </div>
        <CollectionShowcase />
      </main>
      <Footer />
      <ShoppingCart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cartItems={[]} onUpdateQuantity={() => {}} onRemoveItem={() => {}} onCheckout={() => {}} />
    </div>
  );
};

export default Collections;