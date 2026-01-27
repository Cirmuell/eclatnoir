import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export const useWishlist = () => {
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const fetchWishlist = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setWishlistIds([]);
      return;
    }

    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('wishlist')
        .select('product_id')
        .eq('user_id', user.id);

      if (error) throw error;
      setWishlistIds(data?.map(item => item.product_id) || []);
    } catch (error: any) {
      console.error('Failed to fetch wishlist:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWishlist();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      fetchWishlist();
    });

    return () => subscription.unsubscribe();
  }, [fetchWishlist]);

  const addToWishlist = useCallback(async (productId: string, productName: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to add items to your wishlist.",
        variant: "destructive"
      });
      return false;
    }

    try {
      const { error } = await supabase
        .from('wishlist')
        .insert({ user_id: user.id, product_id: productId });

      if (error) throw error;
      
      setWishlistIds(prev => [...prev, productId]);
      toast({
        title: "Added to wishlist",
        description: `${productName} has been saved.`
      });
      return true;
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive"
      });
      return false;
    }
  }, [toast]);

  const removeFromWishlist = useCallback(async (productId: string, productName: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return false;

    try {
      const { error } = await supabase
        .from('wishlist')
        .delete()
        .eq('user_id', user.id)
        .eq('product_id', productId);

      if (error) throw error;
      
      setWishlistIds(prev => prev.filter(id => id !== productId));
      toast({
        title: "Removed from wishlist",
        description: `${productName} has been removed.`
      });
      return true;
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive"
      });
      return false;
    }
  }, [toast]);

  const toggleWishlist = useCallback(async (productId: string, productName: string) => {
    if (wishlistIds.includes(productId)) {
      return removeFromWishlist(productId, productName);
    } else {
      return addToWishlist(productId, productName);
    }
  }, [wishlistIds, addToWishlist, removeFromWishlist]);

  const isInWishlist = useCallback((productId: string) => {
    return wishlistIds.includes(productId);
  }, [wishlistIds]);

  return {
    wishlistIds,
    isLoading,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isInWishlist,
    refreshWishlist: fetchWishlist
  };
};
