import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/integrations/supabase/client';
import { DataTable, Column } from '@/components/admin/DataTable';
import { ProductImageUpload } from '@/components/admin/ProductImageUpload';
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
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Edit, Trash2, Image as ImageIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';

const productSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(200, 'Name must be under 200 characters'),
  description: z.string().trim().max(5000, 'Description must be under 5000 characters').nullable().optional(),
  price: z.number().min(0, 'Price must be positive').max(999999, 'Price too large'),
  cost_price: z.number().min(0, 'Cost must be positive').max(999999, 'Cost too large').nullable().optional(),
  sku: z.string().trim().max(50, 'SKU must be under 50 characters').nullable().optional(),
  category: z.enum(['perfume', 'collection', 'gift-set']),
  stock_quantity: z.number().int('Must be a whole number').min(0, 'Cannot be negative').max(999999, 'Too large'),
  low_stock_threshold: z.number().int('Must be a whole number').min(0, 'Cannot be negative').max(999999, 'Too large'),
  image_url: z.string().max(2048).nullable().optional(),
  scent: z.string().trim().max(200, 'Scent must be under 200 characters').nullable().optional(),
  intensity: z.enum(['Light', 'Moderate', 'Intense', 'Very Intense']).nullable().optional(),
  is_active: z.boolean(),
  featured: z.boolean(),
});

interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  cost_price: number | null;
  sku: string | null;
  category: string;
  stock_quantity: number;
  low_stock_threshold: number;
  image_url: string | null;
  images?: string[];
  scent: string | null;
  intensity: string | null;
  is_active: boolean;
  featured: boolean;
  created_at: string;
}

const emptyProduct: Partial<Product> = {
  name: '',
  description: '',
  price: 0,
  cost_price: 0,
  sku: '',
  category: 'perfume',
  stock_quantity: 0,
  low_stock_threshold: 10,
  image_url: '',
  images: [],
  scent: '',
  intensity: 'Moderate',
  is_active: true,
  featured: false,
};

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showEditor, setShowEditor] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product>>(emptyProduct);
  const [isEditing, setIsEditing] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const { toast } = useToast();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error('Error fetching products:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch products',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    // Validate inputs
    const result = productSchema.safeParse({
      name: editingProduct.name,
      description: editingProduct.description || null,
      price: editingProduct.price ?? 0,
      cost_price: editingProduct.cost_price ?? null,
      sku: editingProduct.sku || null,
      category: editingProduct.category || 'perfume',
      stock_quantity: editingProduct.stock_quantity ?? 0,
      low_stock_threshold: editingProduct.low_stock_threshold ?? 10,
      image_url: editingProduct.image_url || null,
      scent: editingProduct.scent || null,
      intensity: editingProduct.intensity || null,
      is_active: editingProduct.is_active ?? true,
      featured: editingProduct.featured ?? false,
    });

    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0]?.toString();
        if (field) errors[field] = err.message;
      });
      setValidationErrors(errors);
      toast({
        title: 'Validation Error',
        description: 'Please fix the highlighted fields',
        variant: 'destructive',
      });
      return;
    }

    setValidationErrors({});
    const validated = result.data;

    try {
      if (isEditing && editingProduct.id) {
        const { error } = await supabase
          .from('products')
          .update(validated)
          .eq('id', editingProduct.id);

        if (error) throw error;

        setProducts(products.map(p =>
          p.id === editingProduct.id ? { ...p, ...validated } as Product : p
        ));
        toast({ title: 'Product Updated', description: 'Product has been updated successfully' });
      } else {
        const { data, error } = await supabase
          .from('products')
          .insert([validated as any])
          .select()
          .single();

        if (error) throw error;
        setProducts([data, ...products]);
        toast({ title: 'Product Created', description: 'New product has been added' });
      }

      setShowEditor(false);
      setEditingProduct(emptyProduct);
    } catch (error) {
      console.error('Error saving product:', error);
      toast({
        title: 'Error',
        description: 'Failed to save product',
        variant: 'destructive',
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setProducts(products.filter(p => p.id !== id));
      toast({ title: 'Product Deleted', description: 'Product has been removed' });
    } catch (error) {
      console.error('Error deleting product:', error);
      toast({
        title: 'Error',
        description: 'Failed to delete product',
        variant: 'destructive',
      });
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const columns: Column<Product>[] = [
    {
      key: 'image',
      label: 'Image',
      render: (product) => (
        <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted flex items-center justify-center">
          {product.image_url ? (
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <ImageIcon className="h-5 w-5 text-muted-foreground" />
          )}
        </div>
      ),
    },
    {
      key: 'name',
      label: 'Product',
      render: (product) => (
        <div>
          <p className="font-medium">{product.name}</p>
          <p className="text-sm text-muted-foreground">{product.sku || 'No SKU'}</p>
        </div>
      ),
    },
    {
      key: 'price',
      label: 'Price',
      render: (product) => (
        <span className="font-medium">{formatCurrency(product.price)}</span>
      ),
    },
    {
      key: 'stock_quantity',
      label: 'Stock',
      render: (product) => (
        <div className="flex items-center gap-2">
          <span>{product.stock_quantity}</span>
          {product.stock_quantity <= product.low_stock_threshold && (
            <Badge variant="destructive" className="text-xs">Low</Badge>
          )}
        </div>
      ),
    },
    {
      key: 'is_active',
      label: 'Status',
      render: (product) => (
        <Badge variant={product.is_active ? 'default' : 'secondary'}>
          {product.is_active ? 'Active' : 'Inactive'}
        </Badge>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (product) => (
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setEditingProduct(product);
              setIsEditing(true);
              setValidationErrors({});
              setShowEditor(true);
            }}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-destructive hover:text-destructive"
            onClick={() => handleDelete(product.id)}
          >
            <Trash2 className="h-4 w-4" />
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
        <h2 className="text-2xl font-bold text-foreground">Product Management</h2>
        <p className="text-muted-foreground">Add, edit, and manage your product catalog</p>
      </motion.div>

      <DataTable
        data={products}
        columns={columns}
        searchPlaceholder="Search products..."
        isLoading={isLoading}
        emptyMessage="No products found"
        onAdd={() => {
          setEditingProduct(emptyProduct);
          setIsEditing(false);
          setValidationErrors({});
          setShowEditor(true);
        }}
        addLabel="Add Product"
      />

      {/* Product Editor Dialog */}
      <Dialog open={showEditor} onOpenChange={setShowEditor}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {isEditing ? 'Edit Product' : 'Add New Product'}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Product Name *</Label>
                <Input
                  id="name"
                  value={editingProduct.name || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  maxLength={200}
                  className={validationErrors.name ? 'border-destructive' : ''}
                />
                {validationErrors.name && <p className="text-sm text-destructive mt-1">{validationErrors.name}</p>}
              </div>
              <div>
                <Label htmlFor="sku">SKU</Label>
                <Input
                  id="sku"
                  value={editingProduct.sku || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, sku: e.target.value })}
                  maxLength={50}
                  className={validationErrors.sku ? 'border-destructive' : ''}
                />
                {validationErrors.sku && <p className="text-sm text-destructive mt-1">{validationErrors.sku}</p>}
              </div>
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={editingProduct.description || ''}
                onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                rows={3}
                maxLength={5000}
                className={validationErrors.description ? 'border-destructive' : ''}
              />
              {validationErrors.description && <p className="text-sm text-destructive mt-1">{validationErrors.description}</p>}
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="price">Price ($)</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  min="0"
                  max="999999"
                  value={editingProduct.price || 0}
                  onChange={(e) => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) || 0 })}
                  className={validationErrors.price ? 'border-destructive' : ''}
                />
                {validationErrors.price && <p className="text-sm text-destructive mt-1">{validationErrors.price}</p>}
              </div>
              <div>
                <Label htmlFor="cost_price">Cost Price ($)</Label>
                <Input
                  id="cost_price"
                  type="number"
                  step="0.01"
                  value={editingProduct.cost_price || 0}
                  onChange={(e) => setEditingProduct({ ...editingProduct, cost_price: parseFloat(e.target.value) })}
                />
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Select
                  value={editingProduct.category || 'perfume'}
                  onValueChange={(value) => setEditingProduct({ ...editingProduct, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="perfume">Perfume</SelectItem>
                    <SelectItem value="collection">Collection</SelectItem>
                    <SelectItem value="gift-set">Gift Set</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="stock">Stock Quantity</Label>
                <Input
                  id="stock"
                  type="number"
                  value={editingProduct.stock_quantity || 0}
                  onChange={(e) => setEditingProduct({ ...editingProduct, stock_quantity: parseInt(e.target.value) })}
                />
              </div>
              <div>
                <Label htmlFor="threshold">Low Stock Threshold</Label>
                <Input
                  id="threshold"
                  type="number"
                  value={editingProduct.low_stock_threshold || 10}
                  onChange={(e) => setEditingProduct({ ...editingProduct, low_stock_threshold: parseInt(e.target.value) })}
                />
              </div>
            </div>

            <ProductImageUpload
              images={editingProduct.images || (editingProduct.image_url ? [editingProduct.image_url] : [])}
              onImagesChange={(images) => setEditingProduct({ 
                ...editingProduct, 
                images,
                image_url: images[0] || '' 
              })}
              maxImages={5}
            />

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="scent">Scent</Label>
                <Input
                  id="scent"
                  value={editingProduct.scent || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, scent: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="intensity">Intensity</Label>
                <Select
                  value={editingProduct.intensity || 'Moderate'}
                  onValueChange={(value) => setEditingProduct({ ...editingProduct, intensity: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Light">Light</SelectItem>
                    <SelectItem value="Moderate">Moderate</SelectItem>
                    <SelectItem value="Intense">Intense</SelectItem>
                    <SelectItem value="Very Intense">Very Intense</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex gap-8">
              <div className="flex items-center gap-2">
                <Switch
                  id="is_active"
                  checked={editingProduct.is_active}
                  onCheckedChange={(checked) => setEditingProduct({ ...editingProduct, is_active: checked })}
                />
                <Label htmlFor="is_active">Active</Label>
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  id="featured"
                  checked={editingProduct.featured}
                  onCheckedChange={(checked) => setEditingProduct({ ...editingProduct, featured: checked })}
                />
                <Label htmlFor="featured">Featured</Label>
              </div>
            </div>

            <Button onClick={handleSave} className="w-full">
              {isEditing ? 'Update Product' : 'Add Product'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
