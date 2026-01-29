import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BrandStory } from '@/components/BrandStory';
import { PageTransition } from '@/components/PageTransition';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { ShoppingCart } from '@/components/ShoppingCart';
import { useCart } from '@/hooks/useCart';
import { Leaf, Recycle, Heart, Globe } from 'lucide-react';

const About = () => {
  const { cartItems, isCartOpen, setIsCartOpen, handleUpdateQuantity, handleRemoveItem, cartItemCount } = useCart();

  // Craftsmanship data
  const techniques = [
    {
      title: "Enfleurage",
      description: "An ancient art of extracting fragrance from delicate flowers by laying them on purified fat. This painstaking process captures the most ethereal notes that modern methods cannot replicate.",
      detail: "Each batch requires up to 30 changes of flowers over several weeks."
    },
    {
      title: "Maceration",
      description: "Our perfumes rest in darkness for a minimum of six months, allowing the aromatic compounds to marry and mature. This patience is what transforms good perfume into exceptional art.",
      detail: "The finest compositions may rest for up to two years."
    },
    {
      title: "Blending",
      description: "Our master perfumers hand-blend each composition using antique graduated beakers, measuring by sight and intuition honed over decades of practice.",
      detail: "A single formula may contain over 200 individual ingredients."
    },
    {
      title: "Filtration",
      description: "Triple cold-filtration through activated charcoal ensures absolute clarity while preserving the integrity of each precious note.",
      detail: "This process takes 72 hours per batch."
    }
  ];

  // Ingredients data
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

  // Sustainability data
  const initiatives = [
    {
      icon: Leaf,
      title: "Sustainable Sourcing",
      description: "We work with certified sustainable farms and cooperatives, ensuring our supply chain supports both communities and ecosystems.",
      stats: "100% traceable ingredients"
    },
    {
      icon: Recycle,
      title: "Eco-Conscious Packaging",
      description: "Our bottles are made from 40% recycled glass, caps from FSC-certified wood, and all packaging is fully recyclable or biodegradable.",
      stats: "Zero single-use plastic"
    },
    {
      icon: Heart,
      title: "Community Investment",
      description: "5% of every purchase funds education and healthcare in the farming communities that grow our precious ingredients.",
      stats: "$2M+ donated since 2015"
    },
    {
      icon: Globe,
      title: "Carbon Neutral",
      description: "We've achieved carbon neutrality through renewable energy, optimized shipping, and verified offset programs.",
      stats: "Net zero since 2021"
    }
  ];

  const rarityColors: Record<string, string> = {
    'Premium': 'bg-foreground/20 text-foreground',
    'Rare': 'bg-accent/20 text-accent',
    'Very Rare': 'bg-secondary/20 text-secondary',
    'Exceptional': 'bg-accent text-background'
  };

  const values = [
    { number: "130+", label: "Years of Heritage" },
    { number: "47", label: "Master Perfumers" },
    { number: "200+", label: "Rare Ingredients" },
    { number: "6mo", label: "Minimum Maceration" }
  ];

  const handleCheckout = () => {
    setIsCartOpen(false);
    window.location.href = '/checkout';
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <Header cartItemCount={cartItemCount} onCartClick={() => setIsCartOpen(true)} />
        <main className="pt-24 sm:pt-32">
          {/* Hero Section */}
          <div className="container mx-auto px-4 mb-16">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
              <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">Our Heritage</p>
              <h1 className="text-4xl sm:text-5xl font-display font-light mb-4">La <span className="text-gradient-gold">Maison</span></h1>
              <div className="elegant-line w-24 mx-auto mt-6 mb-6" />
              <p className="text-muted-foreground max-w-xl mx-auto">Discover the art of perfumery that has defined luxury since 1892.</p>
            </motion.div>
          </div>

          {/* Brand Story */}
          <BrandStory />

          {/* Craftsmanship Section */}
          <section className="py-20 bg-card">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">The Art</p>
                <h2 className="text-3xl sm:text-4xl font-display font-light mb-4">
                  Our <span className="text-gradient-gold">Craftsmanship</span>
                </h2>
                <div className="elegant-line w-24 mx-auto mt-6 mb-6" />
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  For over a century, our maison has preserved the ancient techniques of 
                  haute parfumerie while embracing innovations that honor our traditions.
                </p>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
              >
                {values.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                    className="text-center"
                  >
                    <p className="text-4xl sm:text-5xl font-display text-accent mb-2">{item.number}</p>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">{item.label}</p>
                  </motion.div>
                ))}
              </motion.div>

              {/* Techniques */}
              <div className="space-y-12">
                {techniques.map((technique, index) => (
                  <motion.div
                    key={technique.title}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className={`grid md:grid-cols-2 gap-8 items-center`}
                  >
                    <div className={`${index % 2 === 1 ? 'md:order-2' : ''}`}>
                      <div className="aspect-[4/3] bg-background border border-border/30 flex items-center justify-center">
                        <div className="text-center p-8">
                          <p className="text-6xl font-display text-accent/20 mb-4">0{index + 1}</p>
                          <p className="text-xs uppercase tracking-widest text-muted-foreground">Technique</p>
                        </div>
                      </div>
                    </div>
                    <div className={`${index % 2 === 1 ? 'md:order-1' : ''}`}>
                      <h3 className="text-2xl font-display mb-4">{technique.title}</h3>
                      <p className="text-muted-foreground mb-4 leading-relaxed">{technique.description}</p>
                      <p className="text-sm text-accent italic">{technique.detail}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Ingredients Section */}
          <section className="py-20">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">The Treasures</p>
                <h2 className="text-3xl sm:text-4xl font-display font-light mb-4">
                  Rare <span className="text-gradient-gold">Ingredients</span>
                </h2>
                <div className="elegant-line w-24 mx-auto mt-6 mb-6" />
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  We source only the most exceptional raw materials from their origins, 
                  maintaining relationships with growers that span generations.
                </p>
              </motion.div>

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
            </div>
          </section>

          {/* Sustainability Section */}
          <section className="py-20 bg-card">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">Our Commitment</p>
                <h2 className="text-3xl sm:text-4xl font-display font-light mb-4">
                  <span className="text-gradient-gold">Sustainability</span>
                </h2>
                <div className="elegant-line w-24 mx-auto mt-6 mb-6" />
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Luxury and responsibility must coexist. We believe that the most 
                  precious things in life are worth protecting—for generations to come.
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-8 mb-16">
                {initiatives.map((initiative, index) => (
                  <motion.div
                    key={initiative.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-background border border-border/30 p-8 hover:border-accent/50 transition-all group"
                  >
                    <initiative.icon className="w-10 h-10 text-accent mb-6 group-hover:scale-110 transition-transform" />
                    <h3 className="text-xl font-display mb-4">{initiative.title}</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">{initiative.description}</p>
                    <p className="text-sm text-accent font-medium">{initiative.stats}</p>
                  </motion.div>
                ))}
              </div>

              {/* Impact Numbers */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-background border border-border/30 p-8 sm:p-12"
              >
                <h3 className="text-2xl font-display text-center mb-12">Our Impact</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  <div className="text-center">
                    <p className="text-4xl sm:text-5xl font-display text-accent mb-2">847</p>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Families Supported</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl sm:text-5xl font-display text-accent mb-2">12K</p>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Trees Planted</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl sm:text-5xl font-display text-accent mb-2">0</p>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Plastic Bottles</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl sm:text-5xl font-display text-accent mb-2">100%</p>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Natural Ingredients</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </main>
        <Footer />
        <ShoppingCart 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          cartItems={cartItems} 
          onUpdateQuantity={handleUpdateQuantity} 
          onRemoveItem={handleRemoveItem} 
          onCheckout={handleCheckout} 
        />
      </div>
    </PageTransition>
  );
};

export default About;
