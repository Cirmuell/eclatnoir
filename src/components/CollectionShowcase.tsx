import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import collectionImage from '@/assets/perfume-collection.jpg';

export const CollectionShowcase = () => {
  const collections = [
    {
      id: 1,
      name: 'Noir Collection',
      description: 'Dark, mysterious, unforgettable',
      image: collectionImage
    },
    {
      id: 2,
      name: 'Jardin Collection',
      description: 'Fresh gardens at dawn',
      image: collectionImage
    },
    {
      id: 3,
      name: 'Oud Collection',
      description: 'The essence of luxury',
      image: collectionImage
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-card relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--accent)) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">
            Curated Excellence
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light mb-4">
            <span className="text-foreground">Our</span>{' '}
            <span className="text-gradient-gold">Collections</span>
          </h2>
          <div className="elegant-line w-24 mx-auto mt-6" />
        </motion.div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <Link to="/collections" className="group block relative overflow-hidden aspect-[4/5]">
                <motion.img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                
                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <h3 className="font-display text-xl sm:text-2xl text-foreground mb-2 group-hover:text-accent transition-colors">
                    {collection.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {collection.description}
                  </p>
                  <span className="inline-flex items-center text-accent text-xs uppercase tracking-widest group-hover:gap-3 gap-2 transition-all">
                    Explore
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
                
                {/* Border Accent */}
                <div className="absolute inset-0 border border-accent/0 group-hover:border-accent/30 transition-colors" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12 sm:mt-16"
        >
          <Link to="/collections">
            <Button className="btn-hero group">
              View All Collections
              <ArrowRight className="ml-3 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};