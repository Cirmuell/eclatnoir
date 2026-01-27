import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PageTransition } from '@/components/PageTransition';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { CartItem } from '@/types/product';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CreditCard, 
  Lock, 
  ArrowLeft, 
  Check,
  Truck,
  Package,
  Shield
} from 'lucide-react';

const CART_STORAGE_KEY = 'eclat-noir-cart';

const Checkout = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<'shipping' | 'payment' | 'confirmation'>('shipping');
  const navigate = useNavigate();
  const { toast } = useToast();

  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    phone: ''
  });

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    nameOnCard: ''
  });

  useEffect(() => {
    // Load cart
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (stored) {
      setCartItems(JSON.parse(stored));
    }

    // Check auth
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session?.user) {
        toast({
          title: "Sign in required",
          description: "Please sign in to checkout.",
          variant: "destructive"
        });
        navigate('/auth');
        return;
      }
      setUser(session.user);
      setShippingInfo(prev => ({
        ...prev,
        email: session.user.email || '',
        fullName: session.user.user_metadata?.full_name || ''
      }));
      setIsLoading(false);
    });
  }, [navigate, toast]);

  const total = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      // Create order in database
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: user.id,
          total_amount: total,
          status: 'confirmed',
          shipping_address: shippingInfo as any
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // Create order items
      const orderItems = cartItems.map(item => ({
        order_id: order.id,
        product_id: item.product.id,
        product_name: item.product.name,
        product_image: item.product.image,
        quantity: item.quantity,
        price: item.product.price,
        size: item.product.size || null
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) throw itemsError;

      // Clear cart
      localStorage.removeItem(CART_STORAGE_KEY);
      setCartItems([]);
      setStep('confirmation');

      toast({
        title: "Order placed!",
        description: "Your order has been confirmed."
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  if (isLoading) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-background flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full"
          />
        </div>
      </PageTransition>
    );
  }

  if (cartItems.length === 0 && step !== 'confirmation') {
    return (
      <PageTransition>
        <div className="min-h-screen bg-background">
          <Header cartItemCount={0} onCartClick={() => {}} />
          <main className="pt-32 pb-16 container mx-auto px-4 text-center">
            <Package className="w-16 h-16 text-muted-foreground/30 mx-auto mb-6" />
            <h1 className="text-2xl font-display mb-4">Your cart is empty</h1>
            <Button onClick={() => navigate('/shop')} className="btn-hero">
              Continue Shopping
            </Button>
          </main>
          <Footer />
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <Header cartItemCount={cartItems.reduce((s, i) => s + i.quantity, 0)} onCartClick={() => {}} />
        
        <main className="pt-24 sm:pt-32 pb-16">
          <div className="container mx-auto px-4">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">Secure Checkout</p>
              <h1 className="text-3xl sm:text-4xl font-display font-light mb-4">
                Complete Your <span className="text-gradient-gold">Order</span>
              </h1>
              <div className="elegant-line w-24 mx-auto" />
            </motion.div>

            {/* Progress Steps */}
            <div className="max-w-3xl mx-auto mb-12">
              <div className="flex items-center justify-center gap-4">
                {['shipping', 'payment', 'confirmation'].map((s, i) => (
                  <div key={s} className="flex items-center">
                    <motion.div 
                      className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                        step === s ? 'border-accent bg-accent text-background' :
                        ['shipping', 'payment', 'confirmation'].indexOf(step) > i ? 'border-accent bg-accent/20 text-accent' :
                        'border-border text-muted-foreground'
                      }`}
                      animate={{ scale: step === s ? 1.1 : 1 }}
                    >
                      {['shipping', 'payment', 'confirmation'].indexOf(step) > i ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <span className="text-sm font-medium">{i + 1}</span>
                      )}
                    </motion.div>
                    {i < 2 && (
                      <div className={`w-12 sm:w-24 h-px mx-2 ${
                        ['shipping', 'payment', 'confirmation'].indexOf(step) > i ? 'bg-accent' : 'bg-border'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
              <div className="flex justify-center gap-8 sm:gap-20 mt-3">
                <span className="text-xs uppercase tracking-wider text-muted-foreground">Shipping</span>
                <span className="text-xs uppercase tracking-wider text-muted-foreground">Payment</span>
                <span className="text-xs uppercase tracking-wider text-muted-foreground">Done</span>
              </div>
            </div>

            <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-8">
              {/* Forms */}
              <div className="lg:col-span-2">
                <AnimatePresence mode="wait">
                  {step === 'shipping' && (
                    <motion.form
                      key="shipping"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      onSubmit={handleShippingSubmit}
                      className="bg-card border border-border/50 p-6 sm:p-8 space-y-6"
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <Truck className="w-5 h-5 text-accent" />
                        <h2 className="text-lg font-display">Shipping Information</h2>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-xs uppercase tracking-wider">Full Name</Label>
                          <Input
                            value={shippingInfo.fullName}
                            onChange={(e) => setShippingInfo(prev => ({ ...prev, fullName: e.target.value }))}
                            required
                            className="mt-2 bg-background border-border/50"
                          />
                        </div>
                        <div>
                          <Label className="text-xs uppercase tracking-wider">Email</Label>
                          <Input
                            type="email"
                            value={shippingInfo.email}
                            onChange={(e) => setShippingInfo(prev => ({ ...prev, email: e.target.value }))}
                            required
                            className="mt-2 bg-background border-border/50"
                          />
                        </div>
                      </div>

                      <div>
                        <Label className="text-xs uppercase tracking-wider">Street Address</Label>
                        <Input
                          value={shippingInfo.address}
                          onChange={(e) => setShippingInfo(prev => ({ ...prev, address: e.target.value }))}
                          required
                          className="mt-2 bg-background border-border/50"
                        />
                      </div>

                      <div className="grid sm:grid-cols-3 gap-4">
                        <div>
                          <Label className="text-xs uppercase tracking-wider">City</Label>
                          <Input
                            value={shippingInfo.city}
                            onChange={(e) => setShippingInfo(prev => ({ ...prev, city: e.target.value }))}
                            required
                            className="mt-2 bg-background border-border/50"
                          />
                        </div>
                        <div>
                          <Label className="text-xs uppercase tracking-wider">State</Label>
                          <Input
                            value={shippingInfo.state}
                            onChange={(e) => setShippingInfo(prev => ({ ...prev, state: e.target.value }))}
                            required
                            className="mt-2 bg-background border-border/50"
                          />
                        </div>
                        <div>
                          <Label className="text-xs uppercase tracking-wider">ZIP Code</Label>
                          <Input
                            value={shippingInfo.zipCode}
                            onChange={(e) => setShippingInfo(prev => ({ ...prev, zipCode: e.target.value }))}
                            required
                            className="mt-2 bg-background border-border/50"
                          />
                        </div>
                      </div>

                      <div>
                        <Label className="text-xs uppercase tracking-wider">Phone</Label>
                        <Input
                          type="tel"
                          value={shippingInfo.phone}
                          onChange={(e) => setShippingInfo(prev => ({ ...prev, phone: e.target.value }))}
                          required
                          className="mt-2 bg-background border-border/50"
                        />
                      </div>

                      <Button type="submit" className="w-full btn-hero">
                        Continue to Payment
                      </Button>
                    </motion.form>
                  )}

                  {step === 'payment' && (
                    <motion.form
                      key="payment"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      onSubmit={handlePaymentSubmit}
                      className="bg-card border border-border/50 p-6 sm:p-8 space-y-6"
                    >
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                          <CreditCard className="w-5 h-5 text-accent" />
                          <h2 className="text-lg font-display">Payment Details</h2>
                        </div>
                        <button
                          type="button"
                          onClick={() => setStep('shipping')}
                          className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
                        >
                          <ArrowLeft className="w-3 h-3" />
                          Back
                        </button>
                      </div>

                      <div className="flex items-center gap-2 p-3 bg-accent/10 border border-accent/30 text-sm text-accent">
                        <Lock className="w-4 h-4" />
                        <span>Your payment information is secure and encrypted</span>
                      </div>

                      <div>
                        <Label className="text-xs uppercase tracking-wider">Card Number</Label>
                        <Input
                          placeholder="1234 5678 9012 3456"
                          value={paymentInfo.cardNumber}
                          onChange={(e) => setPaymentInfo(prev => ({ ...prev, cardNumber: e.target.value }))}
                          required
                          className="mt-2 bg-background border-border/50"
                        />
                      </div>

                      <div>
                        <Label className="text-xs uppercase tracking-wider">Name on Card</Label>
                        <Input
                          value={paymentInfo.nameOnCard}
                          onChange={(e) => setPaymentInfo(prev => ({ ...prev, nameOnCard: e.target.value }))}
                          required
                          className="mt-2 bg-background border-border/50"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-xs uppercase tracking-wider">Expiry</Label>
                          <Input
                            placeholder="MM/YY"
                            value={paymentInfo.expiry}
                            onChange={(e) => setPaymentInfo(prev => ({ ...prev, expiry: e.target.value }))}
                            required
                            className="mt-2 bg-background border-border/50"
                          />
                        </div>
                        <div>
                          <Label className="text-xs uppercase tracking-wider">CVV</Label>
                          <Input
                            type="password"
                            placeholder="•••"
                            maxLength={4}
                            value={paymentInfo.cvv}
                            onChange={(e) => setPaymentInfo(prev => ({ ...prev, cvv: e.target.value }))}
                            required
                            className="mt-2 bg-background border-border/50"
                          />
                        </div>
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full btn-hero"
                        disabled={isProcessing}
                      >
                        {isProcessing ? 'Processing...' : `Pay $${total.toFixed(0)}`}
                      </Button>
                    </motion.form>
                  )}

                  {step === 'confirmation' && (
                    <motion.div
                      key="confirmation"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-card border border-border/50 p-8 sm:p-12 text-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', delay: 0.2 }}
                        className="w-20 h-20 mx-auto mb-6 rounded-full bg-accent/20 flex items-center justify-center"
                      >
                        <Check className="w-10 h-10 text-accent" />
                      </motion.div>
                      <h2 className="text-2xl font-display mb-4">Order Confirmed!</h2>
                      <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                        Thank you for your purchase. A confirmation email has been sent to {shippingInfo.email}
                      </p>
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button onClick={() => navigate('/orders')} className="btn-hero">
                          View Orders
                        </Button>
                        <Button variant="outline" onClick={() => navigate('/shop')} className="border-border/50">
                          Continue Shopping
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Order Summary */}
              {step !== 'confirmation' && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-card border border-border/50 p-6 h-fit"
                >
                  <h3 className="text-lg font-display mb-6">Order Summary</h3>
                  
                  <div className="space-y-4 mb-6">
                    {cartItems.map(item => (
                      <div key={item.product.id} className="flex gap-4">
                        <img 
                          src={item.product.image} 
                          alt={item.product.name}
                          className="w-16 h-20 object-cover"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{item.product.name}</p>
                          <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                          <p className="text-sm text-accent">${item.product.price * item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="elegant-line mb-6" />

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>${total.toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="text-accent">Complimentary</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tax</span>
                      <span>Calculated at checkout</span>
                    </div>
                  </div>

                  <div className="elegant-line my-6" />

                  <div className="flex justify-between text-lg font-display">
                    <span>Total</span>
                    <span className="text-accent">${total.toFixed(0)}</span>
                  </div>

                  <div className="mt-6 pt-6 border-t border-border/30 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Shield className="w-4 h-4 text-accent" />
                      <span>Secure 256-bit SSL encryption</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Truck className="w-4 h-4 text-accent" />
                      <span>Free shipping worldwide</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </PageTransition>
  );
};

export default Checkout;
