import { useState } from 'react';
import { Header } from '@/components/Header';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

interface Project {
  id: string;
  number: string;
  category: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  learnMoreUrl: string;
}

const projects: Project[] = [
  {
    id: '1',
    number: '01',
    category: 'FILMMAKING',
    title: 'UN Women | stories from the ground',
    subtitle: 'tales of tea and tenacity // impact film',
    imageUrl: '/placeholder.svg',
    learnMoreUrl: '#',
  },
  {
    id: '2',
    number: '02',
    category: 'FILMMAKING',
    title: 'Redbird Aviation | beyond the runway',
    subtitle: 'voices above the clouds // brand film',
    imageUrl: '/placeholder.svg',
    learnMoreUrl: '#',
  },
  {
    id: '3',
    number: '03',
    category: 'FILMMAKING',
    title: 'Campo Viejo Wines x IAF',
    subtitle: 'corks, conversations, & culture // after film',
    imageUrl: '/placeholder.svg',
    learnMoreUrl: '#',
  },
];

const Portfolio = () => {
  const [openItem, setOpenItem] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'films' | 'photography' | 'branding'>('films');

  return (
    <div className="min-h-screen bg-background">
      <Header cartItemCount={0} onCartClick={() => {}} />
      
      <main className="portfolio-page">
        {/* Page Title */}
        <section className="py-20 bg-gradient-to-b from-background to-muted/20">
          <div className="container mx-auto px-4">
            <h1 className="text-6xl md:text-8xl font-serif text-center mb-16">
              Projects
            </h1>

            {/* Category Tabs */}
            <nav className="flex justify-center items-center gap-12 mb-8">
              <button
                onClick={() => setActiveTab('films')}
                className={`text-lg font-medium pb-2 transition-all relative ${
                  activeTab === 'films'
                    ? 'text-foreground'
                    : 'text-muted-foreground/50 hover:text-foreground/70'
                }`}
              >
                Films
                {activeTab === 'films' && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-foreground/60 to-transparent" />
                )}
              </button>
              <button
                onClick={() => setActiveTab('photography')}
                className={`text-lg font-medium pb-2 transition-all relative ${
                  activeTab === 'photography'
                    ? 'text-foreground'
                    : 'text-muted-foreground/50 hover:text-foreground/70'
                }`}
              >
                Photography
                {activeTab === 'photography' && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-foreground/60 to-transparent" />
                )}
              </button>
              <button
                onClick={() => setActiveTab('branding')}
                className={`text-lg font-medium pb-2 transition-all relative ${
                  activeTab === 'branding'
                    ? 'text-foreground'
                    : 'text-muted-foreground/50 hover:text-foreground/70'
                }`}
              >
                Branding
                {activeTab === 'branding' && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-foreground/60 to-transparent" />
                )}
              </button>
            </nav>
          </div>
        </section>

        {/* Projects List */}
        <section className="py-12">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="space-y-0">
              {projects.map((project) => (
                <Collapsible
                  key={project.id}
                  open={openItem === project.id}
                  onOpenChange={(isOpen) => setOpenItem(isOpen ? project.id : null)}
                >
                  <div className="border-t border-border/30">
                    <CollapsibleTrigger className="w-full">
                      <div className="py-8 flex items-center gap-6 hover:bg-muted/10 transition-colors cursor-pointer group">
                        {/* Project Number */}
                        <div className="text-3xl md:text-4xl font-light text-muted-foreground/40 min-w-[60px] md:min-w-[80px]">
                          {project.number}
                        </div>

                        {/* Vertical Category Text */}
                        <div className="hidden md:flex items-center h-full">
                          <div className="portfolio-vertical-text text-xs tracking-[0.3em] text-muted-foreground uppercase">
                            {project.category}
                          </div>
                        </div>

                        {/* Project Info */}
                        <div className="flex-1 text-left">
                          <h2 className="text-xl md:text-2xl font-medium mb-1 group-hover:text-primary transition-colors">
                            {project.title}
                          </h2>
                          <p className="text-xs md:text-sm text-muted-foreground">
                            {project.subtitle}
                          </p>
                        </div>
                      </div>
                    </CollapsibleTrigger>

                    <CollapsibleContent>
                      <div className="pb-8">
                        {/* Expanded Layout: Vertical Text on Left, Image + Content on Right */}
                        <div className="flex gap-0 items-start">
                          {/* Left Side: Vertical Category */}
                          <div className="hidden md:flex items-start pt-8 min-w-[80px]">
                            <div className="portfolio-vertical-text text-xs tracking-[0.3em] text-muted-foreground uppercase">
                              {project.category}
                            </div>
                          </div>

                          {/* Right Side: Image and Titles */}
                          <div className="flex-1 pl-6 md:pl-12">
                            {/* Project Image with slide-down animation */}
                            <div className="relative aspect-video mb-6 overflow-hidden rounded-lg animate-slide-down">
                              <img
                                src={project.imageUrl}
                                alt={project.title}
                                className="w-full h-full object-cover"
                              />
                            </div>

                            {/* Project Titles Below Image */}
                            <div className="mb-6">
                              <h3 className="text-2xl md:text-3xl font-medium mb-2">
                                {project.title}
                              </h3>
                              <p className="text-base md:text-lg text-muted-foreground">
                                {project.subtitle}
                              </p>
                            </div>

                            {/* Learn More Link */}
                            <a
                              href={project.learnMoreUrl}
                              className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors underline"
                            >
                              See More →
                            </a>
                          </div>
                        </div>
                      </div>
                    </CollapsibleContent>
                  </div>
                </Collapsible>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Portfolio;
