import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { ProductGrid } from '@/components/ProductGrid';
import { CollectionShowcase } from '@/components/CollectionShowcase';
import { BrandStory } from '@/components/BrandStory';
import { Footer } from '@/components/Footer';
import { ShoppingCart } from '@/components/ShoppingCart';
import { PageTransition } from '@/components/PageTransition';
import { products } from '@/data/products';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';

const Index = () => {
  const navigate = useNavigate();
  const { 
    cartItems, 
    isCartOpen, 
    setIsCartOpen, 
    handleAddToCart, 
    handleUpdateQuantity, 
    handleRemoveItem, 
    cartItemCount 
  } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <Header cartItemCount={cartItemCount} onCartClick={() => setIsCartOpen(true)} />
        <main>
          <HeroSection />
          <ProductGrid 
            products={products} 
            onAddToCart={handleAddToCart}
            isInWishlist={isInWishlist}
            onToggleWishlist={toggleWishlist}
          />
          <CollectionShowcase onAddToCart={handleAddToCart} />
          <BrandStory />
        </main>
        <Footer />
        <ShoppingCart 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          cartItems={cartItems} 
          onUpdateQuantity={handleUpdateQuantity} 
          onRemoveItem={handleRemoveItem} 
          onCheckout={handleCheckout} 
        />
      </div>
    </PageTransition>
  );
};

export default Index;