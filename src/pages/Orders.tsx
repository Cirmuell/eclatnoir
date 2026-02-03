import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PageTransition } from '@/components/PageTransition';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';
import { Package, Truck, Search, MapPin, Clock, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const Orders = () => {
  const [user, setUser] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [trackingSearch, setTrackingSearch] = useState('');
  const [searchResult, setSearchResult] = useState<any>(null);
  const [searchError, setSearchError] = useState('');
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        fetchOrders(session.user.id);
      } else {
        setIsLoading(false);
      }
    });
  }, []);

  const fetchOrders = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          order_items (*)
        `)
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setOrders(data || []);
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleTrackOrder = async () => {
    if (!trackingSearch.trim()) {
      setSearchError('Please enter an order ID or tracking number');
      return;
    }

    setSearchError('');
    setSearchResult(null);

    try {
      // Search by order ID or tracking number
      const { data, error } = await supabase
        .from('orders')
        .select(`*, order_items (*)`)
        .or(`id.eq.${trackingSearch},tracking_number.ilike.%${trackingSearch}%`)
        .maybeSingle();

      if (error) {
        console.error('Order search error:', error);
        setSearchError('An error occurred while searching. Please try again.');
        return;
      }

      if (!data) {
        setSearchError('Order not found. Please check your order ID or tracking number.');
        return;
      }

      setSearchResult(data);
    } catch (error: any) {
      console.error('Order search error:', error);
      setSearchError('An error occurred while searching. Please try again.');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusIcon = (status: string) => {
    const icons: Record<string, any> = {
      'pending': Clock,
      'confirmed': CheckCircle,
      'shipped': Truck,
      'delivered': Package,
      'cancelled': AlertCircle
    };
    return icons[status] || Clock;
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'pending': 'bg-secondary/20 text-secondary border-secondary/30',
      'confirmed': 'bg-accent/20 text-accent border-accent/30',
      'shipped': 'bg-primary/20 text-primary-foreground border-primary/30',
      'delivered': 'bg-accent text-background border-accent',
      'cancelled': 'bg-destructive/20 text-destructive border-destructive/30'
    };
    return colors[status] || 'bg-muted text-muted-foreground border-border';
  };

  const orderSteps = ['pending', 'confirmed', 'shipped', 'delivered'];

  const getOrderProgress = (status: string) => {
    const index = orderSteps.indexOf(status);
    return index === -1 ? 0 : ((index + 1) / orderSteps.length) * 100;
  };

  const getTrackingUrl = (carrier: string, trackingNumber: string) => {
    const carriers: Record<string, string> = {
      ups: `https://www.ups.com/track?tracknum=${trackingNumber}`,
      fedex: `https://www.fedex.com/fedextrack/?trknbr=${trackingNumber}`,
      usps: `https://tools.usps.com/go/TrackConfirmAction?tLabels=${trackingNumber}`,
      dhl: `https://www.dhl.com/en/express/tracking.html?AWB=${trackingNumber}`,
    };
    return carriers[carrier?.toLowerCase()] || '#';
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <Header cartItemCount={0} onCartClick={() => {}} />
        
        <main className="pt-24 sm:pt-32 pb-16">
          <div className="container mx-auto px-4">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">Track & Manage</p>
              <h1 className="text-4xl sm:text-5xl font-display font-light mb-4">
                Your <span className="text-gradient-gold">Orders</span>
              </h1>
              <div className="elegant-line w-24 mx-auto mt-6" />
            </motion.div>

            {/* Track Order Search */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="max-w-xl mx-auto mb-16"
            >
              <div className="bg-card border border-border/50 p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Search className="w-5 h-5 text-accent" />
                  <h2 className="text-lg font-display">Track Your Order</h2>
                </div>
                <div className="flex gap-3">
                  <Input
                    placeholder="Enter order ID or tracking number"
                    value={trackingSearch}
                    onChange={(e) => setTrackingSearch(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleTrackOrder()}
                    className="bg-background border-border/50"
                  />
                  <Button onClick={handleTrackOrder} className="btn-hero whitespace-nowrap">
                    Track
                  </Button>
                </div>
                {searchError && (
                  <p className="text-sm text-destructive mt-3">{searchError}</p>
                )}
              </div>

              {/* Search Result */}
              {searchResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 bg-card border border-border/50 p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Order #{searchResult.id.slice(0, 8)}</p>
                      <p className="text-sm">{formatDate(searchResult.created_at)}</p>
                    </div>
                    <span className={`text-xs px-3 py-1 uppercase tracking-wider border ${getStatusColor(searchResult.status)}`}>
                      {searchResult.status}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-6">
                    <div className="h-1 bg-border rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-accent"
                        initial={{ width: 0 }}
                        animate={{ width: `${getOrderProgress(searchResult.status)}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                    <div className="flex justify-between mt-2">
                      {orderSteps.map((step, i) => {
                        const StatusIcon = getStatusIcon(step);
                        const isActive = orderSteps.indexOf(searchResult.status) >= i;
                        return (
                          <div key={step} className={`text-center ${isActive ? 'text-accent' : 'text-muted-foreground'}`}>
                            <StatusIcon className="w-4 h-4 mx-auto mb-1" />
                            <span className="text-[10px] uppercase tracking-wider">{step}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {searchResult.tracking_number && (
                    <div className="flex items-center justify-between p-3 bg-accent/10 border border-accent/30 text-sm">
                      <div className="flex items-center gap-2">
                        <Truck className="w-4 h-4 text-accent" />
                        <span>Tracking: {searchResult.tracking_number}</span>
                        {searchResult.carrier && <span className="text-muted-foreground">({searchResult.carrier})</span>}
                      </div>
                      {searchResult.carrier && (
                        <a 
                          href={getTrackingUrl(searchResult.carrier, searchResult.tracking_number)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-accent hover:text-accent/80"
                        >
                          Track <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  )}

                  {searchResult.shipping_address && (
                    <div className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>
                        {searchResult.shipping_address.fullName}, {searchResult.shipping_address.address}, {searchResult.shipping_address.city}, {searchResult.shipping_address.state} {searchResult.shipping_address.zipCode}
                      </span>
                    </div>
                  )}
                </motion.div>
              )}
            </motion.div>

            {/* User Orders */}
            {user ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-2xl font-display mb-8 text-center">Your Order History</h2>
                
                {isLoading ? (
                  <div className="text-center py-16">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full mx-auto"
                    />
                  </div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-16 bg-card border border-border/50">
                    <Package className="w-16 h-16 text-muted-foreground/30 mx-auto mb-6" />
                    <h3 className="text-xl font-display mb-2">No orders yet</h3>
                    <p className="text-muted-foreground mb-6">Start exploring our collection to place your first order.</p>
                    <Link to="/shop">
                      <Button className="btn-hero">Shop Now</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-6 max-w-3xl mx-auto">
                    {orders.map((order, index) => {
                      const StatusIcon = getStatusIcon(order.status);
                      return (
                        <motion.div
                          key={order.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="bg-card border border-border/50 p-6"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                            <div>
                              <p className="text-xs text-muted-foreground">Order #{order.id.slice(0, 8)}</p>
                              <p className="text-foreground">{formatDate(order.created_at)}</p>
                            </div>
                            <div className="flex items-center gap-4">
                              <div className={`flex items-center gap-2 text-xs px-3 py-1 uppercase tracking-wider border ${getStatusColor(order.status)}`}>
                                <StatusIcon className="w-3 h-3" />
                                {order.status}
                              </div>
                              <span className="text-xl font-light">${order.total_amount}</span>
                            </div>
                          </div>

                          {/* Items Preview */}
                          <div className="flex gap-3 overflow-x-auto hide-scrollbar mb-4">
                            {order.order_items?.map((item: any) => (
                              <div key={item.id} className="flex-shrink-0">
                                <img 
                                  src={item.product_image || '/placeholder.svg'} 
                                  alt={item.product_name}
                                  className="w-16 h-20 object-cover"
                                />
                              </div>
                            ))}
                          </div>

                          {order.tracking_number && (
                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center gap-2 text-accent">
                                <Truck className="w-4 h-4" />
                                <span>Tracking: {order.tracking_number}</span>
                              </div>
                              {order.carrier && (
                                <a 
                                  href={getTrackingUrl(order.carrier, order.tracking_number)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-1 text-accent hover:text-accent/80"
                                >
                                  Track Package <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                            </div>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-center py-16 bg-card border border-border/50 max-w-xl mx-auto"
              >
                <Package className="w-16 h-16 text-muted-foreground/30 mx-auto mb-6" />
                <h3 className="text-xl font-display mb-2">Sign in to view your orders</h3>
                <p className="text-muted-foreground mb-6">Track your purchases and view order history.</p>
                <Button onClick={() => navigate('/auth')} className="btn-hero">
                  Sign In
                </Button>
              </motion.div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </PageTransition>
  );
};

export default Orders;
