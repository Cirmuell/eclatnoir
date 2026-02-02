import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/integrations/supabase/client';
import { StatCard } from '@/components/admin/StatCard';
import { DataTable, Column } from '@/components/admin/DataTable';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Package, AlertTriangle, TrendingUp, TrendingDown, Plus, Minus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAdminAuth } from '@/hooks/useAdminAuth';

interface Product {
  id: string;
  name: string;
  sku: string | null;
  stock_quantity: number;
  low_stock_threshold: number;
  image_url: string | null;
}

interface InventoryMovement {
  id: string;
  product_id: string;
  quantity: number;
  movement_type: string;
  reason: string | null;
  created_at: string;
  product?: Product;
}

export default function AdminInventory() {
  const [products, setProducts] = useState<Product[]>([]);
  const [movements, setMovements] = useState<InventoryMovement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAdjustment, setShowAdjustment] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [adjustmentType, setAdjustmentType] = useState<'in' | 'out' | 'adjustment'>('adjustment');
  const [adjustmentQuantity, setAdjustmentQuantity] = useState(0);
  const [adjustmentReason, setAdjustmentReason] = useState('');
  const { toast } = useToast();
  const { user } = useAdminAuth();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [productsRes, movementsRes] = await Promise.all([
        supabase.from('products').select('id, name, sku, stock_quantity, low_stock_threshold, image_url'),
        supabase.from('inventory_movements').select('*').order('created_at', { ascending: false }).limit(50),
      ]);

      if (productsRes.error) throw productsRes.error;
      if (movementsRes.error) throw movementsRes.error;

      setProducts(productsRes.data || []);
      setMovements(movementsRes.data || []);
    } catch (error) {
      console.error('Error fetching inventory data:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch inventory data',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdjustment = async () => {
    if (!selectedProduct || adjustmentQuantity === 0) return;

    try {
      const actualQuantity = adjustmentType === 'out' ? -adjustmentQuantity : adjustmentQuantity;
      const newStock = selectedProduct.stock_quantity + actualQuantity;

      // Update product stock
      const { error: updateError } = await supabase
        .from('products')
        .update({ stock_quantity: newStock })
        .eq('id', selectedProduct.id);

      if (updateError) throw updateError;

      // Record the movement
      const { error: movementError } = await supabase
        .from('inventory_movements')
        .insert([{
          product_id: selectedProduct.id,
          quantity: actualQuantity,
          movement_type: adjustmentType,
          reason: adjustmentReason,
          created_by: user?.id,
        }]);

      if (movementError) throw movementError;

      // Update local state
      setProducts(products.map(p =>
        p.id === selectedProduct.id ? { ...p, stock_quantity: newStock } : p
      ));

      setShowAdjustment(false);
      setSelectedProduct(null);
      setAdjustmentQuantity(0);
      setAdjustmentReason('');

      toast({
        title: 'Stock Updated',
        description: `${selectedProduct.name} stock adjusted by ${actualQuantity > 0 ? '+' : ''}${actualQuantity}`,
      });

      fetchData(); // Refresh movements
    } catch (error) {
      console.error('Error adjusting stock:', error);
      toast({
        title: 'Error',
        description: 'Failed to adjust stock',
        variant: 'destructive',
      });
    }
  };

  const totalStock = products.reduce((sum, p) => sum + p.stock_quantity, 0);
  const lowStockCount = products.filter(p => p.stock_quantity <= p.low_stock_threshold).length;
  const outOfStockCount = products.filter(p => p.stock_quantity === 0).length;

  const columns: Column<Product>[] = [
    {
      key: 'name',
      label: 'Product',
      render: (product) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg overflow-hidden bg-muted">
            {product.image_url ? (
              <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Package className="h-4 w-4 text-muted-foreground" />
              </div>
            )}
          </div>
          <div>
            <p className="font-medium">{product.name}</p>
            <p className="text-sm text-muted-foreground">{product.sku || 'No SKU'}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'stock_quantity',
      label: 'Current Stock',
      render: (product) => (
        <div className="flex items-center gap-2">
          <span className="font-medium">{product.stock_quantity}</span>
          {product.stock_quantity === 0 && (
            <Badge variant="destructive">Out of Stock</Badge>
          )}
          {product.stock_quantity > 0 && product.stock_quantity <= product.low_stock_threshold && (
            <Badge className="bg-yellow-100 text-yellow-800">Low Stock</Badge>
          )}
        </div>
      ),
    },
    {
      key: 'low_stock_threshold',
      label: 'Threshold',
      render: (product) => (
        <span className="text-muted-foreground">{product.low_stock_threshold}</span>
      ),
    },
    {
      key: 'actions',
      label: 'Adjust',
      render: (product) => (
        <div className="flex gap-1">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => {
              setSelectedProduct(product);
              setAdjustmentType('in');
              setShowAdjustment(true);
            }}
          >
            <Plus className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => {
              setSelectedProduct(product);
              setAdjustmentType('out');
              setShowAdjustment(true);
            }}
          >
            <Minus className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl font-bold text-foreground">Inventory Management</h2>
        <p className="text-muted-foreground">Track and manage stock levels</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Total Stock Units"
          value={totalStock}
          icon={Package}
          delay={0}
        />
        <StatCard
          title="Low Stock Items"
          value={lowStockCount}
          change="Needs attention"
          changeType="negative"
          icon={AlertTriangle}
          iconColor="text-yellow-600"
          delay={0.1}
        />
        <StatCard
          title="Out of Stock"
          value={outOfStockCount}
          change="Critical"
          changeType="negative"
          icon={AlertTriangle}
          iconColor="text-destructive"
          delay={0.2}
        />
      </div>

      {/* Inventory Table */}
      <DataTable
        data={products}
        columns={columns}
        searchPlaceholder="Search inventory..."
        isLoading={isLoading}
        emptyMessage="No products found"
      />

      {/* Recent Movements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-card border border-border rounded-xl overflow-hidden"
      >
        <div className="p-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Recent Stock Movements</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left p-4">Type</th>
                <th className="text-left p-4">Quantity</th>
                <th className="text-left p-4">Reason</th>
                <th className="text-left p-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {movements.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-muted-foreground">
                    No movements recorded
                  </td>
                </tr>
              ) : (
                movements.slice(0, 10).map((movement) => (
                  <tr key={movement.id} className="border-t border-border">
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        {movement.quantity > 0 ? (
                          <TrendingUp className="h-4 w-4 text-green-600" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-destructive" />
                        )}
                        <span className="capitalize">{movement.movement_type}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={movement.quantity > 0 ? 'text-green-600' : 'text-destructive'}>
                        {movement.quantity > 0 ? '+' : ''}{movement.quantity}
                      </span>
                    </td>
                    <td className="p-4 text-muted-foreground">
                      {movement.reason || '-'}
                    </td>
                    <td className="p-4 text-muted-foreground">
                      {new Date(movement.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Adjustment Dialog */}
      <Dialog open={showAdjustment} onOpenChange={setShowAdjustment}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Adjust Stock: {selectedProduct?.name}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Adjustment Type</Label>
              <Select
                value={adjustmentType}
                onValueChange={(value: 'in' | 'out' | 'adjustment') => setAdjustmentType(value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="in">Stock In (Add)</SelectItem>
                  <SelectItem value="out">Stock Out (Remove)</SelectItem>
                  <SelectItem value="adjustment">Adjustment</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Quantity</Label>
              <Input
                type="number"
                min={1}
                value={adjustmentQuantity}
                onChange={(e) => setAdjustmentQuantity(parseInt(e.target.value) || 0)}
              />
              <p className="text-sm text-muted-foreground mt-1">
                Current stock: {selectedProduct?.stock_quantity}
              </p>
            </div>
            <div>
              <Label>Reason</Label>
              <Textarea
                value={adjustmentReason}
                onChange={(e) => setAdjustmentReason(e.target.value)}
                placeholder="e.g., New shipment received, Damaged goods..."
              />
            </div>
            <Button onClick={handleAdjustment} className="w-full">
              Apply Adjustment
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
