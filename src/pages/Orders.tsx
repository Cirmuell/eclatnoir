import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PageTransition } from '@/components/PageTransition';
import { motion } from 'framer-motion';
import { Package, Truck, CheckCircle, Clock, MapPin, ExternalLink } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router-dom';

interface OrderItem {
  id: string;
  product_name: string;
  product_image: string;
  quantity: number;
  size: string;
  price: number;
}

interface Order {
  id: string;
  status: string;
  total_amount: number;
  tracking_number: string | null;
  carrier: string | null;
  created_at: string;
  order_items: OrderItem[];
}

const statusIcons = {
  pending: Clock,
  confirmed: CheckCircle,
  processing: Package,
  shipped: Truck,
  delivered: CheckCircle,
  cancelled: Clock,
};

const statusColors = {
  pending: 'text-yellow-500',
  confirmed: 'text-blue-500',
  processing: 'text-purple-500',
  shipped: 'text-accent',
  delivered: 'text-green-500',
  cancelled: 'text-red-500',
};

const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/auth');
        return;
      }
      setUser(user);
      fetchOrders(user.id);
    };
    
    checkAuth();
  }, [navigate]);

  const fetchOrders = async (userId: string) => {
    try {
      const { data: ordersData, error: ordersError } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (ordersError) throw ordersError;

      if (ordersData && ordersData.length > 0) {
        // Fetch order items for each order
        const ordersWithItems = await Promise.all(
          ordersData.map(async (order) => {
            const { data: itemsData } = await supabase
              .from('order_items')
              .select('*')
              .eq('order_id', order.id);
            return { ...order, order_items: itemsData || [] };
          })
        );
        setOrders(ordersWithItems);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getTrackingUrl = (carrier: string, trackingNumber: string) => {
    const carriers: Record<string, string> = {
      ups: `https://www.ups.com/track?tracknum=${trackingNumber}`,
      fedex: `https://www.fedex.com/fedextrack/?trknbr=${trackingNumber}`,
      usps: `https://tools.usps.com/go/TrackConfirmAction?tLabels=${trackingNumber}`,
      dhl: `https://www.dhl.com/en/express/tracking.html?AWB=${trackingNumber}`,
    };
    return carriers[carrier.toLowerCase()] || '#';
  };

  if (loading) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Loading orders...</p>
          </div>
        </div>
      </PageTransition>
    );
  }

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
              className="text-center mb-12"
            >
              <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">Account</p>
              <h1 className="text-4xl sm:text-5xl font-display font-light mb-4">
                Your <span className="text-gradient-gold">Orders</span>
              </h1>
              <div className="elegant-line w-24 mx-auto mt-6" />
            </motion.div>

            {orders.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-center py-16 bg-card border border-border/30"
              >
                <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h2 className="text-xl font-display mb-2">No orders yet</h2>
                <p className="text-muted-foreground mb-6">
                  Start exploring our collection and place your first order.
                </p>
                <Link to="/shop">
                  <Button className="btn-luxury">
                    Browse Fragrances
                  </Button>
                </Link>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-6"
              >
                {orders.map((order, index) => {
                  const StatusIcon = statusIcons[order.status as keyof typeof statusIcons] || Clock;
                  const statusColor = statusColors[order.status as keyof typeof statusColors] || 'text-muted-foreground';
                  
                  return (
                    <div 
                      key={order.id}
                      className="bg-card border border-border/30 overflow-hidden"
                    >
                      {/* Order Header */}
                      <div className="p-6 border-b border-border/30 flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Order placed</p>
                          <p className="font-medium">{formatDate(order.created_at)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Order ID</p>
                          <p className="font-mono text-sm">{order.id.slice(0, 8).toUpperCase()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Total</p>
                          <p className="font-medium text-accent">${order.total_amount}</p>
                        </div>
                        <div className={`flex items-center gap-2 ${statusColor}`}>
                          <StatusIcon className="h-4 w-4" />
                          <span className="uppercase tracking-wider text-xs font-medium">
                            {order.status}
                          </span>
                        </div>
                      </div>

                      {/* Order Items */}
                      <div className="p-6">
                        <div className="space-y-4">
                          {order.order_items.map((item) => (
                            <div key={item.id} className="flex items-center gap-4">
                              <div className="w-16 h-16 bg-background overflow-hidden flex-shrink-0">
                                <img 
                                  src={item.product_image || '/placeholder.svg'} 
                                  alt={item.product_name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium truncate">{item.product_name}</p>
                                <p className="text-sm text-muted-foreground">
                                  {item.size} × {item.quantity}
                                </p>
                              </div>
                              <p className="font-medium">${item.price}</p>
                            </div>
                          ))}
                        </div>

                        {/* Tracking Info */}
                        {order.tracking_number && order.carrier && (
                          <div className="mt-6 pt-6 border-t border-border/30">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <MapPin className="h-4 w-4 text-accent" />
                                <div>
                                  <p className="text-sm font-medium">Tracking Number</p>
                                  <p className="text-xs text-muted-foreground">{order.tracking_number}</p>
                                </div>
                              </div>
                              <a 
                                href={getTrackingUrl(order.carrier, order.tracking_number)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-accent hover:text-accent/80 text-sm"
                              >
                                Track Package
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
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
