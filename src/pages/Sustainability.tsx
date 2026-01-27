import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PageTransition } from '@/components/PageTransition';
import { motion } from 'framer-motion';
import { Leaf, Recycle, Heart, Globe } from 'lucide-react';

const Sustainability = () => {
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

  const goals = [
    { year: "2025", goal: "100% renewable energy across all operations" },
    { year: "2027", goal: "Fully circular packaging system" },
    { year: "2030", goal: "Carbon negative operations" }
  ];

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
              <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">Our Commitment</p>
              <h1 className="text-4xl sm:text-5xl font-display font-light mb-4">
                <span className="text-gradient-gold">Sustainability</span>
              </h1>
              <div className="elegant-line w-24 mx-auto mt-6 mb-6" />
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Luxury and responsibility must coexist. We believe that the most 
                precious things in life are worth protecting—for generations to come.
              </p>
            </motion.div>

            {/* Initiatives Grid */}
            <div className="grid md:grid-cols-2 gap-8 mb-20">
              {initiatives.map((initiative, index) => (
                <motion.div
                  key={initiative.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card border border-border/30 p-8 hover:border-accent/50 transition-all group"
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
              className="bg-card border border-border/30 p-8 sm:p-12 mb-20"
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

            {/* Future Goals */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl mx-auto"
            >
              <h3 className="text-2xl font-display text-center mb-8">Our Roadmap</h3>
              <div className="space-y-6">
                {goals.map((goal, index) => (
                  <motion.div
                    key={goal.year}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-6"
                  >
                    <span className="text-2xl font-display text-accent">{goal.year}</span>
                    <div className="flex-1 pt-1">
                      <div className="h-px bg-gradient-to-r from-accent/50 to-transparent mb-3" />
                      <p className="text-muted-foreground">{goal.goal}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </PageTransition>
  );
};

export default Sustainability;
