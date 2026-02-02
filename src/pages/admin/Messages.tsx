import { motion } from 'framer-motion';
import { MessageSquare, Mail, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function AdminMessages() {
  const messages = [
    {
      id: '1',
      name: 'John Smith',
      email: 'john@example.com',
      subject: 'Question about shipping',
      message: 'Hi, I was wondering about international shipping options...',
      createdAt: new Date().toISOString(),
      read: false,
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      subject: 'Product inquiry',
      message: 'I would like to know more about the Oud Imperial fragrance...',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      read: true,
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl font-bold text-foreground">Messages</h2>
        <p className="text-muted-foreground">Customer inquiries and support requests</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card border border-border rounded-xl overflow-hidden"
      >
        {messages.length === 0 ? (
          <div className="p-12 text-center">
            <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No messages yet</h3>
            <p className="text-muted-foreground">Customer messages will appear here</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`p-4 hover:bg-muted/30 transition-colors cursor-pointer ${
                  !message.read ? 'bg-primary/5' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-foreground truncate">{message.name}</h4>
                      {!message.read && (
                        <Badge className="bg-primary text-primary-foreground text-xs">New</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mb-2">
                      <Mail className="h-3 w-3" />
                      {message.email}
                    </p>
                    <p className="font-medium text-foreground text-sm mb-1">{message.subject}</p>
                    <p className="text-sm text-muted-foreground line-clamp-2">{message.message}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {new Date(message.createdAt).toLocaleDateString()}
                    </p>
                    <Button variant="ghost" size="sm" className="mt-2">
                      Reply
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
