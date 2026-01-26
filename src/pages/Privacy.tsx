import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PageTransition } from '@/components/PageTransition';
import { motion } from 'framer-motion';

const Privacy = () => {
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
                Privacy <span className="text-gradient-gold">Policy</span>
              </h1>
              <div className="elegant-line w-24 mx-auto mt-6 mb-6" />
              <p className="text-muted-foreground text-sm">Last updated: January 2024</p>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="prose prose-invert max-w-none space-y-8"
            >
              <section className="bg-card p-8 border border-border/30">
                <h2 className="text-xl font-display mb-4">1. Information We Collect</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We collect information you provide directly to us, such as when you create an account, 
                  make a purchase, subscribe to our newsletter, or contact us for support. This may include 
                  your name, email address, shipping address, payment information, and phone number.
                </p>
              </section>

              <section className="bg-card p-8 border border-border/30">
                <h2 className="text-xl font-display mb-4">2. How We Use Your Information</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>Process and fulfill your orders</li>
                  <li>Send you order confirmations and shipping updates</li>
                  <li>Respond to your comments, questions, and requests</li>
                  <li>Send you marketing communications (with your consent)</li>
                  <li>Analyze trends and improve our website and services</li>
                </ul>
              </section>

              <section className="bg-card p-8 border border-border/30">
                <h2 className="text-xl font-display mb-4">3. Information Sharing</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We do not sell, trade, or otherwise transfer your personal information to third parties 
                  without your consent, except as necessary to process your orders (such as payment processors 
                  and shipping carriers) or as required by law.
                </p>
              </section>

              <section className="bg-card p-8 border border-border/30">
                <h2 className="text-xl font-display mb-4">4. Data Security</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We implement appropriate security measures to protect your personal information against 
                  unauthorized access, alteration, disclosure, or destruction. All payment transactions 
                  are encrypted using SSL technology.
                </p>
              </section>

              <section className="bg-card p-8 border border-border/30">
                <h2 className="text-xl font-display mb-4">5. Cookies</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We use cookies and similar tracking technologies to enhance your browsing experience, 
                  analyze site traffic, and understand where our visitors come from. You can control 
                  cookie preferences through your browser settings.
                </p>
              </section>

              <section className="bg-card p-8 border border-border/30">
                <h2 className="text-xl font-display mb-4">6. Your Rights</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You have the right to access, correct, or delete your personal information. You may 
                  also opt out of marketing communications at any time. To exercise these rights, 
                  please contact us at privacy@eclatnoir.com.
                </p>
              </section>

              <section className="bg-card p-8 border border-border/30">
                <h2 className="text-xl font-display mb-4">7. Contact Us</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have any questions about this Privacy Policy, please contact us at:<br />
                  <span className="text-foreground">privacy@eclatnoir.com</span>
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

export default Privacy;
