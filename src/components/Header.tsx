import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, User, X } from 'lucide-react';
import siteLogo from '@/assets/site-logo.png';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductSearch } from './ProductSearch';

interface HeaderProps {
  cartItemCount: number;
  onCartClick: () => void;
}

export const Header = ({ cartItemCount, onCartClick }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsSearchOpen(false);
  }, [location]);

  // Close search on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    if (isSearchOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSearchOpen]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const navLinks = [
    { href: '/collections', label: 'Collections' },
    { href: '/shop', label: 'Shop' },
    { href: '/about', label: 'Maison' },
    { href: '/profile', label: 'Profile' },
  ];

  // Hamburger icon animation variants
  const topLineVariants = {
    closed: { rotate: 0, y: 0 },
    open: { rotate: 45, y: 6 }
  };
  
  const middleLineVariants = {
    closed: { opacity: 1, x: 0 },
    open: { opacity: 0, x: -20 }
  };
  
  const bottomLineVariants = {
    closed: { rotate: 0, y: 0 },
    open: { rotate: -45, y: -6 }
  };

  return (
    <>
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'glass-dark py-3' 
            : 'bg-transparent py-4 md:py-6'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Modern Hamburger Menu Toggle */}
            <button 
              className="md:hidden relative w-10 h-10 flex items-center justify-center focus:outline-none z-[60]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className="w-6 h-5 relative flex flex-col justify-between">
                <motion.span
                  variants={topLineVariants}
                  animate={isMenuOpen ? 'open' : 'closed'}
                  transition={{ duration: 0.3 }}
                  className="absolute top-0 left-0 w-full h-0.5 bg-foreground origin-center"
                />
                <motion.span
                  variants={middleLineVariants}
                  animate={isMenuOpen ? 'open' : 'closed'}
                  transition={{ duration: 0.3 }}
                  className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-0.5 bg-foreground"
                />
                <motion.span
                  variants={bottomLineVariants}
                  animate={isMenuOpen ? 'open' : 'closed'}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-foreground origin-center"
                />
              </div>
            </button>

            {/* Desktop Navigation - Left */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-10 flex-1">
              {navLinks.slice(0, 2).map((link) => (
                <Link 
                  key={link.href}
                  to={link.href} 
                  className="btn-ghost-luxury whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Logo */}
            <Link to="/" className="flex-shrink-0">
              <img src={siteLogo} alt="Éclat Noir" className="h-8 md:h-10 w-auto" />
            </Link>

            {/* Desktop Navigation - Right */}
            <nav className="hidden md:flex items-center gap-4 lg:gap-6 flex-1 justify-end">
              <Link to="/about" className="btn-ghost-luxury whitespace-nowrap">
                Maison
              </Link>
              <Link to="/profile">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-foreground/80 hover:text-foreground hover:bg-accent/20 transition-colors w-9 h-9"
                >
                  <User className="h-4 w-4" />
                </Button>
              </Link>
              <div ref={searchContainerRef} className="relative">
                <AnimatePresence>
                  {isSearchOpen ? (
                    <motion.div
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: 220, opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                      className="overflow-hidden"
                    >
                      <ProductSearch className="w-full" />
                    </motion.div>
                  ) : null}
                </AnimatePresence>
                {!isSearchOpen && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsSearchOpen(true)}
                    className="text-foreground/80 hover:text-foreground hover:bg-accent/20 transition-colors w-9 h-9"
                  >
                    <Search className="h-4 w-4" />
                  </Button>
                )}
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onCartClick}
                className="relative text-foreground/80 hover:text-accent transition-colors w-9 h-9"
              >
                <ShoppingBag className="h-4 w-4" />
                {cartItemCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-[10px] rounded-full h-4 w-4 flex items-center justify-center font-medium"
                  >
                    {cartItemCount}
                  </motion.span>
                )}
              </Button>
            </nav>

            {/* Mobile Actions */}
            <div className="flex items-center space-x-2 md:hidden">
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onCartClick}
                className="relative text-foreground/80 hover:text-accent w-10 h-10"
              >
                <ShoppingBag className="h-5 w-5" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-[10px] rounded-full h-4 w-4 flex items-center justify-center font-medium">
                    {cartItemCount}
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Full-screen Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/98 backdrop-blur-lg"
              onClick={() => setIsMenuOpen(false)}
            />
            
            {/* Navigation Content */}
            <motion.nav 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="relative h-full flex flex-col items-center justify-center"
            >
              <div className="flex flex-col items-center space-y-8">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 30 }}
                    transition={{ delay: 0.1 + index * 0.1, duration: 0.4 }}
                  >
                    <Link 
                      to={link.href} 
                      className="text-3xl font-display font-light uppercase tracking-[0.2em] text-foreground/80 hover:text-accent transition-colors duration-300"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
              
              {/* Mobile Social/Contact */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="absolute bottom-12 left-0 right-0 flex justify-center"
              >
                <p className="text-xs text-muted-foreground uppercase tracking-[0.3em]">
                  Artisan Parfumerie Since 1892
                </p>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
