import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-image.jpg';

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Luxury fashion hero" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-10 animate-float">
        <Sparkles className="h-8 w-8 text-primary opacity-60" />
      </div>
      <div className="absolute bottom-32 left-20 animate-float" style={{ animationDelay: '2s' }}>
        <Sparkles className="h-6 w-6 text-accent opacity-40" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-2xl">
          <div className="mb-6">
            <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4 animate-glow">
              ✨ New Collection Available
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-gradient">Sassy</span>
            <br />
            <span className="text-foreground">Steps &</span>
            <br />
            <span className="text-gradient">Scents</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
            Discover our exclusive collection of luxury slippers and captivating perfumes. 
            Every step tells a story, every scent sparks confidence.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="btn-hero group">
              Shop Collection
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth">
              View Lookbook
            </Button>
          </div>
          
          <div className="flex items-center mt-12 space-x-8 text-sm text-muted-foreground">
            <div>
              <span className="block font-semibold text-foreground text-lg">200+</span>
              Luxury Styles
            </div>
            <div>
              <span className="block font-semibold text-foreground text-lg">5k+</span>
              Happy Customers
            </div>
            <div>
              <span className="block font-semibold text-foreground text-lg">★★★★★</span>
              Premium Quality
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};