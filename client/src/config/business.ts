export const BUSINESS_CONFIG = {
  name: 'ATELIER COAT',
  tagline: 'Architectural & Residential Painting Studio',
  phone: '+919876543210',
  phoneDisplay: '+91 98765 43210',
  whatsappNumber: '919876543210', // Digits only for https://wa.me/
  email: 'studio@ateliercoat.example',
  location: '[BUSINESS LOCATION — Configure in business.ts]',
  serviceAreas: 'Residential & Commercial Projects',
  hours: 'Mon – Sat, 9:00 AM – 7:00 PM',
  instagram: 'https://instagram.com/',
  availabilityText: 'Booking Site Inspections',
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Hello, I am interested in your painting services. I would like to discuss a quotation for my property.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${text}`;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  details: string[];
  image: string;
  imageAlt: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'interior',
    number: '01',
    title: 'INTERIOR PAINTING',
    shortTitle: 'Interior Painting',
    description:
      'Living rooms, bedrooms, kitchens, ceilings and complete interior transformations with crisp cut-lines and low-VOC finishes.',
    details: ['Living & dining spaces', 'Ceilings & trims', 'Low-VOC & washable matte'],
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Professionally painted modern warm ivory living room interior',
  },
  {
    id: 'exterior',
    number: '02',
    title: 'EXTERIOR PAINTING',
    shortTitle: 'Exterior Painting',
    description:
      'Exterior walls, building facades and weather-resistant finishes engineered to withstand sun, rain, and humidity.',
    details: ['Weather-shield coatings', 'Facade restoration', 'Crack & dampness sealing'],
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Clean architectural exterior facade with fresh neutral paint',
  },
  {
    id: 'residential',
    number: '03',
    title: 'RESIDENTIAL PAINTING',
    shortTitle: 'Residential Painting',
    description:
      'Apartments, villas, houses and complete home renovations executed with full furniture protection and spotless handover.',
    details: ['Occupied & vacant homes', 'Dust-controlled sanding', 'Daily cleanup'],
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Bright residential apartment interior with smooth painted walls',
  },
  {
    id: 'commercial',
    number: '04',
    title: 'COMMERCIAL PAINTING',
    shortTitle: 'Commercial Painting',
    description:
      'Corporate offices, retail stores, commercial buildings and workspaces delivered on schedule with minimal operational disruption.',
    details: ['Off-hours scheduling', 'High-traffic durability', 'Brand-matched palettes'],
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Minimalist commercial office workspace with crisp painted surfaces',
  },
  {
    id: 'texture',
    number: '05',
    title: 'TEXTURE & DECORATIVE FINISHES',
    shortTitle: 'Texture & Decorative',
    description:
      'Feature walls, limewash, micro-cement looks, and tactile decorative paint effects that give rooms architectural depth.',
    details: ['Limewash & mineral coats', 'Terracotta & stone textures', 'Custom feature walls'],
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Textured decorative accent wall in warm architectural interior',
  },
  {
    id: 'preparation',
    number: '06',
    title: 'WALL PREPARATION & REPAINTING',
    shortTitle: 'Wall Prep & Repainting',
    description:
      'Thorough surface preparation, putty skimming, sanding, priming and repainting so every topcoat adheres evenly and lasts.',
    details: ['Putty & skim coating', 'Stain-blocking primers', 'Moisture & plaster repair'],
    image:
      'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Painter preparing and rolling primer onto an interior wall',
  },
];

export type ProjectCategory =
  | 'All'
  | 'Residential'
  | 'Commercial'
  | 'Interior'
  | 'Exterior'
  | 'Texture & Decorative';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>[];
  location: string;
  description: string;
  finishDetails: string;
  image: string;
  beforeImage?: string;
  afterImage?: string;
  isPlaceholder?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-01',
    number: '01',
    title: 'Warm Ivory Residence',
    category: ['Residential', 'Interior'],
    location: '[Sample Project — Replace with Client Location]',
    description:
      'Complete interior repainting with two-coat putty skimming, ceiling brightening, and washable matte emulsion.',
    finishDetails: 'Matte Warm Ivory • Satin Trim • Low-VOC',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80',
    beforeImage:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    afterImage:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    isPlaceholder: true,
  },
  {
    id: 'proj-02',
    number: '02',
    title: 'Terracotta Feature Studio',
    category: ['Commercial', 'Texture & Decorative'],
    location: '[Sample Project — Replace with Client Location]',
    description:
      'Bespoke mineral limewash accent walls paired with charcoal acoustic trims for a creative studio.',
    finishDetails: 'Mineral Limewash • Terracotta #A65F40',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80',
    isPlaceholder: true,
  },
  {
    id: 'proj-03',
    number: '03',
    title: 'Modernist Villa Facade',
    category: ['Residential', 'Exterior'],
    location: '[Sample Project — Replace with Client Location]',
    description:
      'Full exterior crack-bridging primer and weather-resistant elastomeric topcoat across three elevations.',
    finishDetails: 'Elastomeric Exterior • UV & Rain Shield',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
    isPlaceholder: true,
  },
  {
    id: 'proj-04',
    number: '04',
    title: 'Minimalist Workspace',
    category: ['Commercial', 'Interior'],
    location: '[Sample Project — Replace with Client Location]',
    description:
      'Weekend-executed office transformation with scuff-resistant eggshell finish and crisp architectural lines.',
    finishDetails: 'Scuff-Resistant Eggshell • Off-Hours Execution',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80',
    isPlaceholder: true,
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  projectType: string;
  isPlaceholder?: boolean;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    quote:
      '[Editable Placeholder] Replace with verified client feedback describing surface preparation, cleanliness, and final finish quality.',
    author: 'Homeowner Name (With Permission)',
    projectType: 'Full Apartment Interior Repainting',
    isPlaceholder: true,
  },
  {
    id: 't-2',
    quote:
      '[Editable Placeholder] Replace with verified commercial client feedback on timeline adherence and minimal workspace disruption.',
    author: 'Office Manager Name (With Permission)',
    projectType: 'Commercial Office Painting',
    isPlaceholder: true,
  },
  {
    id: 't-3',
    quote:
      '[Editable Placeholder] Replace with verified client feedback on exterior weatherproofing or decorative feature wall craftsmanship.',
    author: 'Villa Owner Name (With Permission)',
    projectType: 'Exterior & Texture Finishes',
    isPlaceholder: true,
  },
];
