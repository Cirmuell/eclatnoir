import { useState } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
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
  description: string;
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
    description: 'A powerful documentary showcasing the resilience and strength of women working in tea plantations, highlighting their daily struggles and triumphs in building sustainable communities.',
    imageUrl: '/placeholder.svg',
    learnMoreUrl: '#',
  },
  {
    id: '2',
    number: '02',
    category: 'FILMMAKING',
    title: 'Redbird Aviation | beyond the runway',
    subtitle: 'voices above the clouds // brand film',
    description: 'An inspiring brand film capturing the essence of modern aviation, featuring intimate stories from pilots and crew members who navigate the skies with passion and precision.',
    imageUrl: '/placeholder.svg',
    learnMoreUrl: '#',
  },
  {
    id: '3',
    number: '03',
    category: 'FILMMAKING',
    title: 'Campo Viejo Wines x IAF',
    subtitle: 'corks, conversations, & culture // after film',
    description: 'A celebration of Spanish wine culture, exploring the intersection of tradition and innovation through conversations with winemakers and cultural enthusiasts.',
    imageUrl: '/placeholder.svg',
    learnMoreUrl: '#',
  },
];

const Portfolio = () => {
  const [openItem, setOpenItem] = useState<string | null>(null);
  const [closingItem, setClosingItem] = useState<string | null>(null);
  const [closeTimers, setCloseTimers] = useState<Record<string, number>>({});
  const [activeTab, setActiveTab] = useState<'films' | 'photography' | 'branding'>('films');
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 10;

  // Calculate pagination
  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = projects.slice(indexOfFirstProject, indexOfLastProject);
  const totalPages = Math.ceil(projects.length / projectsPerPage);
  const showPagination = projects.length > projectsPerPage;

  return (
    <div className="min-h-screen relative">
      {/* Grain texture background */}
      <div 
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: 'url(/bg-grain.png)',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      <div className="relative z-10">
        <Header cartItemCount={0} onCartClick={() => {}} />
      
      <main className="portfolio-page">
        {/* Page Title */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <h1 className="text-6xl md:text-8xl font-serif text-center mb-16">
              Projects
            </h1>

            {/* Category Tabs */}
            <nav className="flex justify-center flex-wrap space-x-8 md:space-x-16">
              <button
                onClick={() => setActiveTab('films')}
                className={`pb-4 text-xl lg:text-lg transition-colors relative py-2 px-4 md:px-0 md:pr-20 md:py-3 rounded-full md:rounded-none md:bg-clip-text md:text-transparent flex-shrink-0 ${
                  activeTab === 'films'
                    ? "text-[#D3D6B0] bg-[#D3D6B0]/10 md:bg-[linear-gradient(140deg,#D3D6B0_0%,#000000_134.52%)] after:contents-[''] after:h-px after:w-full after:absolute after:left-0 after:bottom-0 after:bg-[linear-gradient(90deg,#FFFFFF_0%,#000000_100%)]"
                    : 'text-[#D3D6B0]/60 hover:text-[#D3D6B0] md:bg-[linear-gradient(140deg,#D3D6B0_0%,#000000_169.68%)] md:opacity-30'
                }`}
              >
                Films
              </button>
              <button
                onClick={() => setActiveTab('photography')}
                className={`pb-4 text-xl lg:text-lg transition-colors relative py-2 px-4 md:px-0 md:pr-20 md:py-3 rounded-full md:rounded-none md:bg-clip-text md:text-transparent flex-shrink-0 ${
                  activeTab === 'photography'
                    ? "text-[#D3D6B0] bg-[#D3D6B0]/10 md:bg-[linear-gradient(140deg,#D3D6B0_0%,#000000_134.52%)] after:contents-[''] after:h-px after:w-full after:absolute after:left-0 after:bottom-0 after:bg-[linear-gradient(90deg,#FFFFFF_0%,#000000_100%)]"
                    : 'text-[#D3D6B0]/60 hover:text-[#D3D6B0] md:bg-[linear-gradient(140deg,#D3D6B0_0%,#000000_169.68%)] md:opacity-30'
                }`}
              >
                Photography
              </button>
              <button
                onClick={() => setActiveTab('branding')}
                className={`pb-4 text-xl lg:text-lg transition-colors relative py-2 px-4 md:px-0 md:pr-20 md:py-3 rounded-full md:rounded-none md:bg-clip-text md:text-transparent flex-shrink-0 ${
                  activeTab === 'branding'
                    ? "text-[#D3D6B0] bg-[#D3D6B0]/10 md:bg-[linear-gradient(140deg,#D3D6B0_0%,#000000_134.52%)] after:contents-[''] after:h-px after:w-full after:absolute after:left-0 after:bottom-0 after:bg-[linear-gradient(90deg,#FFFFFF_0%,#000000_100%)]"
                    : 'text-[#D3D6B0]/60 hover:text-[#D3D6B0] md:bg-[linear-gradient(140deg,#D3D6B0_0%,#000000_169.68%)] md:opacity-30'
                }`}
              >
                Branding
              </button>
            </nav>
          </div>
        </section>

        {/* Projects List */}
        <section className="py-12">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="space-y-0">
              {currentProjects.map((project) => (
                <Collapsible
                  key={project.id}
                  open={openItem === project.id || closingItem === project.id}
                  onOpenChange={(isOpen) => {
                    if (isOpen) {
                      // Clear any pending close timer
                      if (closeTimers[project.id]) {
                        clearTimeout(closeTimers[project.id]);
                      }
                      setClosingItem(null);
                      setOpenItem(project.id);
                    }
                  }}
                >
                  <div className="border-t border-border/30">
                    {/* Responsive Layout: Flex column on mobile, 3-Grid on desktop */}
                    <div 
                      className={`py-8 flex flex-col md:grid md:grid-cols-[180px_auto_1fr] gap-4 md:gap-8 transition-all duration-500 ease-in-out ${
                        openItem === project.id || closingItem === project.id ? '' : 'md:items-center'
                      }`}
                      onMouseEnter={() => {
                        // Clear any pending close timer
                        if (closeTimers[project.id]) {
                          clearTimeout(closeTimers[project.id]);
                        }
                        setClosingItem(null);
                        setOpenItem(project.id);
                      }}
                      onMouseLeave={() => {
                        setClosingItem(project.id);
                        setOpenItem(null);
                        const timer = window.setTimeout(() => {
                          setClosingItem(null);
                        }, 900); // Match animation duration
                        setCloseTimers(prev => ({...prev, [project.id]: timer}));
                      }}
                    >
                      {/* Project Number */}
                      <div className={`text-4xl md:text-6xl font-light text-muted-foreground/40 transition-all duration-500 ${
                        openItem === project.id || closingItem === project.id ? 'md:flex md:justify-center md:items-start md:pt-2' : 'md:flex md:justify-center md:items-center'
                      }`}>
                        {project.number}
                      </div>

                      {/* Vertical Category Text - Center Aligned, Rotated 180 degrees (Desktop only) */}
                      <div className="hidden md:flex items-center justify-center transition-all duration-500">
                        <div className={`writing-mode-vertical rotate-180 text-xs tracking-[0.3em] text-muted-foreground uppercase ${
                          openItem === project.id 
                            ? 'animate-slide-down-reveal' 
                            : closingItem === project.id 
                            ? 'animate-slide-up-hide' 
                            : ''
                        }`}>
                          {project.category}
                        </div>
                      </div>

                      {/* Third Column: Content */}
                      <div className="text-left">
                        {/* Title and Subtitle - Visible when collapsed */}
                        {openItem !== project.id && closingItem !== project.id && (
                          <CollapsibleTrigger className="w-full cursor-pointer text-left">
                            <h2 className="text-2xl md:text-4xl font-medium mb-2 text-left">
                              {project.title}
                            </h2>
                            <p className="text-sm md:text-base text-muted-foreground text-left">
                              {project.subtitle}
                            </p>
                          </CollapsibleTrigger>
                        )}

                        {/* Expanded Content - Image → Title/Subtitle → See More */}
                        <CollapsibleContent className="transition-all duration-500 ease-in-out">
                          <CollapsibleTrigger className="w-full cursor-pointer text-left">
                            {/* Project Image - 1920x1080 aspect ratio */}
                            <div className="relative mb-6 overflow-hidden" style={{ aspectRatio: '1920/1080' }}>
                              <img
                                src={project.imageUrl}
                                alt={project.title}
                                className={`w-full h-full object-cover ${
                                  openItem === project.id 
                                    ? 'animate-slide-down-reveal' 
                                    : closingItem === project.id 
                                    ? 'animate-slide-up-hide' 
                                    : ''
                                }`}
                              />
                            </div>

                            {/* Title and Subtitle below image */}
                            <h2 className={`text-2xl md:text-4xl font-medium mb-2 text-left ${
                              openItem === project.id 
                                ? 'animate-slide-down-reveal' 
                                : closingItem === project.id 
                                ? 'animate-slide-up-hide' 
                                : ''
                            }`}>
                              {project.title}
                            </h2>
                            <p className={`text-sm md:text-base text-muted-foreground mb-6 text-left ${
                              openItem === project.id 
                                ? 'animate-slide-down-reveal' 
                                : closingItem === project.id 
                                ? 'animate-slide-up-hide' 
                                : ''
                            }`}>
                              {project.subtitle}
                            </p>
                          </CollapsibleTrigger>

                          {/* Learn More Link */}
                          <a
                            href={project.learnMoreUrl}
                            className={`inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors group/link ${
                              openItem === project.id 
                                ? 'animate-slide-down-reveal' 
                                : closingItem === project.id 
                                ? 'animate-slide-up-hide' 
                                : ''
                            }`}
                          >
                            <span className="font-medium">See More</span>
                            <ChevronRight className="h-4 w-4 group-hover/link:translate-x-1 transition-transform" />
                          </a>
                        </CollapsibleContent>
                      </div>
                    </div>
                  </div>
                </Collapsible>
              ))}
            </div>

            {/* Pagination */}
            {showPagination && (
              <div className="flex justify-center items-center gap-4 mt-16 pb-12">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-border/30 hover:bg-muted/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <div className="flex gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-4 py-2 rounded-lg transition-all ${
                        currentPage === page
                          ? 'bg-foreground text-background font-medium'
                          : 'border border-border/30 hover:bg-muted/20'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg border border-border/30 hover:bg-muted/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  aria-label="Next page"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
      </div>
    </div>
  );
};

export default Portfolio;
