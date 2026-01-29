import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, Facebook, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const Footer = () => {
  return (
    <footer className="bg-card border-t border-border/30 relative">
      {/* Newsletter Section */}
      <div className="border-b border-border/30">
        <div className="container mx-auto px-4 py-12 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">
              Newsletter
            </p>
            <h3 className="text-2xl sm:text-3xl font-display font-light mb-4">
              Join the <span className="text-gradient-gold">Inner Circle</span>
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              Be the first to discover new creations, exclusive offers, and the art of fine perfumery.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input 
                type="email" 
                placeholder="Your email address"
                className="bg-background border-border/50 placeholder:text-muted-foreground/50 text-center sm:text-left"
              />
              <Button className="btn-luxury group whitespace-nowrap">
                Subscribe
                <ArrowRight className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <h2 className="text-2xl font-display font-bold tracking-wide">
                <span className="text-gradient-gold">ÉCLAT</span>
                <span className="text-foreground/80 font-light ml-1">NOIR</span>
              </h2>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Artisan parfumerie since 1892. Crafting exceptional fragrances 
              from the world's rarest ingredients.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="uppercase tracking-widest text-xs text-accent mb-4">Shop</h4>
            <ul className="space-y-3">
              <li><Link to="/shop" className="text-muted-foreground hover:text-foreground transition-colors text-sm">All Fragrances</Link></li>
              <li><Link to="/collections" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Collections</Link></li>
              <li><Link to="/gift-sets" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Gift Sets</Link></li>
              <li><Link to="/orders" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Track Order</Link></li>
            </ul>
          </div>

          {/* Maison */}
          <div>
            <h4 className="uppercase tracking-widest text-xs text-accent mb-4">Maison</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Our Story</Link></li>
              <li><Link to="/about#craftsmanship" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Craftsmanship</Link></li>
              <li><Link to="/about#ingredients" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Ingredients</Link></li>
              <li><Link to="/about#sustainability" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Sustainability</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="uppercase tracking-widest text-xs text-accent mb-4">Support</h4>
            <ul className="space-y-3">
              <li><Link to="/contact" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Contact</Link></li>
              <li><Link to="/shipping" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Shipping</Link></li>
              <li><Link to="/faq" className="text-muted-foreground hover:text-foreground transition-colors text-sm">FAQ</Link></li>
              <li><Link to="/orders" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Order Tracking</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border/30">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
            <p>© 2024 Éclat Noir. All rights reserved.</p>
            <div className="flex gap-6">
              <Link to="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};