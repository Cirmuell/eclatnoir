import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PageTransition } from '@/components/PageTransition';
import { motion } from 'framer-motion';

const Terms = () => {
  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <Header cartItemCount={0} onCartClick={() => {}} />
        
        <main className="pt-24 sm:pt-32 pb-16">
          <div className="container mx-auto px-4 max-w-3xl">
            {/* Header */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">Legal</p>
              <h1 className="text-4xl sm:text-5xl font-display font-light mb-4">
                Terms of <span className="text-gradient-gold">Service</span>
              </h1>
              <div className="elegant-line w-24 mx-auto mt-6 mb-6" />
              <p className="text-muted-foreground text-sm">Last updated: January 2024</p>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-8"
            >
              <section className="bg-card p-8 border border-border/30">
                <h2 className="text-xl font-display mb-4">1. Agreement to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing or using the Éclat Noir website, you agree to be bound by these Terms 
                  of Service and all applicable laws and regulations. If you do not agree with any 
                  of these terms, you are prohibited from using this site.
                </p>
              </section>

              <section className="bg-card p-8 border border-border/30">
                <h2 className="text-xl font-display mb-4">2. Products and Pricing</h2>
                <p className="text-muted-foreground leading-relaxed">
                  All products are subject to availability. We reserve the right to discontinue any 
                  product at any time. Prices are subject to change without notice. We make every 
                  effort to display accurate pricing, but errors may occur.
                </p>
              </section>

              <section className="bg-card p-8 border border-border/30">
                <h2 className="text-xl font-display mb-4">3. Orders and Payment</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to refuse or cancel any order for any reason. Payment must 
                  be received before your order is processed. We accept major credit cards and 
                  other payment methods as displayed at checkout.
                </p>
              </section>

              <section className="bg-card p-8 border border-border/30">
                <h2 className="text-xl font-display mb-4">4. Shipping and Delivery</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Shipping times are estimates and are not guaranteed. We are not responsible for 
                  delays caused by shipping carriers, customs, or other factors beyond our control. 
                  Risk of loss passes to you upon delivery to the carrier.
                </p>
              </section>

              <section className="bg-card p-8 border border-border/30">
                <h2 className="text-xl font-display mb-4">5. Returns and Refunds</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Unopened products may be returned within 30 days for a full refund. Opened 
                  products cannot be returned unless defective. Return shipping costs are the 
                  responsibility of the customer unless the return is due to our error.
                </p>
              </section>

              <section className="bg-card p-8 border border-border/30">
                <h2 className="text-xl font-display mb-4">6. Intellectual Property</h2>
                <p className="text-muted-foreground leading-relaxed">
                  All content on this website, including text, images, logos, and designs, is the 
                  property of Éclat Noir and is protected by copyright and trademark laws. You may 
                  not reproduce, distribute, or create derivative works without our permission.
                </p>
              </section>

              <section className="bg-card p-8 border border-border/30">
                <h2 className="text-xl font-display mb-4">7. Limitation of Liability</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Éclat Noir shall not be liable for any indirect, incidental, special, or 
                  consequential damages arising from your use of this website or our products. 
                  Our total liability shall not exceed the amount you paid for the product.
                </p>
              </section>

              <section className="bg-card p-8 border border-border/30">
                <h2 className="text-xl font-display mb-4">8. Governing Law</h2>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms shall be governed by and construed in accordance with the laws of 
                  France, without regard to its conflict of law provisions. Any disputes shall 
                  be resolved in the courts of Paris, France.
                </p>
              </section>

              <section className="bg-card p-8 border border-border/30">
                <h2 className="text-xl font-display mb-4">9. Contact</h2>
                <p className="text-muted-foreground leading-relaxed">
                  For questions about these Terms of Service, please contact us at:<br />
                  <span className="text-foreground">legal@eclatnoir.com</span>
                </p>
              </section>
            </motion.div>
          </div>
        </main>
        
        <Footer />
      </div>
    </PageTransition>
  );
};

export default Terms;
