import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/integrations/supabase/client';
import { DataTable, Column } from '@/components/admin/DataTable';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Eye, Truck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Json } from '@/integrations/supabase/types';

interface Order {
  id: string;
  user_id: string;
  total_amount: number;
  status: string;
  tracking_number: string | null;
  carrier: string | null;
  shipping_address: Json | null;
  created_at: string;
  updated_at: string;
}

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orderItems, setOrderItems] = useState<Array<{
    id: string;
    product_name: string;
    quantity: number;
    price: number;
    size: string | null;
  }>>([]);
  const [showDetails, setShowDetails] = useState(false);
  const [showShipping, setShowShipping] = useState(false);
  const [trackingNumber, setTrackingNumber] = useState('');
  const [carrier, setCarrier] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setOrders(data || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch orders',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchOrderItems = async (orderId: string) => {
    const { data, error } = await supabase
      .from('order_items')
      .select('id, product_name, quantity, price, size')
      .eq('order_id', orderId);

    if (error) {
      console.error('Error fetching order items:', error);
      return;
    }
    setOrderItems(data || []);
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status })
        .eq('id', orderId);

      if (error) throw error;

      setOrders(orders.map(o => o.id === orderId ? { ...o, status } : o));
      toast({
        title: 'Status Updated',
        description: `Order status changed to ${status}`,
      });
    } catch (error) {
      console.error('Error updating order:', error);
      toast({
        title: 'Error',
        description: 'Failed to update order status',
        variant: 'destructive',
      });
    }
  };

  const updateShippingInfo = async () => {
    if (!selectedOrder) return;

    try {
      const { error } = await supabase
        .from('orders')
        .update({
          tracking_number: trackingNumber,
          carrier: carrier,
          status: 'shipped',
        })
        .eq('id', selectedOrder.id);

      if (error) throw error;

      setOrders(orders.map(o =>
        o.id === selectedOrder.id
          ? { ...o, tracking_number: trackingNumber, carrier, status: 'shipped' }
          : o
      ));
      setShowShipping(false);
      setTrackingNumber('');
      setCarrier('');
      toast({
        title: 'Shipping Updated',
        description: 'Tracking information has been added',
      });
    } catch (error) {
      console.error('Error updating shipping:', error);
      toast({
        title: 'Error',
        description: 'Failed to update shipping info',
        variant: 'destructive',
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'processing':
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-destructive/10 text-destructive';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const columns: Column<Order>[] = [
    {
      key: 'id',
      label: 'Order ID',
      render: (order) => (
        <span className="font-mono text-sm">#{order.id.slice(0, 8)}</span>
      ),
    },
    {
      key: 'total_amount',
      label: 'Amount',
      render: (order) => (
        <span className="font-medium">{formatCurrency(order.total_amount)}</span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (order) => (
        <Select
          value={order.status}
          onValueChange={(value) => updateOrderStatus(order.id, value)}
        >
          <SelectTrigger className="w-32 h-8">
            <Badge className={getStatusColor(order.status)}>
              {order.status}
            </Badge>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="processing">Processing</SelectItem>
            <SelectItem value="shipped">Shipped</SelectItem>
            <SelectItem value="delivered">Delivered</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      ),
    },
    {
      key: 'tracking_number',
      label: 'Tracking',
      render: (order) => (
        order.tracking_number ? (
          <span className="font-mono text-sm">{order.tracking_number}</span>
        ) : (
          <span className="text-muted-foreground text-sm">No tracking</span>
        )
      ),
    },
    {
      key: 'created_at',
      label: 'Date',
      render: (order) => (
        <span className="text-muted-foreground">
          {new Date(order.created_at).toLocaleDateString()}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (order) => (
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setSelectedOrder(order);
              fetchOrderItems(order.id);
              setShowDetails(true);
            }}
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setSelectedOrder(order);
              setTrackingNumber(order.tracking_number || '');
              setCarrier(order.carrier || '');
              setShowShipping(true);
            }}
          >
            <Truck className="h-4 w-4" />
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
        <h2 className="text-2xl font-bold text-foreground">Order Management</h2>
        <p className="text-muted-foreground">View and manage customer orders</p>
      </motion.div>

      <DataTable
        data={orders}
        columns={columns}
        searchPlaceholder="Search orders..."
        isLoading={isLoading}
        emptyMessage="No orders found"
      />

      {/* Order Details Dialog */}
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              Order #{selectedOrder?.id.slice(0, 8)}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-muted-foreground">Status</Label>
                <Badge className={getStatusColor(selectedOrder?.status || '')}>
                  {selectedOrder?.status}
                </Badge>
              </div>
              <div>
                <Label className="text-muted-foreground">Total</Label>
                <p className="font-semibold">
                  {formatCurrency(selectedOrder?.total_amount || 0)}
                </p>
              </div>
              <div>
                <Label className="text-muted-foreground">Date</Label>
                <p>
                  {selectedOrder && new Date(selectedOrder.created_at).toLocaleString()}
                </p>
              </div>
              <div>
                <Label className="text-muted-foreground">Tracking</Label>
                <p className="font-mono">
                  {selectedOrder?.tracking_number || 'Not shipped'}
                </p>
              </div>
            </div>

            <div>
              <Label className="text-muted-foreground mb-2 block">Shipping Address</Label>
              {selectedOrder?.shipping_address && typeof selectedOrder.shipping_address === 'object' ? (
                <div className="bg-muted/50 p-4 rounded-lg text-sm">
                  <p>{(selectedOrder.shipping_address as Record<string, string>).firstName} {(selectedOrder.shipping_address as Record<string, string>).lastName}</p>
                  <p>{(selectedOrder.shipping_address as Record<string, string>).address}</p>
                  <p>{(selectedOrder.shipping_address as Record<string, string>).city}, {(selectedOrder.shipping_address as Record<string, string>).state} {(selectedOrder.shipping_address as Record<string, string>).zip}</p>
                </div>
              ) : (
                <p className="text-muted-foreground">No address provided</p>
              )}
            </div>

            <div>
              <Label className="text-muted-foreground mb-2 block">Order Items</Label>
              <div className="border border-border rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left p-3">Product</th>
                      <th className="text-left p-3">Size</th>
                      <th className="text-left p-3">Qty</th>
                      <th className="text-right p-3">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orderItems.map((item) => (
                      <tr key={item.id} className="border-t border-border">
                        <td className="p-3">{item.product_name}</td>
                        <td className="p-3">{item.size || '-'}</td>
                        <td className="p-3">{item.quantity}</td>
                        <td className="p-3 text-right">{formatCurrency(item.price)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Shipping Dialog */}
      <Dialog open={showShipping} onOpenChange={setShowShipping}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Shipping Information</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="carrier">Carrier</Label>
              <Select value={carrier} onValueChange={setCarrier}>
                <SelectTrigger>
                  <SelectValue placeholder="Select carrier" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="usps">USPS</SelectItem>
                  <SelectItem value="fedex">FedEx</SelectItem>
                  <SelectItem value="ups">UPS</SelectItem>
                  <SelectItem value="dhl">DHL</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="tracking">Tracking Number</Label>
              <Input
                id="tracking"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                placeholder="Enter tracking number"
              />
            </div>
            <Button onClick={updateShippingInfo} className="w-full">
              Update Shipping
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
