import { useState } from 'react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { ProductGrid } from '@/components/ProductGrid';
import { CollectionShowcase } from '@/components/CollectionShowcase';
import { BrandStory } from '@/components/BrandStory';
import { BrandVideo } from '@/components/BrandVideo';
import { Footer } from '@/components/Footer';
import { ShoppingCart } from '@/components/ShoppingCart';
import { ProductDetailModal } from '@/components/ProductDetailModal';
import { PageTransition } from '@/components/PageTransition';
import { Product, CartItem } from '@/types/product';
import { products } from '@/data/products';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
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
    if (quantity === 0) { handleRemoveItem(productId); return; }
    setCartItems(prev => prev.map(item => item.product.id === productId ? { ...item, quantity } : item));
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleQuickView = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCheckout = () => {
    toast({ title: "Checkout", description: "Sign in to complete your purchase.", variant: "destructive" });
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <Header cartItemCount={cartItemCount} onCartClick={() => setIsCartOpen(true)} />
        <main>
          <HeroSection />
          <ProductGrid products={products} onAddToCart={handleAddToCart} onQuickView={handleQuickView} />
          <BrandVideo />
          <CollectionShowcase />
          <BrandStory />
        </main>
        <Footer />
        <ShoppingCart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cartItems={cartItems} onUpdateQuantity={handleUpdateQuantity} onRemoveItem={handleRemoveItem} onCheckout={handleCheckout} />
        <ProductDetailModal 
          product={selectedProduct} 
          isOpen={!!selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
          onAddToCart={handleAddToCart} 
        />
      </div>
    </PageTransition>
  );
};

export default Index;