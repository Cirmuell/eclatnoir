import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PageTransition } from '@/components/PageTransition';
import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQ = () => {
  const faqs = [
    {
      question: "What makes Éclat Noir fragrances unique?",
      answer: "Each Éclat Noir fragrance is crafted using only the finest ingredients sourced from around the world. Our master perfumers blend traditional techniques with contemporary innovation, creating scents that are both timeless and distinctive."
    },
    {
      question: "How long do your fragrances last?",
      answer: "Our Eau de Parfum formulations are designed for longevity. Depending on the fragrance and your skin type, you can expect 8-12 hours of wear. Oud-based fragrances tend to last even longer due to their rich, complex base notes."
    },
    {
      question: "Can I get samples before purchasing?",
      answer: "Yes! We offer a Discovery Set featuring 5 of our signature fragrances in 2ml sample sizes. This allows you to experience each scent before committing to a full bottle."
    },
    {
      question: "Are your products cruelty-free?",
      answer: "Absolutely. Éclat Noir is committed to ethical beauty. We never test on animals, and we work only with suppliers who share our values. All our fragrances are vegan-friendly."
    },
    {
      question: "How should I store my perfume?",
      answer: "To preserve the integrity of your fragrance, store it in a cool, dark place away from direct sunlight and heat. Keep the cap on when not in use. Properly stored, our fragrances will maintain their quality for years."
    },
    {
      question: "Do you offer gift wrapping?",
      answer: "Every Éclat Noir purchase comes in our signature luxury packaging at no extra cost. For special occasions, we offer premium gift wrapping with a personalized message card."
    },
    {
      question: "What is your return policy?",
      answer: "We want you to love your fragrance. Unopened items can be returned within 30 days for a full refund. If you receive a defective product, we'll replace it immediately or provide a full refund."
    },
    {
      question: "Do you ship internationally?",
      answer: "Yes, we ship to over 50 countries worldwide. International shipping typically takes 7-14 business days. Shipping costs and delivery times vary by location."
    },
    {
      question: "How can I track my order?",
      answer: "Once your order ships, you'll receive an email with a tracking number and link. You can also log into your account on our website to view your order status and tracking information."
    },
    {
      question: "Are there any ingredients I should be aware of?",
      answer: "All ingredients are listed on our product pages. If you have specific allergies or sensitivities, please contact our customer service team for detailed ingredient information before purchasing."
    }
  ];

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <Header cartItemCount={0} onCartClick={() => {}} />
        
        <main className="pt-24 sm:pt-32 pb-16">
          <div className="container mx-auto px-4 max-w-3xl">
            {/* Header */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">Help Center</p>
              <h1 className="text-4xl sm:text-5xl font-display font-light mb-4">
                Frequently Asked <span className="text-gradient-gold">Questions</span>
              </h1>
              <div className="elegant-line w-24 mx-auto mt-6 mb-6" />
              <p className="text-muted-foreground">
                Find answers to common questions about our fragrances and services.
              </p>
            </motion.div>

            {/* FAQ Accordion */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem 
                    key={index} 
                    value={`item-${index}`}
                    className="bg-card border border-border/30 px-6"
                  >
                    <AccordionTrigger className="text-left hover:text-accent transition-colors">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>

            {/* Contact CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-16 text-center bg-card p-8 border border-border/30"
            >
              <h3 className="text-xl font-display mb-3">Still have questions?</h3>
              <p className="text-muted-foreground mb-4">
                Our customer service team is here to help.
              </p>
              <a 
                href="/contact" 
                className="text-accent hover:text-accent/80 uppercase tracking-wider text-sm transition-colors"
              >
                Contact Us →
              </a>
            </motion.div>
          </div>
        </main>
        
        <Footer />
      </div>
    </PageTransition>
  );
};

export default FAQ;
