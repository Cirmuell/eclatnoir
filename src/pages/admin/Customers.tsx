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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Eye, Mail, MessageSquare, Phone, Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAdminAuth } from '@/hooks/useAdminAuth';

interface Customer {
  id: string;
  user_id: string | null;
  email: string;
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  total_orders: number;
  total_spent: number;
  notes: string | null;
  tags: string[] | null;
  last_order_at: string | null;
  created_at: string;
}

interface Communication {
  id: string;
  customer_id: string;
  type: string;
  subject: string | null;
  content: string | null;
  created_at: string;
}

export default function AdminCustomers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [communications, setCommunications] = useState<Communication[]>([]);
  const [showDetails, setShowDetails] = useState(false);
  const [showNote, setShowNote] = useState(false);
  const [noteContent, setNoteContent] = useState('');
  const { toast } = useToast();
  const { user } = useAdminAuth();

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const { data, error } = await supabase
        .from('customers')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setCustomers(data || []);
    } catch (error) {
      console.error('Error fetching customers:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch customers',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCommunications = async (customerId: string) => {
    const { data, error } = await supabase
      .from('customer_communications')
      .select('*')
      .eq('customer_id', customerId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching communications:', error);
      return;
    }
    setCommunications(data || []);
  };

  const addNote = async () => {
    if (!selectedCustomer || !noteContent.trim()) return;

    try {
      const { error } = await supabase
        .from('customer_communications')
        .insert([{
          customer_id: selectedCustomer.id,
          type: 'note',
          content: noteContent,
          created_by: user?.id,
        }]);

      if (error) throw error;

      toast({
        title: 'Note Added',
        description: 'Customer note has been saved',
      });

      setShowNote(false);
      setNoteContent('');
      fetchCommunications(selectedCustomer.id);
    } catch (error) {
      console.error('Error adding note:', error);
      toast({
        title: 'Error',
        description: 'Failed to add note',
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

  const getInitials = (customer: Customer) => {
    if (customer.first_name && customer.last_name) {
      return `${customer.first_name[0]}${customer.last_name[0]}`.toUpperCase();
    }
    return customer.email.slice(0, 2).toUpperCase();
  };

  const columns: Column<Customer>[] = [
    {
      key: 'name',
      label: 'Customer',
      render: (customer) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-primary/10 text-primary text-sm">
              {getInitials(customer)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">
              {customer.first_name && customer.last_name
                ? `${customer.first_name} ${customer.last_name}`
                : customer.email.split('@')[0]}
            </p>
            <p className="text-sm text-muted-foreground">{customer.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'total_orders',
      label: 'Orders',
      render: (customer) => (
        <span className="font-medium">{customer.total_orders}</span>
      ),
    },
    {
      key: 'total_spent',
      label: 'Total Spent',
      render: (customer) => (
        <span className="font-medium">{formatCurrency(customer.total_spent)}</span>
      ),
    },
    {
      key: 'tags',
      label: 'Tags',
      render: (customer) => (
        <div className="flex gap-1 flex-wrap">
          {customer.tags?.slice(0, 2).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
          {customer.tags && customer.tags.length > 2 && (
            <Badge variant="outline" className="text-xs">
              +{customer.tags.length - 2}
            </Badge>
          )}
        </div>
      ),
    },
    {
      key: 'last_order_at',
      label: 'Last Order',
      render: (customer) => (
        <span className="text-muted-foreground">
          {customer.last_order_at
            ? new Date(customer.last_order_at).toLocaleDateString()
            : 'Never'}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (customer) => (
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setSelectedCustomer(customer);
              fetchCommunications(customer.id);
              setShowDetails(true);
            }}
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setSelectedCustomer(customer);
              setShowNote(true);
            }}
          >
            <MessageSquare className="h-4 w-4" />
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
        <h2 className="text-2xl font-bold text-foreground">Customer Management</h2>
        <p className="text-muted-foreground">View and manage customer relationships</p>
      </motion.div>

      <DataTable
        data={customers}
        columns={columns}
        searchPlaceholder="Search customers..."
        isLoading={isLoading}
        emptyMessage="No customers found"
        onAdd={() => {
          // TODO: Add customer form
        }}
        addLabel="Add Customer"
      />

      {/* Customer Details Dialog */}
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Customer Profile</DialogTitle>
          </DialogHeader>
          {selectedCustomer && (
            <div className="space-y-6">
              {/* Profile Header */}
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                    {getInitials(selectedCustomer)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl font-semibold">
                    {selectedCustomer.first_name && selectedCustomer.last_name
                      ? `${selectedCustomer.first_name} ${selectedCustomer.last_name}`
                      : 'Unknown Name'}
                  </h3>
                  <div className="flex gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Mail className="h-4 w-4" />
                      {selectedCustomer.email}
                    </span>
                    {selectedCustomer.phone && (
                      <span className="flex items-center gap-1">
                        <Phone className="h-4 w-4" />
                        {selectedCustomer.phone}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-muted/50 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold">{selectedCustomer.total_orders}</p>
                  <p className="text-sm text-muted-foreground">Total Orders</p>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold">{formatCurrency(selectedCustomer.total_spent)}</p>
                  <p className="text-sm text-muted-foreground">Total Spent</p>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold">
                    {selectedCustomer.last_order_at
                      ? new Date(selectedCustomer.last_order_at).toLocaleDateString()
                      : 'Never'}
                  </p>
                  <p className="text-sm text-muted-foreground">Last Order</p>
                </div>
              </div>

              {/* Tags */}
              {selectedCustomer.tags && selectedCustomer.tags.length > 0 && (
                <div>
                  <Label className="text-muted-foreground mb-2 block">Tags</Label>
                  <div className="flex gap-2 flex-wrap">
                    {selectedCustomer.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Notes */}
              {selectedCustomer.notes && (
                <div>
                  <Label className="text-muted-foreground mb-2 block">Notes</Label>
                  <p className="text-sm bg-muted/50 p-3 rounded-lg">{selectedCustomer.notes}</p>
                </div>
              )}

              {/* Communication History */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <Label className="text-muted-foreground">Communication History</Label>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowNote(true)}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add Note
                  </Button>
                </div>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {communications.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      No communications yet
                    </p>
                  ) : (
                    communications.map((comm) => (
                      <div
                        key={comm.id}
                        className="bg-muted/30 p-3 rounded-lg border-l-4 border-primary"
                      >
                        <div className="flex justify-between items-start mb-1">
                          <Badge variant="outline" className="text-xs capitalize">
                            {comm.type}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {new Date(comm.created_at).toLocaleString()}
                          </span>
                        </div>
                        {comm.subject && (
                          <p className="font-medium text-sm">{comm.subject}</p>
                        )}
                        <p className="text-sm text-muted-foreground">{comm.content}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Note Dialog */}
      <Dialog open={showNote} onOpenChange={setShowNote}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Note</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Note</Label>
              <Textarea
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                placeholder="Add a note about this customer..."
                rows={4}
              />
            </div>
            <Button onClick={addNote} className="w-full">
              Save Note
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
