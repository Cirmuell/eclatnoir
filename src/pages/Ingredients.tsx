import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PageTransition } from '@/components/PageTransition';
import { motion } from 'framer-motion';

const Ingredients = () => {
  const ingredients = [
    {
      name: "Bulgarian Rose",
      origin: "Valley of Roses, Bulgaria",
      description: "Hand-picked at dawn when the essential oil content peaks, our Rosa Damascena yields a fragrance of unparalleled depth and complexity.",
      rarity: "Rare",
      note: "Heart"
    },
    {
      name: "Mysore Sandalwood",
      origin: "Karnataka, India",
      description: "The finest sandalwood in the world, aged for 30 years before distillation. Each tree is sustainably harvested under strict government supervision.",
      rarity: "Very Rare",
      note: "Base"
    },
    {
      name: "Agarwood Oud",
      origin: "Assam, India",
      description: "Wild-harvested from century-old Aquilaria trees, our oud is among the rarest and most precious aromatics on Earth.",
      rarity: "Exceptional",
      note: "Base"
    },
    {
      name: "Grasse Jasmine",
      origin: "Grasse, France",
      description: "Jasmine grandiflorum picked under moonlight and processed within hours. Over 8,000 flowers create just one gram of absolute.",
      rarity: "Rare",
      note: "Heart"
    },
    {
      name: "Italian Bergamot",
      origin: "Calabria, Italy",
      description: "Cold-pressed from the peel of the finest Calabrian bergamot, this essence provides an unmatched citrus brilliance.",
      rarity: "Premium",
      note: "Top"
    },
    {
      name: "Tahitian Vanilla",
      origin: "Tahiti, French Polynesia",
      description: "Unlike Madagascar vanilla, Tahitian beans offer unique notes of cherry, licorice, and caramel with minimal bitter compounds.",
      rarity: "Very Rare",
      note: "Base"
    }
  ];

  const rarityColors: Record<string, string> = {
    'Premium': 'bg-foreground/20 text-foreground',
    'Rare': 'bg-accent/20 text-accent',
    'Very Rare': 'bg-secondary/20 text-secondary',
    'Exceptional': 'bg-accent text-background'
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
              <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">The Treasures</p>
              <h1 className="text-4xl sm:text-5xl font-display font-light mb-4">
                Rare <span className="text-gradient-gold">Ingredients</span>
              </h1>
              <div className="elegant-line w-24 mx-auto mt-6 mb-6" />
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We source only the most exceptional raw materials from their origins, 
                maintaining relationships with growers that span generations.
              </p>
            </motion.div>

            {/* Ingredients Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {ingredients.map((ingredient, index) => (
                <motion.div
                  key={ingredient.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card border border-border/30 p-6 hover:border-accent/50 transition-all group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[10px] px-2 py-1 uppercase tracking-wider ${rarityColors[ingredient.rarity]}`}>
                      {ingredient.rarity}
                    </span>
                    <span className="text-[10px] px-2 py-1 border border-border/50 text-muted-foreground uppercase tracking-wider">
                      {ingredient.note} Note
                    </span>
                  </div>
                  <h3 className="text-xl font-display mb-2 group-hover:text-accent transition-colors">
                    {ingredient.name}
                  </h3>
                  <p className="text-xs text-accent mb-4">{ingredient.origin}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {ingredient.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Sourcing Philosophy */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-20 grid md:grid-cols-2 gap-12 items-center"
            >
              <div>
                <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">Our Promise</p>
                <h3 className="text-2xl sm:text-3xl font-display font-light mb-6">
                  Ethical Sourcing, <span className="text-gradient-gold">Exceptional Quality</span>
                </h3>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Every ingredient tells a story of place, tradition, and human connection. 
                    We work directly with farmers and distillers, ensuring fair compensation 
                    and sustainable practices.
                  </p>
                  <p>
                    Our quality control begins in the field—we accept nothing less than 
                    perfection, rejecting over 70% of materials offered to us.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card border border-border/30 p-6 text-center">
                  <p className="text-3xl font-display text-accent mb-2">50+</p>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Countries</p>
                </div>
                <div className="bg-card border border-border/30 p-6 text-center">
                  <p className="text-3xl font-display text-accent mb-2">200+</p>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Ingredients</p>
                </div>
                <div className="bg-card border border-border/30 p-6 text-center">
                  <p className="text-3xl font-display text-accent mb-2">100%</p>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Natural</p>
                </div>
                <div className="bg-card border border-border/30 p-6 text-center">
                  <p className="text-3xl font-display text-accent mb-2">30%</p>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Acceptance Rate</p>
                </div>
              </div>
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </PageTransition>
  );
};

export default Ingredients;
