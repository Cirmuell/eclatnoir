import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PageTransition } from '@/components/PageTransition';
import { ShoppingCart } from '@/components/ShoppingCart';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/useCart';
import { motion } from 'framer-motion';
import { Gift, Star, ArrowRight, Sparkles, Crown } from 'lucide-react';
import { Product } from '@/types/product';
import { useNavigate } from 'react-router-dom';

import giftDiscoveryImg from '@/assets/gift-discovery.jpg';
import giftSignatureImg from '@/assets/gift-signature.jpg';
import giftUltimateImg from '@/assets/gift-ultimate.jpg';

const giftSets: Product[] = [
  {
    id: 'gift-discovery',
    name: 'Discovery Collection',
    price: 195,
    image: giftDiscoveryImg,
    category: 'collection',
    description: 'Experience our signature fragrances with this curated selection of five 10ml travel sprays. The perfect introduction to our house.',
    inStock: true,
    featured: true,
    size: '5 x 10ml'
  },
  {
    id: 'gift-signature',
    name: 'Signature Gift Set',
    price: 385,
    image: giftSignatureImg,
    category: 'collection',
    description: 'A full-size eau de parfum paired with matching body lotion and shower gel. Presented in our iconic black lacquer box.',
    inStock: true,
    featured: true,
    size: '100ml + 200ml + 200ml'
  },
  {
    id: 'gift-ultimate',
    name: 'Ultimate Luxury',
    price: 695,
    image: giftUltimateImg,
    category: 'collection',
    description: 'The complete experience: 100ml parfum, candle, body collection, and an exclusive leather travel case. Limited edition.',
    inStock: true,
    featured: true,
    size: 'Complete Set'
  }
];

const GiftSets = () => {
  const navigate = useNavigate();
  const { cartItems, isCartOpen, setIsCartOpen, handleAddToCart, handleUpdateQuantity, handleRemoveItem, cartItemCount } = useCart();

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  const features = [
    { icon: Gift, label: 'Luxury Packaging', description: 'Elegant black lacquer boxes' },
    { icon: Star, label: 'Complimentary Gift Wrap', description: 'Premium satin ribbons' },
    { icon: Sparkles, label: 'Personalization', description: 'Custom engraving available' },
    { icon: Crown, label: 'Free Express Delivery', description: 'Worldwide shipping' }
  ];

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <Header cartItemCount={cartItemCount} onCartClick={() => setIsCartOpen(true)} />
        
        <main className="pt-24 sm:pt-32 pb-16">
          <div className="container mx-auto px-4">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">The Art of Giving</p>
              <h1 className="text-4xl sm:text-5xl font-display font-light mb-4">
                Luxury <span className="text-gradient-gold">Gift Sets</span>
              </h1>
              <div className="elegant-line w-24 mx-auto mt-6 mb-6" />
              <p className="text-muted-foreground max-w-xl mx-auto">
                Beautifully curated collections presented in our signature packaging. 
                Each set tells a story of elegance and sophistication.
              </p>
            </motion.div>

            {/* Gift Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-20"
            >
              {features.map((feature, i) => (
                <motion.div 
                  key={feature.label} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="text-center group"
                >
                  <div className="w-14 h-14 mx-auto mb-4 border border-accent/30 flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                    <feature.icon className="w-6 h-6 text-accent" />
                  </div>
                  <p className="text-sm font-display mb-1">{feature.label}</p>
                  <p className="text-xs text-muted-foreground">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Gift Sets Grid */}
            <div className="grid md:grid-cols-3 gap-8 mb-20">
              {giftSets.map((set, index) => (
                <motion.div
                  key={set.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="bg-card border border-border/30 overflow-hidden group hover:border-accent/50 transition-all"
                >
                  <div className="aspect-square relative overflow-hidden">
                    <motion.img
                      src={set.image}
                      alt={set.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                    {index === 2 && (
                      <span className="absolute top-4 right-4 bg-accent text-background px-3 py-1 text-[10px] uppercase tracking-wider">
                        Limited Edition
                      </span>
                    )}
                  </div>
                  <div className="p-6">
                    <p className="text-accent text-[10px] uppercase tracking-widest mb-2">{set.size}</p>
                    <h3 className="text-xl font-display mb-3 group-hover:text-accent transition-colors">
                      {set.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-6 line-clamp-3">
                      {set.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-light">${set.price}</span>
                      <Button
                        onClick={() => handleAddToCart(set)}
                        className="btn-luxury"
                      >
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Why Gift Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border/30 p-8 sm:p-12 mb-16"
            >
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">The Perfect Present</p>
                  <h3 className="text-2xl sm:text-3xl font-display font-light mb-6">
                    A Gift That <span className="text-gradient-gold">Transcends</span>
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    Every Éclat Noir gift set is more than a present—it's an invitation 
                    into a world of unparalleled luxury. From the moment the recipient 
                    unwraps our signature black lacquer box, they embark on a sensory 
                    journey that will be remembered forever.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Our concierge team can personalize your gift with custom engraving, 
                    handwritten cards, and bespoke arrangements for any occasion.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-background border border-border/30 p-6 text-center">
                    <p className="text-3xl font-display text-accent mb-2">24h</p>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Express Delivery</p>
                  </div>
                  <div className="bg-background border border-border/30 p-6 text-center">
                    <p className="text-3xl font-display text-accent mb-2">100%</p>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Gift Wrapped</p>
                  </div>
                  <div className="bg-background border border-border/30 p-6 text-center">
                    <p className="text-3xl font-display text-accent mb-2">Free</p>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Personalization</p>
                  </div>
                  <div className="bg-background border border-border/30 p-6 text-center">
                    <p className="text-3xl font-display text-accent mb-2">30</p>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Day Returns</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Personalization CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-accent/5 border border-accent/20 p-8 sm:p-12 text-center"
            >
              <Gift className="w-12 h-12 text-accent mx-auto mb-6" />
              <h3 className="text-2xl font-display mb-4">Bespoke Gifting Service</h3>
              <p className="text-muted-foreground max-w-xl mx-auto mb-6">
                Looking for something truly unique? Our concierge team can create 
                a custom gift set tailored to your specifications.
              </p>
              <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-background">
                Contact Concierge
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          </div>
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

export default GiftSets;
