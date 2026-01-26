import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PageTransition } from '@/components/PageTransition';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message Sent",
        description: "Thank you for contacting us. We'll respond within 24 hours.",
      });
    }, 1500);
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
              className="text-center mb-16"
            >
              <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">Get in Touch</p>
              <h1 className="text-4xl sm:text-5xl font-display font-light mb-4">
                <span className="text-gradient-gold">Contact</span> Us
              </h1>
              <div className="elegant-line w-24 mx-auto mt-6 mb-6" />
              <p className="text-muted-foreground max-w-xl mx-auto">
                We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs uppercase tracking-wider text-foreground/70 mb-2 block">First Name</label>
                      <Input 
                        placeholder="John" 
                        className="bg-card border-border/50"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs uppercase tracking-wider text-foreground/70 mb-2 block">Last Name</label>
                      <Input 
                        placeholder="Doe" 
                        className="bg-card border-border/50"
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-xs uppercase tracking-wider text-foreground/70 mb-2 block">Email</label>
                    <Input 
                      type="email" 
                      placeholder="john@example.com" 
                      className="bg-card border-border/50"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="text-xs uppercase tracking-wider text-foreground/70 mb-2 block">Subject</label>
                    <Input 
                      placeholder="How can we help?" 
                      className="bg-card border-border/50"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="text-xs uppercase tracking-wider text-foreground/70 mb-2 block">Message</label>
                    <Textarea 
                      placeholder="Your message..." 
                      className="bg-card border-border/50 min-h-[150px]"
                      required
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="btn-luxury w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                    <Send className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-8"
              >
                <div className="bg-card p-8 border border-border/30">
                  <h3 className="text-xl font-display mb-6">Visit Our Maison</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-accent/10 text-accent">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium mb-1">Address</p>
                        <p className="text-muted-foreground text-sm">
                          31 Rue du Faubourg Saint-Honoré<br />
                          75008 Paris, France
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-accent/10 text-accent">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium mb-1">Email</p>
                        <p className="text-muted-foreground text-sm">contact@eclatnoir.com</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-accent/10 text-accent">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium mb-1">Phone</p>
                        <p className="text-muted-foreground text-sm">+33 1 42 65 00 00</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-card p-8 border border-border/30">
                  <h3 className="text-xl font-display mb-4">Opening Hours</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Monday - Friday</span>
                      <span>10:00 - 19:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Saturday</span>
                      <span>10:00 - 20:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sunday</span>
                      <span>11:00 - 18:00</span>
                    </div>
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

export default Contact;
