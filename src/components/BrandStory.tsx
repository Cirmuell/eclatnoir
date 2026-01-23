import { motion } from 'framer-motion';

export const BrandStory = () => {
  return (
    <section className="py-16 sm:py-24 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">
              Since 1892
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light mb-6 leading-tight">
              A Legacy of{' '}
              <span className="text-gradient-gold">Exceptional</span>{' '}
              Craftsmanship
            </h2>
            <div className="elegant-line w-24 mb-8" />
            
            <div className="space-y-4 text-muted-foreground text-sm sm:text-base leading-relaxed">
              <p>
                For over a century, Éclat Noir has stood as a beacon of excellence in the 
                world of haute parfumerie. Our journey began in a small atelier in Grasse, 
                where our founder, Henri Laurent, first combined rare ingredients to create 
                fragrances that would captivate generations.
              </p>
              <p>
                Today, we continue this tradition with the same unwavering commitment to 
                quality. Each bottle represents months of meticulous development, using 
                only the finest raw materials sourced from around the world.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10">
              <div>
                <span className="block text-2xl sm:text-3xl font-display text-accent">130+</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Years</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-display text-accent">48</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Fragrances</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-display text-accent">12</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Countries</span>
              </div>
            </div>
          </motion.div>

          {/* Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-muted/30 relative">
              {/* Decorative Frame */}
              <div className="absolute inset-4 sm:inset-8 border border-accent/20" />
              
              {/* Content */}
              <div className="absolute inset-0 flex items-center justify-center p-8">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-6 border border-accent/30 rotate-45">
                    <div className="w-full h-full border border-accent/30 -rotate-45 flex items-center justify-center">
                      <span className="text-accent text-2xl font-display">É</span>
                    </div>
                  </div>
                  <p className="font-display text-lg sm:text-xl text-foreground mb-2">
                    "Fragrance is the poetry of the senses"
                  </p>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">
                    — Henri Laurent, Founder
                  </p>
                </div>
              </div>
            </div>
            
            {/* Accent Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border border-accent/20" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border border-accent/20" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};