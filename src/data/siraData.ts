export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  deliverables: string[];
  idealFor: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Modular Kitchens' | 'Renovation';
  location: string;
  scope: string;
  image: string;
  summary: string;
  designNotes: string;
  materials: string[];
  featured?: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  projectLabel: string;
  demoTag: string;
}

export interface AIStyleOption {
  id: string;
  name: string;
  subtitle: string;
  previewImage: string;
  palette: { name: string; hex: string }[];
  materials: string[];
  lightingDirection: string;
  architecturalNotes: string;
  filterCss: string;
  tintColor: string;
  tintOpacity: number;
}

export const STUDIO_CONTACT = {
  brandName: 'SIRA Interiors',
  tagline: 'Interior Design & Space Planning Studio',
  phoneDisplay: '+91 98200 00000',
  phoneHref: 'tel:+919820000000',
  email: 'studio@sirainteriors.example',
  emailHref: 'mailto:studio@sirainteriors.example',
  address: 'Studio Suite 402, Atelier Chambers, Worli Sea Face, Mumbai – 400018 (Placeholder Address)',
  hours: 'Monday – Saturday · 10:30 AM to 7:00 PM IST',
  demoNotice: 'Demonstration placeholder details — ready to replace with final studio contact information.',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-interiors',
    code: '01',
    title: 'Residential Interiors',
    shortDescription:
      'Bespoke living rooms, serene bedrooms, and cohesive full-home interiors tailored around how you live.',
    fullDescription:
      'Elegant and personalised interiors for apartments, penthouses, and private residences. We compose spatial flow, bespoke millwork, tactile textiles, and layered architectural lighting to craft homes that feel effortless, warm, and deeply personal.',
    image: '/images/service-residential.jpg',
    deliverables: [
      'Spatial layout & furniture circulation planning',
      'Custom wardrobes, wall panelling & bespoke joinery',
      'Curated upholstery, drapery, rugs & soft furnishings',
      'Layered ambient, task & accent lighting design',
    ],
    idealFor: 'Apartments, Villas & Private Residences',
  },
  {
    id: 'commercial-interiors',
    code: '02',
    title: 'Commercial Interiors',
    shortDescription:
      'Refined executive offices, boutique studios, and hospitality lounges designed to elevate brand presence.',
    fullDescription:
      'Thoughtfully planned commercial environments that balance acoustic comfort, functional workflow, and understated luxury. From reception suites and executive boardrooms to boutique retail and hospitality spaces, every surface communicates clarity and trust.',
    image: '/images/service-commercial.jpg',
    deliverables: [
      'Brand-aligned reception & client lounge architecture',
      'Ergonomic workstations, cabins & acoustic boardrooms',
      'Custom stone, veneer & metal feature installations',
      'Lighting automation & spatial branding integration',
    ],
    idealFor: 'Executive Offices, Boutiques & Hospitality Lounges',
  },
  {
    id: 'modular-kitchens',
    code: '03',
    title: 'Modular Kitchens',
    shortDescription:
      'Architectural kitchens combining precision hardware, natural stone islands, and intuitive daily ergonomics.',
    fullDescription:
      'Designed as the calm architectural heart of the home, our modular kitchens pair precision-engineered cabinetry and concealed storage systems with honed stone countertops, fluted wood accents, and integrated appliances.',
    image: '/images/service-kitchen.jpg',
    deliverables: [
      'Island, parallel, L-shaped & U-shaped ergonomic layouts',
      'Moisture-resistant carcasses & soft-close European hardware',
      'Honed quartz, quartzite & fluted veneer finishes',
      'Integrated pantry tall units & concealed appliance cabinetry',
    ],
    idealFor: 'Modern Homes, Open-Plan Kitchens & Culinary Spaces',
  },
  {
    id: 'renovation-turnkey',
    code: '04',
    title: 'Renovation & Turnkey Solutions',
    shortDescription:
      'Single-point design-to-handover execution managing civil updates, MEP services, and artisan finishes.',
    fullDescription:
      'Comprehensive renovation and turnkey execution managed seamlessly from concept drawings through final styling. We coordinate civil reconfigurations, electrical and plumbing upgrades, false ceilings, flooring, and bespoke carpentry under rigorous quality supervision.',
    image: '/images/service-renovation.jpg',
    deliverables: [
      'Civil layout modification, flooring & stone installation',
      'Electrical, HVAC, plumbing & false ceiling coordination',
      'Dedicated site supervision & milestone scheduling',
      'Deep-clean handover & final styling placement',
    ],
    idealFor: 'Full-Home Renovations & Bare-Shell Fit-Outs',
  },
  {
    id: 'space-planning-visualisation',
    code: '05',
    title: 'Space Planning & 3D Visualisation',
    shortDescription:
      'Precision architectural zoning, curated material boards, and photorealistic 3D & AI previews before execution.',
    fullDescription:
      'Before a single wall is finished, we help you experience your future interior with complete clarity. Through intelligent space planning, tactile stone and fabric sample boards, and high-resolution 3D and AI-assisted visualisations, every design decision feels confident and transparent.',
    image: '/images/service-planning.jpg',
    deliverables: [
      '2D architectural zoning & detailed working drawings',
      'Curated physical material, stone & textile moodboards',
      'Photorealistic 3D renders & AI style exploration',
      'BOQ budgeting guidance & finish specification schedule',
    ],
    idealFor: 'Pre-Execution Planning & Concept Exploration',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'contemporary-luxury-residence',
    title: 'Contemporary Luxury Residence',
    category: 'Residential',
    location: 'Demonstration Concept · South Mumbai',
    scope: 'Full-Home Interior Design & Turnkey Execution',
    image: '/images/hero-living.jpg',
    summary:
      'A serene 4-bedroom residence anchored in warm ivory limewash walls, curved bouclé seating, honed travertine surfaces, and sunlit oak herringbone flooring.',
    designNotes:
      'Designed around quiet architectural continuity, natural daylight is softened through full-height linen sheers while muted brass cove lighting creates a warm evening transition.',
    materials: ['Warm Ivory Limewash', 'Honed Travertine', 'Natural Oak Herringbone', 'Brushed Brass'],
    featured: true,
  },
  {
    id: 'modern-apartment-interiors',
    title: 'Modern Apartment Interiors',
    category: 'Residential',
    location: 'Demonstration Concept · Bandra West',
    scope: 'Spatial Reconfiguration & Custom Millwork',
    image: '/images/project-apartment.jpg',
    summary:
      'An open-plan urban apartment balancing clean architectural lines, fluted timber panelling, and bespoke neutral upholstery for effortless everyday living.',
    designNotes:
      'Concealed storage walls keep visual clutter away, allowing the sculptural dining zone and city skyline views to take centre stage.',
    materials: ['Fluted White Oak', 'Taupe Belgian Linen', 'Matte Limestone', 'Smoked Bronze'],
    featured: true,
  },
  {
    id: 'elegant-modular-kitchen',
    title: 'Elegant Modular Kitchen',
    category: 'Modular Kitchens',
    location: 'Demonstration Concept · Worli',
    scope: 'Bespoke Kitchen Architecture & Stone Island',
    image: '/images/service-kitchen.jpg',
    summary:
      'A monolithic Taj Mahal quartzite island paired with warm fluted wood tall cabinetry, matte ivory shutters, and concealed pocket storage.',
    designNotes:
      'Every drawer, appliance bay, and prep zone is calibrated for effortless movement while maintaining a calm, furniture-like aesthetic.',
    materials: ['Taj Mahal Quartzite', 'Matte Ivory Lacquer', 'Fluted Warm Oak', 'Muted Gold Hardware'],
    featured: true,
  },
  {
    id: 'contemporary-office-space',
    title: 'Contemporary Office Space',
    category: 'Commercial',
    location: 'Demonstration Concept · BKC',
    scope: 'Executive Studio & Client Lounge Design',
    image: '/images/service-commercial.jpg',
    summary:
      'An understated executive studio combining charcoal-stained oak millwork, acoustic glass partitions, and a sculptural travertine reception desk.',
    designNotes:
      'Crafted to welcome clients with warmth and authority, integrating acoustic wall panelling and glare-free linear architectural lighting.',
    materials: ['Charcoal Stained Oak', 'Monolithic Travertine', 'Saddle Leather', 'Acoustic Felt'],
    featured: true,
  },
  {
    id: 'quiet-luxury-master-suite',
    title: 'Quiet Luxury Master Suite',
    category: 'Residential',
    location: 'Demonstration Concept · Malabar Hill',
    scope: 'Bedroom Suite & Walk-In Wardrobe Design',
    image: '/images/service-residential.jpg',
    summary:
      'A restorative bedroom retreat framed by vertical fluted oak panelling, alabaster wall sconces, and layered ivory cashmere textures.',
    designNotes:
      'Warm indirect cove illumination and custom linen drapery soften the acoustic and visual atmosphere for calm rest.',
    materials: ['Fluted Oak Panelling', 'Alabaster Stone', 'Raw Belgian Linen', 'Warm Cashmere Wool'],
  },
  {
    id: 'arched-gallery-renovation',
    title: 'Arched Gallery Residence Renovation',
    category: 'Renovation',
    location: 'Demonstration Concept · Juhu',
    scope: 'Structural Re-planning & Turnkey Fit-Out',
    image: '/images/service-renovation.jpg',
    summary:
      'A complete architectural refresh introducing arched circulation portals, seamless limestone flooring, and full-height library joinery.',
    designNotes:
      'Older compartmentalised rooms were opened into a luminous connected living gallery without compromising private retreat zones.',
    materials: ['Microcement Plaster', 'Natural Limestone', 'Smoked Walnut', 'Antique Brass'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Understanding Your Vision',
    description:
      'We begin with an unhurried discovery session to understand your lifestyle, spatial priorities, aesthetic sensibilities, and functional requirements.',
  },
  {
    step: '02',
    title: 'Concept & Planning',
    description:
      'Our studio develops optimised 2D space layouts, circulation plans, moodboards, and AI-assisted visual concepts to establish a clear creative direction.',
  },
  {
    step: '03',
    title: 'Design Development',
    description:
      'Every surface, finish, lighting fixture, and custom joinery detail is translated into precise working drawings and curated material specifications.',
  },
  {
    step: '04',
    title: 'Execution',
    description:
      'Skilled craftsmen and site specialists bring the approved drawings to life under structured quality checks, milestone tracking, and detail supervision.',
  },
  {
    step: '05',
    title: 'Final Handover',
    description:
      'After rigorous snag checks, lighting calibration, and final soft-furnishing styling, we hand over a serene space ready to be lived in.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'demo-1',
    quote:
      'SIRA Interiors understood the quiet, uncluttered warmth we wanted from our very first conversation. Every proportion, material pairing, and lighting detail feels intentional and effortless.',
    clientName: 'Aarav & Meera K.',
    projectLabel: 'Contemporary Residence · Demo Review',
    demoTag: 'Demonstration Testimonial (Placeholder)',
  },
  {
    id: 'demo-2',
    quote:
      'Seeing our living room through their visualisation process gave us complete confidence before work even began. The finished modular kitchen and carpentry match the concept seamlessly.',
    clientName: 'Rohan Deshmukh',
    projectLabel: 'Modern Apartment & Kitchen · Demo Review',
    demoTag: 'Demonstration Testimonial (Placeholder)',
  },
  {
    id: 'demo-3',
    quote:
      'Our new client lounge immediately elevates how visitors experience our practice. SIRA balanced refined aesthetics with practical acoustic comfort and clean execution.',
    clientName: 'Nandini S.',
    projectLabel: 'Boutique Executive Office · Demo Review',
    demoTag: 'Demonstration Testimonial (Placeholder)',
  },
];

export const AI_STYLES: AIStyleOption[] = [
  {
    id: 'quiet-luxury',
    name: 'Quiet Luxury',
    subtitle: 'Warm ivory limewash, curved bouclé & travertine',
    previewImage: '/images/ai-after-living-luxury.jpg',
    palette: [
      { name: 'Warm Ivory', hex: '#F7F5F0' },
      { name: 'Honed Travertine', hex: '#D8C8B5' },
      { name: 'Muted Gold', hex: '#B69A70' },
      { name: 'Deep Charcoal', hex: '#222222' },
    ],
    materials: ['Curved Cream Bouclé', 'Honed Travertine Plinth', 'Sheer Belgian Linen', 'Brushed Brass'],
    lightingDirection: 'Soft afternoon diffused daylight balanced with warm 2700K indirect cove and brass arc lighting.',
    architecturalNotes:
      'Softens corners with sculptural seating and organic stone surfaces while maintaining an airy, unhurried gallery calm.',
    filterCss: 'sepia(12%) saturate(92%) contrast(104%) brightness(102%)',
    tintColor: '#D8C8B5',
    tintOpacity: 0.14,
  },
  {
    id: 'japandi-serenity',
    name: 'Japandi Serenity',
    subtitle: 'Natural oak, textured plaster & organic restraint',
    previewImage: '/images/ai-after-living-japandi.jpg',
    palette: [
      { name: 'Rice Plaster', hex: '#F3EFE6' },
      { name: 'Natural Oak', hex: '#C7A987' },
      { name: 'Stone Clay', hex: '#9E9385' },
      { name: 'Charred Cedar', hex: '#2E2B27' },
    ],
    materials: ['Low-Profile Oak Frame', 'Raw Textured Plaster', 'Washi Paper Lantern', 'Hand-Woven Wool Rug'],
    lightingDirection: 'Low-glare warm diffused glow anchored by sculptural paper pendants and natural cross-ventilation.',
    architecturalNotes:
      'Emphasises low horizontal sightlines, tactile natural timber grain, and intentional negative space.',
    filterCss: 'sepia(18%) saturate(85%) contrast(102%) brightness(101%)',
    tintColor: '#C7A987',
    tintOpacity: 0.16,
  },
  {
    id: 'modern-parisian',
    name: 'Modern Parisian',
    subtitle: 'Wall wainscoting, herringbone parquet & antique brass',
    previewImage: '/images/ai-after-living-parisian.jpg',
    palette: [
      { name: 'Chalk Ivory', hex: '#F7F5F0' },
      { name: 'Warm Greige', hex: '#CFC5B8' },
      { name: 'Antique Brass', hex: '#B69A70' },
      { name: 'Espresso Noir', hex: '#2B2724' },
    ],
    materials: ['Classical Wall Mouldings', 'Oak Herringbone Parquet', 'Tailored Velvet Armchairs', 'Calacatta Mantel'],
    lightingDirection: 'Layered chandelier ambient warmth paired with framed artwork picture lighting and tall window drapery.',
    architecturalNotes:
      'Introduces classic architectural rhythm through slender wall boiserie paired with crisp contemporary furniture silhouettes.',
    filterCss: 'sepia(10%) saturate(96%) contrast(106%) brightness(100%)',
    tintColor: '#B69A70',
    tintOpacity: 0.12,
  },
  {
    id: 'warm-minimalist',
    name: 'Warm Minimalist',
    subtitle: 'Architectural clarity, tonal linen & timber warmth',
    previewImage: '/images/hero-living.jpg',
    palette: [
      { name: 'Alabaster Ivory', hex: '#F7F5F0' },
      { name: 'Sandstone Beige', hex: '#D8C8B5' },
      { name: 'Smoked Oak', hex: '#6E5A47' },
      { name: 'Obsidian Matte', hex: '#222222' },
    ],
    materials: ['Seamless Microcement', 'Smoked Oak Joinery', 'Heavyweight Oatmeal Linen', 'Matte Blackened Steel'],
    lightingDirection: 'Hidden linear architectural grazing along textured walls to accentuate materiality without visual fixtures.',
    architecturalNotes:
      'Strips away ornament in favour of immaculate joinery reveals, warm tonal layering, and calm spatial balance.',
    filterCss: 'sepia(8%) saturate(88%) contrast(107%) brightness(99%)',
    tintColor: '#222222',
    tintOpacity: 0.08,
  },
];
