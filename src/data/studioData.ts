export const BUSINESS_INFO = {
  name: 'Varsha Interiors',
  shortName: 'VARSHA INTERIORS',
  tagline: 'Designing Spaces. Defining Living.',
  category: 'Interior Design Studio',
  location: 'Himayatnagar, Hyderabad, Telangana, India',
  shortLocation: 'Himayatnagar, Hyderabad',
  phoneDisplay: '+91 98488 58248',
  phoneHref: 'tel:+919848858248',
  whatsappNumber: '919848858248',
  hoursNote: 'Closes at 6:00 PM · Please confirm full opening hours when scheduling',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Varsha+Interiors+Himayatnagar+Hyderabad',
  logoUrl: '/varsha-assets/logo.png',
  sourcePortfolioUrl: 'https://varshainteriors.weebly.com/our-work.html',
  defaultWhatsappMessage:
    'Hello Varsha Interiors, I would like to enquire about your interior design services.',
} as const;

export function buildWhatsappUrl(message: string = BUSINESS_INFO.defaultWhatsappMessage): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const EDITORIAL_MEDIA = {
  heroLiving: '/src/assets/images/hero_luxury_living_1796031572964.jpg',
  aboutEditorial: '/src/assets/images/about_architectural_interior_1796031572653.jpg',
  statementSanctuary: '/src/assets/images/statement_sanctuary_1796031574248.jpg',
  materialMarbleWalnut: '/src/assets/images/material_marble_walnut_1796031574110.jpg',
  materialLightingStone: '/src/assets/images/material_lighting_stone_1796031574518.jpg',
  conceptModularKitchen: '/src/assets/images/concept_modular_kitchen_1796031575654.jpg',
} as const;

export interface DesignPrinciple {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
}

export const DESIGN_PRINCIPLES: DesignPrinciple[] = [
  {
    number: '01',
    title: 'SPACE',
    subtitle: 'Architectural Proportion & Flow',
    description:
      'Every room begins with circulation, spatial balance, and breathing room—allowing architecture and daily life to move together effortlessly.',
    image: EDITORIAL_MEDIA.heroLiving,
    alt: 'Sunlit contemporary living space illustrating balanced architectural proportions',
  },
  {
    number: '02',
    title: 'LIGHT',
    subtitle: 'Daylight & Concealed Warmth',
    description:
      'Natural Hyderabad sunlight is calibrated alongside layered architectural lighting so surfaces shift gracefully from morning clarity to evening calm.',
    image: EDITORIAL_MEDIA.materialLightingStone,
    alt: 'Sculptural alabaster and brushed brass wall sconce illuminating fluted limestone',
  },
  {
    number: '03',
    title: 'MATERIAL',
    subtitle: 'Honest Stone, Timber & Textile',
    description:
      'Honed travertine, oiled walnut, natural linen, and restrained brass are composed for tactile permanence rather than fleeting ornament.',
    image: EDITORIAL_MEDIA.materialMarbleWalnut,
    alt: 'Close-up composition of travertine marble, American walnut, brass trim, and bouclé fabric',
  },
  {
    number: '04',
    title: 'DETAIL',
    subtitle: 'Quiet Precision in Every Joint',
    description:
      'From shadow-gap reveals to bespoke millwork hardware, thoughtful detailing turns ordinary interiors into composed sanctuaries.',
    image: EDITORIAL_MEDIA.conceptModularKitchen,
    alt: 'Precision walnut joinery and book-matched travertine kitchen island',
  },
];

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  scopeNote: string;
  image: string;
  alt: string;
}

export const PROPOSED_SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Residential Interiors',
    description: 'Beautiful living environments tailored to personal lifestyles.',
    scopeNote: 'Apartments · Private Residences · Full Home Styling',
    image: EDITORIAL_MEDIA.heroLiving,
    alt: 'Contemporary residential living room interior concept',
  },
  {
    number: '02',
    title: 'Luxury Villa Interiors',
    description: 'Refined interior concepts for spacious, distinctive homes.',
    scopeNote: 'Multi-Level Volumes · Courtyards · Bespoke Millwork',
    image: EDITORIAL_MEDIA.statementSanctuary,
    alt: 'Luxury modern villa lounge interior at dusk',
  },
  {
    number: '03',
    title: 'Modular Kitchens',
    description: 'Elegant kitchen environments balancing function and aesthetics.',
    scopeNote: 'Monolithic Islands · Ergonomic Storage · Concealed Lighting',
    image: EDITORIAL_MEDIA.conceptModularKitchen,
    alt: 'Modern walnut and travertine modular kitchen concept',
  },
  {
    number: '04',
    title: 'Bedroom & Living Spaces',
    description: 'Comfortable, sophisticated spaces designed around everyday living.',
    scopeNote: 'Custom Wardrobes · Acoustic Softness · Layered Drapery',
    image: EDITORIAL_MEDIA.aboutEditorial,
    alt: 'Warm limestone and walnut residential dining and lounge space',
  },
  {
    number: '05',
    title: 'Commercial Interiors',
    description: 'Purposeful interiors for professional and commercial environments.',
    scopeNote: 'Boutique Showrooms · Executive Studios · Retail Display',
    image: '/varsha-assets/work/commercial-projects-1.jpg',
    alt: 'Boutique commercial showroom interior designed by Varsha Interiors',
  },
];

export interface ConceptProject {
  id: string;
  number: string;
  title: string;
  category: string;
  statusLabel: string;
  summary: string;
  image: string;
  alt: string;
}

export const DEMONSTRATION_PROJECTS: ConceptProject[] = [
  {
    id: 'serene-residence',
    number: 'PROJECT 01',
    title: 'THE SERENE RESIDENCE',
    category: 'Contemporary Residential Concept',
    statusLabel: 'Visual Demonstration Concept · Illustrative',
    summary:
      'Sun-drenched living proportions anchored by honed travertine, warm walnut joinery, and sculptural bouclé seating.',
    image: EDITORIAL_MEDIA.heroLiving,
    alt: 'The Serene Residence contemporary residential interior concept',
  },
  {
    id: 'modern-sanctuary',
    number: 'PROJECT 02',
    title: 'THE MODERN SANCTUARY',
    category: 'Luxury Villa Concept',
    statusLabel: 'Visual Demonstration Concept · Illustrative',
    summary:
      'An atmospheric villa lounge pairing monolithic textured stone with tailored neutral drapery and twilight linear illumination.',
    image: EDITORIAL_MEDIA.statementSanctuary,
    alt: 'The Modern Sanctuary luxury villa interior concept',
  },
  {
    id: 'warm-minimalist',
    number: 'PROJECT 03',
    title: 'THE WARM MINIMALIST',
    category: 'Apartment Interior Concept',
    statusLabel: 'Visual Demonstration Concept · Illustrative',
    summary:
      'Calm limestone surfaces, bespoke timber credenzas, and filtered morning shadows crafted for serene urban apartment living.',
    image: EDITORIAL_MEDIA.aboutEditorial,
    alt: 'The Warm Minimalist apartment interior concept',
  },
  {
    id: 'timeless-kitchen',
    number: 'PROJECT 04',
    title: 'THE TIMELESS KITCHEN',
    category: 'Modern Kitchen Concept',
    statusLabel: 'Visual Demonstration Concept · Illustrative',
    summary:
      'A book-matched travertine island and full-height dark walnut cabinetry unified by warm concealed architectural light.',
    image: EDITORIAL_MEDIA.conceptModularKitchen,
    alt: 'The Timeless Kitchen modern modular kitchen concept',
  },
];

export type ArchiveCategory = 'All' | 'Residential Projects' | 'Commercial Projects' | 'Concept Sketches';

export interface ArchiveGalleryItem {
  id: string;
  title: string;
  category: Exclude<ArchiveCategory, 'All'>;
  caption: string;
  image: string;
  alt: string;
}

export const STUDIO_ARCHIVE_GALLERY: ArchiveGalleryItem[] = [
  // Residential Projects (extracted from varshainteriors.weebly.com/our-work.html)
  {
    id: 'res-1',
    title: 'Custom Wardrobe & Recessed Lighting',
    category: 'Residential Projects',
    caption: 'Residential wardrobe elevation with sculpted dual handles and pendant illumination.',
    image: '/varsha-assets/work/residential-projects-1.jpeg',
    alt: 'Custom residential wardrobe with decorative panel detailing and pendant lights',
  },
  {
    id: 'res-2',
    title: 'Contemporary Living & Partition Study',
    category: 'Residential Projects',
    caption: 'Executed residential living space featuring warm cabinetry and spatial zoning.',
    image: '/varsha-assets/work/residential-projects-2.jpeg',
    alt: 'Residential interior space from Varsha Interiors portfolio',
  },
  {
    id: 'res-3',
    title: 'Bespoke Floral Wardrobe Concept',
    category: 'Residential Projects',
    caption: 'Custom laminated full-height bedroom wardrobe with integrated overhead storage.',
    image: '/varsha-assets/work/residential-projects-3.jpg',
    alt: 'Pink and white floral concept bedroom wardrobe cabinetry',
  },
  {
    id: 'res-4',
    title: 'Residential Bedroom & Storage Suite',
    category: 'Residential Projects',
    caption: 'Tailored bedroom woodwork designed for clean daily functionality and storage.',
    image: '/varsha-assets/work/residential-projects-4.jpeg',
    alt: 'Residential bedroom cabinetry and interior finish by Varsha Interiors',
  },
  {
    id: 'res-5',
    title: 'Master Suite Platform & Wardrobe',
    category: 'Residential Projects',
    caption: 'Coordinated neutral-taupe and charcoal laminate joinery across bed headboard and wardrobe.',
    image: '/varsha-assets/work/residential-projects-5.jpg',
    alt: 'Master bedroom platform bed, side tables, and matching wardrobe',
  },
  {
    id: 'res-6',
    title: 'Residential Interior Joinery',
    category: 'Residential Projects',
    caption: 'Bespoke residential carpentry and surface coordination.',
    image: '/varsha-assets/work/residential-projects-6.jpg',
    alt: 'Residential interior design detail from Varsha Interiors archive',
  },
  {
    id: 'res-7',
    title: 'Modern Residential Living Detail',
    category: 'Residential Projects',
    caption: 'Executed residential woodwork and ambient ceiling lighting.',
    image: '/varsha-assets/work/residential-projects-7.jpg',
    alt: 'Residential living room woodwork and ceiling lighting',
  },
  {
    id: 'res-8',
    title: 'Study & Dressing Integration',
    category: 'Residential Projects',
    caption: 'Space-efficient residential cabinetry uniting dressing and study zones.',
    image: '/varsha-assets/work/residential-projects-8.jpg',
    alt: 'Residential study and dressing unit concept',
  },

  // Commercial Projects (extracted from varshainteriors.weebly.com/our-work.html)
  {
    id: 'com-1',
    title: 'Boutique Jewellery Showroom',
    category: 'Commercial Projects',
    caption: 'Illuminated display shelving, reception counter, and cove ceiling design for fine jewellery retail.',
    image: '/varsha-assets/work/commercial-projects-1.jpg',
    alt: 'Boutique jewellery showroom interior with backlit display shelves',
  },
  {
    id: 'com-2',
    title: 'Fine Jewellery Retail Display',
    category: 'Commercial Projects',
    caption: 'Precision vitrines and warm architectural lighting tailored for luxury retail browsing.',
    image: '/varsha-assets/work/commercial-projects-2.jpg',
    alt: 'Commercial jewellery showroom vitrine counters and seating',
  },
  {
    id: 'com-3',
    title: 'Showroom Elevation & Feature Wall',
    category: 'Commercial Projects',
    caption: 'Custom retail display architecture maximizing visibility and brand presence.',
    image: '/varsha-assets/work/commercial-projects-3.jpg',
    alt: 'Commercial showroom feature wall and customer consultation zone',
  },
  {
    id: 'com-4',
    title: 'Commercial Interior Counter & Lighting',
    category: 'Commercial Projects',
    caption: 'Layered ceiling illumination paired with tailored commercial service counters.',
    image: '/varsha-assets/work/commercial-projects-4.jpg',
    alt: 'Commercial interior counter and ceiling lighting detail',
  },
  {
    id: 'com-5',
    title: 'Retail Display & Acoustic Ceiling',
    category: 'Commercial Projects',
    caption: 'Showroom zoning with integrated spotlight grids and custom millwork.',
    image: '/varsha-assets/work/commercial-projects-5.jpg',
    alt: 'Commercial retail interior display cabinetry',
  },
  {
    id: 'com-6',
    title: 'Dedicated Jewellery Department',
    category: 'Commercial Projects',
    caption: 'Bespoke showcase cabinetry and warm ambient light for high-value merchandise.',
    image: '/varsha-assets/work/commercial-projects-6.jpg',
    alt: 'Jewellery department commercial showroom interior',
  },
  {
    id: 'com-7',
    title: 'Executive Commercial Showroom',
    category: 'Commercial Projects',
    caption: 'Cohesive stone flooring, glass display cases, and customer lounge seating.',
    image: '/varsha-assets/work/commercial-projects-7.jpg',
    alt: 'Commercial showroom interior view with stone floor and display cases',
  },
  {
    id: 'com-8',
    title: 'Commercial Retail Architecture',
    category: 'Commercial Projects',
    caption: 'Balanced customer circulation and illuminated display bays.',
    image: '/varsha-assets/work/commercial-projects-8.jpg',
    alt: 'Commercial showroom circulation and display interior',
  },

  // Concept Sketches (extracted from varshainteriors.weebly.com/our-work.html)
  {
    id: 'sk-1',
    title: 'Bedroom Perspective Elevation I',
    category: 'Concept Sketches',
    caption: 'Hand-rendered interior perspective exploring ceiling beams, headboard paneling, and shelving.',
    image: '/varsha-assets/work/concept-sketches-1.jpg',
    alt: 'Hand-drawn interior concept sketch of a bedroom elevation',
  },
  {
    id: 'sk-2',
    title: 'Bedroom Perspective Elevation II',
    category: 'Concept Sketches',
    caption: 'Early-stage hand illustration defining furniture placement and window proportions.',
    image: '/varsha-assets/work/concept-sketches-2.jpg',
    alt: 'Hand-drawn residential bedroom perspective concept sketch',
  },
  {
    id: 'sk-3',
    title: 'Living & Feature Wall Sketch',
    category: 'Concept Sketches',
    caption: 'Hand-drawn architectural perspective balancing joinery rhythm and daylight.',
    image: '/varsha-assets/work/concept-sketches-3.jpg',
    alt: 'Hand-drawn living room feature wall interior sketch',
  },
  {
    id: 'sk-4',
    title: 'Custom Suite Elevation Study',
    category: 'Concept Sketches',
    caption: 'Studio sketch mapping timber cabinetry, lighting pendants, and floor geometry.',
    image: '/varsha-assets/work/concept-sketches-4.jpg',
    alt: 'Hand-drawn custom interior suite concept sketch',
  },
  {
    id: 'sk-5',
    title: 'Commercial Display Sketch I',
    category: 'Concept Sketches',
    caption: 'Spatial perspective study for custom shelving and customer seating.',
    image: '/varsha-assets/work/concept-sketches-5.jpg',
    alt: 'Hand-drawn commercial interior concept sketch',
  },
  {
    id: 'sk-6',
    title: 'Interior Spatial Study II',
    category: 'Concept Sketches',
    caption: 'Detailed hand-drawn view visualizing ceiling planes and architectural millwork.',
    image: '/varsha-assets/work/concept-sketches-6.jpg',
    alt: 'Hand-drawn architectural interior study',
  },
  {
    id: 'sk-7',
    title: 'Interior Elevation Concept III',
    category: 'Concept Sketches',
    caption: 'Manual rendering exploring material warmth and balanced elevation lines.',
    image: '/varsha-assets/work/concept-sketches-7.jpg',
    alt: 'Hand-drawn interior elevation concept',
  },
  {
    id: 'sk-8',
    title: 'Spatial Volume & Lighting Sketch',
    category: 'Concept Sketches',
    caption: 'Concept drawing aligning ceiling geometry with bespoke furniture layout.',
    image: '/varsha-assets/work/concept-sketches-8.jpg',
    alt: 'Hand-drawn spatial volume and lighting sketch',
  },
];

export interface ProcessStep {
  number: string;
  phase: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    phase: 'DISCOVER',
    description: 'Understanding your space, preferences, and aspirations.',
  },
  {
    number: '02',
    phase: 'CONCEPTUALIZE',
    description: 'Developing the visual direction and design concept.',
  },
  {
    number: '03',
    phase: 'DESIGN',
    description: 'Refining layouts, materials, colors, and details.',
  },
  {
    number: '04',
    phase: 'EXECUTE',
    description: 'Bringing the approved design into reality.',
  },
  {
    number: '05',
    phase: 'REVEAL',
    description: 'Presenting a thoughtfully completed space.',
  },
];

export interface MaterialStudy {
  id: string;
  name: string;
  originNote: string;
  image: string;
  alt: string;
  layoutClass: string;
}

export const MATERIAL_STUDIES: MaterialStudy[] = [
  {
    id: 'travertine-walnut',
    name: 'Natural Marble & Walnut Wood',
    originNote: 'Honed travertine · Oiled American walnut · Brushed brass',
    image: EDITORIAL_MEDIA.materialMarbleWalnut,
    alt: 'Close-up of natural travertine marble, walnut wood, brushed brass, and bouclé fabric',
    layoutClass: 'md:col-span-5 md:row-span-2 aspect-[3/4]',
  },
  {
    id: 'lighting-stone',
    name: 'Architectural Lighting & Stone Textures',
    originNote: 'Fluted limestone · Sculpted alabaster sconce',
    image: EDITORIAL_MEDIA.materialLightingStone,
    alt: 'Fluted limestone wall with warm alabaster and brass sconce lighting',
    layoutClass: 'md:col-span-7 aspect-[4/3]',
  },
  {
    id: 'brass-kitchen',
    name: 'Brass Finishes & Monolithic Stone',
    originNote: 'Book-matched stone island · Concealed warm illumination',
    image: EDITORIAL_MEDIA.conceptModularKitchen,
    alt: 'Monolithic travertine kitchen island with brushed brass fixtures and walnut cabinetry',
    layoutClass: 'md:col-span-4 aspect-[16/10]',
  },
  {
    id: 'fabrics-drapery',
    name: 'Premium Fabrics & Tailored Drapery',
    originNote: 'Bouclé upholstery · Raw linen drapery · Acoustic warmth',
    image: EDITORIAL_MEDIA.aboutEditorial,
    alt: 'Sheer linen drapery and tactile upholstered seating in warm sunlight',
    layoutClass: 'md:col-span-3 aspect-[3/4]',
  },
];
