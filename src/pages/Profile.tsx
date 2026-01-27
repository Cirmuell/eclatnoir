import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { User, Session } from '@supabase/supabase-js';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '@/components/PageTransition';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useWishlist } from '@/hooks/useWishlist';
import { products } from '@/data/products';
import { 
  User as UserIcon, 
  Mail, 
  Calendar, 
  LogOut, 
  Package, 
  Heart, 
  Settings,
  Edit2,
  Save,
  X,
  ChevronRight,
  Truck,
  MapPin,
  Bell,
  Shield,
  Eye,
  EyeOff,
  Trash2
} from 'lucide-react';
import { Switch } from '@/components/ui/switch';

type Tab = 'profile' | 'orders' | 'wishlist' | 'settings';

const Profile = () => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [fullName, setFullName] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [orders, setOrders] = useState<any[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { wishlistIds, removeFromWishlist } = useWishlist();

  // Settings state
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user?.user_metadata?.full_name) {
        setFullName(session.user.user_metadata.full_name);
      }
      setIsLoading(false);
      
      if (!session?.user) {
        navigate('/auth');
      }
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user?.user_metadata?.full_name) {
        setFullName(session.user.user_metadata.full_name);
      }
      setIsLoading(false);
      
      if (!session?.user) {
        navigate('/auth');
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  // Fetch orders when tab changes
  useEffect(() => {
    if (activeTab === 'orders' && user) {
      fetchOrders();
    }
  }, [activeTab, user]);

  const fetchOrders = async () => {
    if (!user) return;
    setOrdersLoading(true);
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          order_items (*)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setOrders(data || []);
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } finally {
      setOrdersLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
      toast({ title: "Signed out", description: "You have been signed out successfully." });
      navigate('/');
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  };

  const handleUpdateProfile = async () => {
    if (!user) return;
    
    setIsSaving(true);
    try {
      const { error } = await supabase.auth.updateUser({
        data: { full_name: fullName }
      });
      
      if (error) throw error;
      
      toast({ title: "Profile updated", description: "Your profile has been updated successfully." });
      setIsEditing(false);
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } finally {
      setIsSaving(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'pending': 'bg-secondary/20 text-secondary',
      'confirmed': 'bg-accent/20 text-accent',
      'shipped': 'bg-primary/20 text-primary-foreground',
      'delivered': 'bg-accent text-background',
      'cancelled': 'bg-destructive/20 text-destructive'
    };
    return colors[status] || 'bg-muted text-muted-foreground';
  };

  const wishlistProducts = products.filter(p => wishlistIds.includes(p.id));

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

  if (!user) {
    return null;
  }

  const menuItems: { icon: any; label: string; tab: Tab; count: number | null }[] = [
    { icon: Package, label: 'My Orders', tab: 'orders', count: orders.length },
    { icon: Heart, label: 'Wishlist', tab: 'wishlist', count: wishlistIds.length },
    { icon: Settings, label: 'Settings', tab: 'settings', count: null },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <Header cartItemCount={0} onCartClick={() => {}} />
        
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">Welcome Back</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-light mb-4">
                My <span className="text-gradient-gold">Account</span>
              </h1>
              <div className="elegant-line w-24 mx-auto" />
            </motion.div>

            <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
              {/* Profile Card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="md:col-span-1"
              >
                <div className="bg-card border border-border/50 p-6 text-center">
                  {/* Avatar */}
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                      <span className="text-3xl font-display text-accent-foreground">
                        {(fullName || user.email || 'U').charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-accent rounded-full border-2 border-card flex items-center justify-center">
                      <span className="text-[10px] text-accent-foreground">✓</span>
                    </div>
                  </div>

                  {/* Name & Email */}
                  <h2 className="text-xl font-medium text-foreground mb-1">
                    {fullName || 'Valued Customer'}
                  </h2>
                  <p className="text-sm text-muted-foreground mb-4">{user.email}</p>

                  {/* Member Since */}
                  <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground mb-6">
                    <Calendar className="w-3 h-3" />
                    <span>Member since {formatDate(user.created_at)}</span>
                  </div>

                  {/* Sign Out */}
                  <Button
                    variant="outline"
                    onClick={handleSignOut}
                    className="w-full border-border/50 text-foreground/70 hover:text-accent hover:border-accent/50"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </div>

                {/* Quick Links */}
                <div className="mt-4 bg-card border border-border/50 divide-y divide-border/30">
                  <button
                    onClick={() => setActiveTab('profile')}
                    className={`w-full flex items-center justify-between p-4 text-left transition-colors ${
                      activeTab === 'profile' ? 'bg-accent/10 border-l-2 border-l-accent' : 'hover:bg-muted/30'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <UserIcon className="w-4 h-4 text-accent" />
                      <span className="text-sm text-foreground">Profile Details</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </button>
                  {menuItems.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => setActiveTab(item.tab)}
                      className={`w-full flex items-center justify-between p-4 text-left transition-colors ${
                        activeTab === item.tab ? 'bg-accent/10 border-l-2 border-l-accent' : 'hover:bg-muted/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="w-4 h-4 text-accent" />
                        <span className="text-sm text-foreground">{item.label}</span>
                      </div>
                      {item.count !== null && (
                        <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded">
                          {item.count}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Main Content */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="md:col-span-2"
              >
                <AnimatePresence mode="wait">
                  {/* Profile Tab */}
                  {activeTab === 'profile' && (
                    <motion.div
                      key="profile"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-6"
                    >
                      <div className="bg-card border border-border/50 p-6">
                        <div className="flex items-center justify-between mb-6">
                          <h3 className="text-lg font-medium text-foreground">Profile Details</h3>
                          {!isEditing ? (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setIsEditing(true)}
                              className="text-accent hover:text-accent/80"
                            >
                              <Edit2 className="w-4 h-4 mr-2" />
                              Edit
                            </Button>
                          ) : (
                            <div className="flex gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setIsEditing(false)}
                                className="text-muted-foreground"
                              >
                                <X className="w-4 h-4 mr-1" />
                                Cancel
                              </Button>
                              <Button
                                size="sm"
                                onClick={handleUpdateProfile}
                                disabled={isSaving}
                                className="bg-accent text-accent-foreground hover:bg-accent/90"
                              >
                                <Save className="w-4 h-4 mr-1" />
                                {isSaving ? 'Saving...' : 'Save'}
                              </Button>
                            </div>
                          )}
                        </div>

                        <div className="space-y-4">
                          <div>
                            <Label className="text-xs uppercase tracking-wider text-foreground/70">
                              Full Name
                            </Label>
                            {isEditing ? (
                              <div className="relative mt-2">
                                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                  value={fullName}
                                  onChange={(e) => setFullName(e.target.value)}
                                  placeholder="Enter your name"
                                  className="pl-10 bg-background border-border/50 focus:border-accent"
                                />
                              </div>
                            ) : (
                              <p className="text-foreground mt-2">{fullName || 'Not set'}</p>
                            )}
                          </div>

                          <div>
                            <Label className="text-xs uppercase tracking-wider text-foreground/70">
                              Email Address
                            </Label>
                            <div className="flex items-center gap-2 mt-2">
                              <Mail className="h-4 w-4 text-muted-foreground" />
                              <p className="text-foreground">{user.email}</p>
                            </div>
                          </div>

                          <div>
                            <Label className="text-xs uppercase tracking-wider text-foreground/70">
                              Account Created
                            </Label>
                            <div className="flex items-center gap-2 mt-2">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <p className="text-foreground">{formatDate(user.created_at)}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Orders Tab */}
                  {activeTab === 'orders' && (
                    <motion.div
                      key="orders"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-6"
                    >
                      <div className="bg-card border border-border/50 p-6">
                        <h3 className="text-lg font-medium text-foreground mb-6">Order History</h3>
                        
                        {ordersLoading ? (
                          <div className="text-center py-12">
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                              className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full mx-auto"
                            />
                          </div>
                        ) : orders.length === 0 ? (
                          <div className="text-center py-12">
                            <Package className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                            <p className="text-muted-foreground">No orders yet</p>
                            <Button
                              variant="link"
                              onClick={() => navigate('/shop')}
                              className="text-accent hover:text-accent/80 mt-2"
                            >
                              Start Shopping →
                            </Button>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            {orders.map((order) => (
                              <div key={order.id} className="border border-border/30 p-4">
                                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                                  <div>
                                    <p className="text-xs text-muted-foreground">Order #{order.id.slice(0, 8)}</p>
                                    <p className="text-sm text-foreground">{formatDate(order.created_at)}</p>
                                  </div>
                                  <div className="flex items-center gap-4">
                                    <span className={`text-[10px] px-2 py-1 uppercase tracking-wider ${getStatusColor(order.status)}`}>
                                      {order.status}
                                    </span>
                                    <span className="text-lg font-light">${order.total_amount}</span>
                                  </div>
                                </div>
                                {order.tracking_number && (
                                  <div className="flex items-center gap-2 text-sm text-accent">
                                    <Truck className="w-4 h-4" />
                                    <span>Tracking: {order.tracking_number}</span>
                                  </div>
                                )}
                                <div className="mt-4 flex gap-2 overflow-x-auto hide-scrollbar">
                                  {order.order_items?.slice(0, 3).map((item: any) => (
                                    <img 
                                      key={item.id}
                                      src={item.product_image || '/placeholder.svg'} 
                                      alt={item.product_name}
                                      className="w-16 h-20 object-cover flex-shrink-0"
                                    />
                                  ))}
                                  {order.order_items?.length > 3 && (
                                    <div className="w-16 h-20 bg-muted flex items-center justify-center flex-shrink-0">
                                      <span className="text-xs text-muted-foreground">+{order.order_items.length - 3}</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* Wishlist Tab */}
                  {activeTab === 'wishlist' && (
                    <motion.div
                      key="wishlist"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-6"
                    >
                      <div className="bg-card border border-border/50 p-6">
                        <h3 className="text-lg font-medium text-foreground mb-6">My Wishlist</h3>
                        
                        {wishlistProducts.length === 0 ? (
                          <div className="text-center py-12">
                            <Heart className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                            <p className="text-muted-foreground">Your wishlist is empty</p>
                            <Button
                              variant="link"
                              onClick={() => navigate('/shop')}
                              className="text-accent hover:text-accent/80 mt-2"
                            >
                              Explore Fragrances →
                            </Button>
                          </div>
                        ) : (
                          <div className="grid sm:grid-cols-2 gap-4">
                            {wishlistProducts.map((product) => (
                              <div key={product.id} className="flex gap-4 p-4 border border-border/30 group">
                                <Link to="/shop" className="w-20 h-24 flex-shrink-0 overflow-hidden">
                                  <img 
                                    src={product.image} 
                                    alt={product.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                  />
                                </Link>
                                <div className="flex-1 min-w-0">
                                  <p className="text-accent text-[10px] uppercase tracking-widest mb-1">{product.scent}</p>
                                  <h4 className="font-display text-sm mb-1 truncate">{product.name}</h4>
                                  <p className="text-lg font-light">${product.price}</p>
                                </div>
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  className="text-muted-foreground hover:text-destructive"
                                  onClick={() => removeFromWishlist(product.id, product.name)}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* Settings Tab */}
                  {activeTab === 'settings' && (
                    <motion.div
                      key="settings"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-6"
                    >
                      {/* Notifications */}
                      <div className="bg-card border border-border/50 p-6">
                        <div className="flex items-center gap-3 mb-6">
                          <Bell className="w-5 h-5 text-accent" />
                          <h3 className="text-lg font-medium text-foreground">Notifications</h3>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-foreground">Order Updates</p>
                              <p className="text-xs text-muted-foreground">Receive emails about your order status</p>
                            </div>
                            <Switch 
                              checked={emailNotifications} 
                              onCheckedChange={setEmailNotifications}
                            />
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-foreground">Marketing Emails</p>
                              <p className="text-xs text-muted-foreground">Receive news about new products and offers</p>
                            </div>
                            <Switch 
                              checked={marketingEmails} 
                              onCheckedChange={setMarketingEmails}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Security */}
                      <div className="bg-card border border-border/50 p-6">
                        <div className="flex items-center gap-3 mb-6">
                          <Shield className="w-5 h-5 text-accent" />
                          <h3 className="text-lg font-medium text-foreground">Security</h3>
                        </div>
                        
                        <div className="space-y-4">
                          <div>
                            <Label className="text-xs uppercase tracking-wider text-foreground/70">
                              Change Password
                            </Label>
                            <div className="relative mt-2">
                              <Input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter new password"
                                className="pr-10 bg-background border-border/50"
                              />
                              <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                              >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                              </button>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              className="mt-3 text-xs"
                              onClick={() => toast({ title: "Password reset email sent", description: "Check your inbox for instructions." })}
                            >
                              Update Password
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* Danger Zone */}
                      <div className="bg-card border border-destructive/30 p-6">
                        <h3 className="text-lg font-medium text-destructive mb-4">Danger Zone</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          Once you delete your account, there is no going back. Please be certain.
                        </p>
                        <Button
                          variant="outline"
                          className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                          onClick={() => toast({ title: "Contact support", description: "Please contact support to delete your account.", variant: "destructive" })}
                        >
                          Delete Account
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </PageTransition>
  );
};

export default Profile;