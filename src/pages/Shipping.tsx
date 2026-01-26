import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PageTransition } from '@/components/PageTransition';
import { motion } from 'framer-motion';
import { Truck, Clock, Shield, Globe, Package, RefreshCw } from 'lucide-react';

const Shipping = () => {
  const shippingOptions = [
    {
      icon: Truck,
      title: 'Standard Shipping',
      description: '5-7 business days',
      price: 'Free over $150',
    },
    {
      icon: Clock,
      title: 'Express Shipping',
      description: '2-3 business days',
      price: '$15',
    },
    {
      icon: Globe,
      title: 'International',
      description: '7-14 business days',
      price: 'From $25',
    },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <Header cartItemCount={0} onCartClick={() => {}} />
        
        <main className="pt-24 sm:pt-32 pb-16">
          <div className="container mx-auto px-4 max-w-4xl">
            {/* Header */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">Delivery</p>
              <h1 className="text-4xl sm:text-5xl font-display font-light mb-4">
                Shipping <span className="text-gradient-gold">Information</span>
              </h1>
              <div className="elegant-line w-24 mx-auto mt-6" />
            </motion.div>

            {/* Shipping Options */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid sm:grid-cols-3 gap-6 mb-16"
            >
              {shippingOptions.map((option, index) => (
                <div 
                  key={option.title}
                  className="bg-card p-6 border border-border/30 text-center"
                >
                  <div className="inline-flex p-3 bg-accent/10 text-accent mb-4">
                    <option.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg mb-2">{option.title}</h3>
                  <p className="text-muted-foreground text-sm mb-2">{option.description}</p>
                  <p className="text-accent font-medium">{option.price}</p>
                </div>
              ))}
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-8"
            >
              <div className="bg-card p-8 border border-border/30">
                <div className="flex items-center gap-3 mb-4">
                  <Package className="h-5 w-5 text-accent" />
                  <h2 className="text-xl font-display">Packaging</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Each Éclat Noir fragrance is carefully packaged in our signature luxury box, 
                  wrapped in tissue paper and sealed with our embossed wax seal. Perfect for 
                  gifting or personal indulgence.
                </p>
              </div>

              <div className="bg-card p-8 border border-border/30">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="h-5 w-5 text-accent" />
                  <h2 className="text-xl font-display">Secure Shipping</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  All orders are shipped with full insurance and tracking. You'll receive 
                  email updates at every stage of delivery. Our fragrances are shipped in 
                  temperature-controlled packaging to ensure quality.
                </p>
              </div>

              <div className="bg-card p-8 border border-border/30">
                <div className="flex items-center gap-3 mb-4">
                  <RefreshCw className="h-5 w-5 text-accent" />
                  <h2 className="text-xl font-display">Returns Policy</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  If you're not completely satisfied with your purchase, you may return 
                  unopened items within 30 days for a full refund. Opened items may be 
                  exchanged within 14 days if defective.
                </p>
                <p className="text-sm text-muted-foreground">
                  Please contact our customer service team to initiate a return.
                </p>
              </div>
            </motion.div>
          </div>
        </main>
        
        <Footer />
      </div>
    </PageTransition>
  );
};

export default Shipping;
