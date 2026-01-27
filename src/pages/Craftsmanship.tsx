import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PageTransition } from '@/components/PageTransition';
import { motion } from 'framer-motion';

const Craftsmanship = () => {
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

  const values = [
    { number: "130+", label: "Years of Heritage" },
    { number: "47", label: "Master Perfumers" },
    { number: "200+", label: "Rare Ingredients" },
    { number: "6mo", label: "Minimum Maceration" }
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
              <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">The Art</p>
              <h1 className="text-4xl sm:text-5xl font-display font-light mb-4">
                Our <span className="text-gradient-gold">Craftsmanship</span>
              </h1>
              <div className="elegant-line w-24 mx-auto mt-6 mb-6" />
              <p className="text-muted-foreground max-w-2xl mx-auto">
                For over a century, our maison has preserved the ancient techniques of 
                haute parfumerie while embracing innovations that honor our traditions.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
            >
              {values.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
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
                  className={`grid md:grid-cols-2 gap-8 items-center ${
                    index % 2 === 1 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <div className={`${index % 2 === 1 ? 'md:order-2' : ''}`}>
                    <div className="aspect-[4/3] bg-card border border-border/30 flex items-center justify-center">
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

            {/* Philosophy */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-20 bg-card border border-border/30 p-8 sm:p-12 text-center"
            >
              <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">Our Philosophy</p>
              <h3 className="text-2xl sm:text-3xl font-display font-light mb-6 max-w-2xl mx-auto">
                "We do not make perfume. We craft memories, emotions, and dreams—
                <span className="text-gradient-gold"> one precious drop at a time.</span>"
              </h3>
              <p className="text-muted-foreground text-sm">— Jean-Claude Moreau, Master Perfumer, 1952</p>
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </PageTransition>
  );
};

export default Craftsmanship;
