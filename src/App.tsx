import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { ArrowUpRight } from 'lucide-react';
import { About } from './components/About';
import { ContactCTA } from './components/ContactCTA';
import { ContactForm } from './components/ContactForm';
import { CustomCursor } from './components/CustomCursor';
import { DesignStatement } from './components/DesignStatement';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Materials } from './components/Materials';
import { Navbar, PageId } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { Process } from './components/Process';
import { Projects } from './components/Projects';
import { ScrollStory } from './components/ScrollStory';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { EDITORIAL_MEDIA } from './data/studioData';
import { gsap, prefersReducedMotion, ScrollTrigger } from './utils/animations';
import { MediaImage } from './components/MediaImage';

const PAGE_ROUTES: Record<PageId, string> = {
  home: '/',
  about: '/about',
  expertise: '/expertise',
  projects: '/projects',
  process: '/process',
  contact: '/contact',
  privacy: '/privacy-policy',
};

const PAGE_TITLES: Record<PageId, string> = {
  home: 'Varsha Interiors | Interior Design Studio in Himayatnagar, Hyderabad',
  about: 'About & Philosophy | Varsha Interiors Hyderabad',
  expertise: 'Our Expertise & Services | Varsha Interiors Hyderabad',
  projects: 'Projects & Our Work Gallery | Varsha Interiors Hyderabad',
  process: 'Our Design Process | Varsha Interiors Hyderabad',
  contact: 'Contact & Consultation | Varsha Interiors Hyderabad',
  privacy: 'Privacy Policy | Varsha Interiors Hyderabad',
};

function resolvePageFromPath(pathname: string): PageId {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const entry = (Object.entries(PAGE_ROUTES) as [PageId, string][]).find(
    ([, route]) => route === normalized
  );
  return entry ? entry[0] : 'home';
}

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? resolvePageFromPath(window.location.pathname) : 'home'
  );
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);
  const lenisRef = useRef<Lenis | null>(null);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
    window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
  }, []);

  // Initialize Lenis smooth inertial scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      const next = resolvePageFromPath(window.location.pathname);
      setCurrentPage(next);
      window.scrollTo(0, 0);
      window.setTimeout(() => ScrollTrigger.refresh(), 80);
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update document title on page change
  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  const navigateToPage = useCallback((page: PageId) => {
    const targetPath = PAGE_ROUTES[page];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page }, '', targetPath);
    }
    setCurrentPage(page);

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
  }, []);

  const handleSelectService = useCallback(
    (serviceTitle: string) => {
      setSelectedService(serviceTitle);
      navigateToPage('contact');
    },
    [navigateToPage]
  );

  return (
    <div className="min-h-screen bg-[#F5F1E9] text-[#20201D]">
      <Preloader onComplete={handlePreloaderComplete} />
      <CustomCursor />
      <Navbar currentPage={currentPage} onNavigate={navigateToPage} />

      <main key={currentPage} className="animate-[fadeIn_0.35s_ease-out]">
        {currentPage === 'home' && (
          <>
            <Hero
              ready={preloaderDone}
              onExploreWork={() => navigateToPage('projects')}
              onBookConsultation={() => navigateToPage('contact')}
            />
            <ScrollStory />

            {/* Editorial Directory to Dedicated Pages */}
            <section className="bg-[#F5F1E9] text-[#20201D] py-24 sm:py-32">
              <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#8C7964]/25">
                  <div>
                    <span className="block text-xs tracking-[0.24em] uppercase text-[#8C7964] font-medium mb-3">
                      Explore The Studio
                    </span>
                    <h2 className="font-serif text-[clamp(2.3rem,4.5vw,4.2rem)] leading-[1.04] font-light">
                      Curated Chapters of{' '}
                      <span className="italic text-[#8C7964]">Varsha Interiors.</span>
                    </h2>
                  </div>
                  <p className="max-w-sm text-sm text-[#20201D]/75 font-light">
                    Navigate directly to each dedicated studio chapter—from our design philosophy and services to our full-screen portfolio archive.
                  </p>
                </div>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    {
                      page: 'about' as PageId,
                      num: '01',
                      title: 'Philosophy & Materials',
                      subtitle: 'Our approach, natural stone, walnut, and architectural craft.',
                      image: EDITORIAL_MEDIA.aboutEditorial,
                    },
                    {
                      page: 'expertise' as PageId,
                      num: '02',
                      title: 'Our Expertise',
                      subtitle: 'Residential, Villa, Modular Kitchen, and Commercial design.',
                      image: EDITORIAL_MEDIA.conceptModularKitchen,
                    },
                    {
                      page: 'projects' as PageId,
                      num: '03',
                      title: 'Projects & Our Work',
                      subtitle: 'Selected concepts plus Residential, Commercial & Concept Sketches.',
                      image: '/varsha-assets/work/commercial-projects-1.jpg',
                    },
                    {
                      page: 'process' as PageId,
                      num: '04',
                      title: 'Design Process',
                      subtitle: 'Five considered stages from spatial discovery to reveal.',
                      image: EDITORIAL_MEDIA.materialLightingStone,
                    },
                  ].map((card) => (
                    <button
                      key={card.page}
                      type="button"
                      data-cursor="view"
                      onClick={() => navigateToPage(card.page)}
                      className="group text-left bg-[#E9E2D7]/55 border border-[#8C7964]/25 hover:border-[#A78B67] transition-colors flex flex-col overflow-hidden cursor-pointer"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#171714]">
                        <MediaImage
                          src={card.image}
                          alt={card.title}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                        <div>
                          <span className="text-[11px] tracking-[0.22em] uppercase text-[#A78B67] tabular-nums">
                            {card.num} · Open Page
                          </span>
                          <h3 className="font-serif text-2xl font-light text-[#20201D] mt-1.5 group-hover:text-[#8C7964] transition-colors">
                            {card.title}
                          </h3>
                          <p className="mt-2 text-xs sm:text-sm text-[#20201D]/75 font-light leading-relaxed">
                            {card.subtitle}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase font-medium text-[#20201D]">
                          <span>Enter Page</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <DesignStatement />
            <Testimonials />
            <ContactCTA onStartProject={() => navigateToPage('contact')} />
          </>
        )}

        {currentPage === 'about' && (
          <>
            <About onDiscoverApproach={() => navigateToPage('process')} />
            <Materials />
            <DesignStatement />
            <ContactCTA onStartProject={() => navigateToPage('contact')} />
          </>
        )}

        {currentPage === 'expertise' && (
          <>
            <Services onSelectService={handleSelectService} />
            <ScrollStory />
            <ContactCTA onStartProject={() => navigateToPage('contact')} />
          </>
        )}

        {currentPage === 'projects' && (
          <>
            <Projects />
            <ContactCTA onStartProject={() => navigateToPage('contact')} />
          </>
        )}

        {currentPage === 'process' && (
          <>
            <Process />
            <Materials />
            <ContactCTA onStartProject={() => navigateToPage('contact')} />
          </>
        )}

        {currentPage === 'contact' && (
          <>
            <ContactForm preselectedProjectType={selectedService} />
            <ContactCTA onStartProject={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
          </>
        )}

        {currentPage === 'privacy' && (
          <PrivacyPolicy
            onBackHome={() => navigateToPage('home')}
            onGoContact={() => navigateToPage('contact')}
          />
        )}
      </main>

      <Footer onNavigate={navigateToPage} />
      <FloatingWhatsApp />
    </div>
  );
}
