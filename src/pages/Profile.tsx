import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { User, Session } from '@supabase/supabase-js';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';
import { PageTransition } from '@/components/PageTransition';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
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
  X
} from 'lucide-react';

const Profile = () => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [fullName, setFullName] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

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

  const menuItems = [
    { icon: Package, label: 'My Orders', count: 0 },
    { icon: Heart, label: 'Wishlist', count: 0 },
    { icon: Settings, label: 'Settings', count: null },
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

            <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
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
                  {menuItems.map((item, index) => (
                    <button
                      key={item.label}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/30 transition-colors"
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
                className="md:col-span-2 space-y-6"
              >
                {/* Profile Details */}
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
                  </div>
                </div>

                {/* Recent Orders */}
                <div className="bg-card border border-border/50 p-6">
                  <h3 className="text-lg font-medium text-foreground mb-6">Recent Orders</h3>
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
                </div>

                {/* Wishlist Preview */}
                <div className="bg-card border border-border/50 p-6">
                  <h3 className="text-lg font-medium text-foreground mb-6">My Wishlist</h3>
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
                </div>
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
