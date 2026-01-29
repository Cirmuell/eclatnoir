import { X, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CartItem } from '@/types/product';
import { motion, AnimatePresence } from 'framer-motion';

interface ShoppingCartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
}

export const ShoppingCart = ({ 
  isOpen, 
  onClose, 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem,
  onCheckout 
}: ShoppingCartProps) => {
  const totalAmount = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const handleDecrease = (productId: string, currentQuantity: number) => {
    if (currentQuantity <= 1) {
      onRemoveItem(productId);
    } else {
      onUpdateQuantity(productId, currentQuantity - 1);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm" 
            onClick={onClose} 
          />
          
          {/* Cart Panel */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full sm:w-[450px] max-w-full bg-card border-l border-border z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-lg font-display flex items-center">
                <ShoppingBag className="h-5 w-5 mr-3 text-accent" />
                Your Cart
                <span className="ml-2 text-muted-foreground text-sm">({cartItems.length})</span>
              </h2>
              <Button variant="ghost" size="icon" onClick={onClose} className="text-foreground/60 hover:text-foreground">
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {cartItems.length === 0 ? (
                <div className="text-center py-16">
                  <ShoppingBag className="h-16 w-16 mx-auto mb-4 text-muted-foreground/30" />
                  <h3 className="text-lg font-display mb-2">Your cart is empty</h3>
                  <p className="text-muted-foreground text-sm mb-8 max-w-xs mx-auto">
                    Discover our exquisite collection of fragrances and find your signature scent.
                  </p>
                  <Button onClick={onClose} className="btn-hero">
                    Explore Collection
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  <AnimatePresence mode="popLayout">
                    {cartItems.map((item, index) => (
                      <motion.div 
                        key={item.product.id}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex gap-4 pb-6 border-b border-border/50"
                      >
                        <div className="w-20 h-24 flex-shrink-0 overflow-hidden">
                          <img 
                            src={item.product.image} 
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <p className="text-accent text-[10px] uppercase tracking-widest mb-1">
                            {item.product.scent}
                          </p>
                          <h4 className="font-display text-sm mb-1 truncate">
                            {item.product.name}
                          </h4>
                          {item.product.size && (
                            <p className="text-muted-foreground text-xs mb-2">
                              {item.product.size}
                            </p>
                          )}
                          
                          {/* Quantity Controls */}
                          <div className="flex items-center space-x-3">
                            <Button
                              size="icon"
                              variant="outline"
                              className="h-7 w-7 border-border/50"
                              onClick={() => handleDecrease(item.product.id, item.quantity)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center text-sm">
                              {item.quantity}
                            </span>
                            <Button
                              size="icon"
                              variant="outline"
                              className="h-7 w-7 border-border/50"
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <p className="font-light text-lg">
                            ${(item.product.price * item.quantity).toFixed(0)}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-border p-6 bg-muted/30">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-muted-foreground text-sm">Subtotal</span>
                  <span className="text-lg font-light">
                    ${totalAmount.toFixed(0)}
                  </span>
                </div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-muted-foreground text-sm">Shipping</span>
                  <span className="text-sm text-accent">Complimentary</span>
                </div>
                
                <div className="elegant-line mb-6" />
                
                <div className="flex justify-between items-center mb-6">
                  <span className="uppercase tracking-widest text-xs">Total</span>
                  <span className="text-2xl font-display text-accent">
                    ${totalAmount.toFixed(0)}
                  </span>
                </div>
                
                <Button 
                  onClick={onCheckout}
                  className="w-full btn-hero group mb-3"
                >
                  Checkout
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                
                <Button 
                  variant="ghost" 
                  className="w-full text-muted-foreground hover:text-foreground text-xs uppercase tracking-widest"
                  onClick={onClose}
                >
                  Continue Shopping
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
