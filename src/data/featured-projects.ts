import type { ImageMetadata } from 'astro';
import type { ProjectLinks, ProjectTheme } from './projects';
import { sectorNames, type SectorName } from './sectors';

interface CaseChapter {
  title: string;
  images: [filename: string, alt: string, kind?: 'video'][];
}

interface FeaturedProject {
  slug: string;
  assetFolder: string;
  coverFrame?: string;
  title: string;
  sector: SectorName;
  year?: number;
  description: string;
  overview: string;
  challenge?: string;
  closing: string;
  role: string;
  scope?: string;
  theme: ProjectTheme;
  links?: ProjectLinks;
  chapters: CaseChapter[];
}

const projects: FeaturedProject[] = [
  {
    slug: 'kestrel-residence',
    assetFolder: 'kestrel',
    coverFrame: 'laptop-home',
    title: 'Kestrel Residence',
    sector: sectorNames.realEstate,
    year: 2026,
    description: 'A website and visual identity for a residential building in Warsaw’s Wola district.',
    overview: 'A website for a 24-storey residence in Warsaw’s Wola district. Buyers move from apartment search and façade selection to the floor plan of a specific home.',
    challenge: 'Give the residence a calm architectural identity and make it easy to compare homes by bedrooms, area and price before assessing a floor and plan.',
    closing: 'Three arcs connect the identity to the building’s curved balconies. Forest and mist tones frame the architecture across the site and printed materials.',
    role: 'Art direction, branding, UX and UI',
    scope: 'Brand book, desktop, tablet and mobile website, and design system',
    theme: { background: '#162821', foreground: '#FFFFFF', accent: '#EEF3EF' },
    chapters: [
      {
        title: 'From the first screen to a shortlist',
        images: [
          ["home-search", "Kestrel Residence: Homepage and apartment search"],
          ["residences-catalogue", "Kestrel Residence: Residences catalogue"],
          ["plan-types", "Kestrel Residence: Apartment plan types and layouts"],
          ["laptop-residences", "Kestrel Residence: Residences catalogue on a laptop"],
          ["about-location", "Kestrel Residence: Architecture and neighbourhood"],
          ["colour", "Kestrel Residence: Brand colour palette"],
          ["typography", "Kestrel Residence: Brand typography"],
          ["facade-selection", "Kestrel Residence: Building facade selection"],
          ["phone-facade", "Kestrel Residence: Facade selection on a phone"],
          ["floor-plan", "Kestrel Residence: Interactive floor plan"],
          ["parking", "Kestrel Residence: Parking selection"],
          ["residence-page", "Kestrel Residence: Residence detail page"],
          ["phone-residence", "Kestrel Residence: Residence details on a phone"],
          ["mortgage", "Kestrel Residence: Mortgage information"],
          ["about-project", "Kestrel Residence: About the residential building"],
          ["commercial", "Kestrel Residence: Commercial premises"],
          ["logo", "Kestrel Residence: Logo and symbol"],
          ["book-viewing", "Kestrel Residence: Book a viewing form"],
        ],
      },
      {
        title: 'A visual language drawn from the building',
        images: [
          ["business-card", "Kestrel Residence: Business card mockup"],
          ["tablet", "Kestrel Residence: Tablet layouts"],
          ["menu-error", "Kestrel Residence: Navigation and error page"],
          ["documents-contacts", "Kestrel Residence: Documents and contact pages"],
          ["residence-sheet", "Kestrel Residence: Printed residence sheet mockup"],
          ["tablet-floor-plan", "Kestrel Residence: Floor plan on a tablet"],
        ],
      },
    ],
  },
  {
    slug: 'alcove',
    links: {
      behance: 'https://www.behance.net/gallery/184134059/Alcove-Premium-Workspaces',
      dprofile: 'https://dprofile.ru/case/45105/alcove-premialnye-kovorkingi',
    },
    assetFolder: 'alcove',
    title: 'Alcove',
    sector: sectorNames.hospitality,
    year: 2023,
    description: 'A brand and digital experience for a network of private workspace clubs.',
    overview: 'Alcove brings private workspaces together across London, New York, Dubai, Lisbon, Singapore and Tokyo. The brand and website present each club through its rooms, service and membership experience.',
    challenge: 'Make a network of workspaces feel closer to hospitality than office rental, while giving visitors a clear way to explore clubs, memberships and day passes.',
    closing: 'Porcelain, ink and a restrained cherry accent carry the identity across club photography, stationery and the mobile key.',
    role: 'Art direction, brand identity, UX/UI, web design and motion',
    scope: 'Brand book, desktop and mobile website, and motion',
    theme: { background: '#2A1216', foreground: '#F6F4F1', accent: '#FFFFFF' },
    chapters: [
      {
        title: 'Finding the right club',
        images: [
          ["home", "Alcove: Homepage"],
          ["menu", "Alcove: Desktop and mobile navigation"],
          ["clubs-map", "Alcove: Club catalogue and map"],
          ["club-page", "Alcove: Club detail page"],
          ["contact", "Alcove: Contact page"],
        ],
      },
      {
        title: 'Membership on desktop and mobile',
        images: [
          ["membership", "Alcove: Membership options"],
          ["digital-key", "Alcove: Digital membership key"],
          ["mobile", "Alcove: Mobile website layouts"],
          ["mobile-flows", "Alcove: Mobile user flows"],
        ],
      },
      {
        title: 'A common identity across locations',
        images: [
          ["logo", "Alcove: Logo"],
          ["symbol", "Alcove: Brand symbol"],
          ["colour-primary", "Alcove: Primary colour palette"],
          ["colour-neutrals", "Alcove: Neutral colour palette"],
          ["typography-display", "Alcove: Display typography"],
          ["typography-text", "Alcove: Text and utility typography"],
          ["typography-hierarchy", "Alcove: Typography hierarchy"],
          ["arch-pattern", "Alcove: Arch pattern"],
          ["social-media", "Alcove: Social media layouts"],
        ],
      },
    ],
  },
  {
    slug: 'fara',
    links: {
      behance: 'https://www.behance.net/gallery/180972875/Fara-Real-Estate-Website-Branding',
      dprofile: 'https://dprofile.ru/case/45184/fara-sait-developera',
    },
    assetFolder: 'fara',
    title: 'Fara',
    sector: sectorNames.realEstate,
    year: 2023,
    description: 'A visual identity and property-search platform for a residential developer in Barcelona and on the coast.',
    overview: 'Fara brings city residences and coastal developments into one catalogue. The site lets buyers move from a portfolio of projects to a building, a floor and a specific apartment.',
    challenge: 'Give projects with different locations and typologies a consistent presentation, with a structure that can grow as new developments come to market.',
    closing: 'The floor-plan-inspired FA monogram connects the digital platform with Fara’s architectural photography, signage and social layouts.',
    role: 'Art direction, branding and UX/UI',
    scope: 'Brand book, desktop and mobile website, and design system',
    theme: { background: '#1A1918', foreground: '#FFFFFF', accent: '#FFFFFF' },
    chapters: [
      {
        title: 'A single catalogue for different developments',
        images: [
          ["home", "Fara: Homepage"],
          ["apartment-search", "Fara: Homepage apartment search"],
          ["advantages", "Fara: Homepage advantages"],
          ["projects", "Fara: Project catalogue"],
          ["project-page", "Fara: Development page with architecture and location"],
          ["about-mortgage", "Fara: About and mortgage pages"],
        ],
      },
      {
        title: 'From a building to an apartment',
        images: [
          ["apartments", "Fara: Apartment catalogue"],
          ["apartment-page", "Fara: Apartment detail page"],
          ["floor-selection", "Fara: Floor selection"],
          ["favorites", "Fara: Saved apartments"],
          ["request-call", "Fara: Request a call form"],
          ["service-pages", "Fara: Navigation, contact and error pages"],
        ],
      },
      {
        title: 'An identity built like a plan',
        images: [
          ["positioning", "Fara: Brand positioning"],
          ["logo", "Fara: Brand logo"],
          ["colour", "Fara: Brand colour palette"],
          ["typography", "Fara: Brand typography"],
          ["print-signage", "Fara: Print and signage"],
          ["social-media", "Fara: Social media layouts"],
        ],
      },
    ],
  },
  {
    slug: 'morant',
    links: {
      behance: 'https://www.behance.net/gallery/181093769/Morant-Branding-E-commerce-Website',
      dprofile: 'https://dprofile.ru/case/47603/morant-brending-i-sait',
    },
    assetFolder: 'morant',
    title: 'Morant®',
    sector: sectorNames.ecommerce,
    year: 2023,
    description: 'An industrial identity, corporate website and B2B ordering experience for a sandwich-panel manufacturer.',
    overview: 'Morant manufactures sandwich panels in Elektrostal. The site brings the factory, its products and completed projects together with a way to order directly from the manufacturer.',
    challenge: 'Help contractors select panels for a specific job, find evidence of the manufacturer’s work and place a business order online.',
    closing: 'The modular mark recalls how the panels interlock. Deep pine, lime and aqua carry the identity from catalogue to checkout.',
    role: 'Art direction, identity, UX/UI and design system',
    scope: 'Desktop and mobile design for 21 screens, UI kit and brand book',
    theme: { background: '#012420', foreground: '#FFFFFF', accent: '#E3FDAF' },
    chapters: [
      {
        title: 'Presenting the manufacturer',
        images: [
          ["home-hero", "Morant: Homepage first screen"],
          ["advantages", "Morant: Homepage advantages"],
          ["production-process", "Morant: Products and manufacturing process"],
          ["projects", "Morant: Completed projects"],
          ["project-page", "Morant: Project detail page"],
          ["about-company", "Morant: Company information"],
          ["infocentre", "Morant: Information centre"],
        ],
      },
      {
        title: 'Product selection and business orders',
        images: [
          ["catalog", "Morant: Product catalogue"],
          ["product-page", "Morant: Product detail page"],
          ["product-reviews", "Morant: Product ratings and reviews"],
          ["cart-checkout", "Morant: Cart and business checkout"],
          ["documents-contacts", "Morant: Documents and contacts"],
          ["search-menu", "Morant: Search and navigation"],
        ],
      },
      {
        title: 'An identity based on panel construction',
        images: [
          ["slogan", "Morant: Brand slogan"],
          ["identity", "Morant: Brand identity"],
          ["colour", "Morant: Brand colour palette"],
          ["typography", "Morant: Brand typography"],
          ["mission-values", "Morant: Mission and values"],
          ["social-media", "Morant: Social media layouts"],
        ],
      },
    ],
  },
];

const catalogueProjects: FeaturedProject[] = [
  {
    slug: 'platoon',
    links: {
      behance: 'https://www.behance.net/gallery/198433535/PLATOON-AVIATION-web-branding',
      dprofile: 'https://dprofile.ru/case/68552/platoon-aviation-web-branding',
    },
    assetFolder: 'platoon',
    title: 'Platoon',
    sector: sectorNames.aviation,
    year: 2024,
    description: 'A visual identity and website for a private aviation brand.',
    overview: 'Platoon brings its private aviation offer into one website, with aircraft details, route information and an introduction to the onboard experience.',
    closing: 'A monochrome identity gives aircraft imagery and motion room to carry the story. The website pairs that imagery with flight details and route information.',
    role: 'Art direction, visual identity and web design',
    theme: { background: '#171717', foreground: '#FFFFFF', accent: '#FFFFFF' },
    chapters: [
      {
        title: 'Platoon website and visual identity',
        images: [
          ['02', 'Platoon website in motion on a laptop', 'video'],
          ['03', 'Platoon homepage and website layouts'],
          ['04', 'Platoon wordmark and printed applications'],
          ['05', 'Platoon typography and colour palette', 'video'],
          ['06', 'Animated Platoon website on a laptop', 'video'],
          ['07', 'Platoon aircraft and cabin pages'],
          ['08', 'Platoon poster series'],
          ['09', 'Platoon website interaction notes'],
          ['10', 'Platoon web experience with aircraft information and a route map', 'video'],
          ['11', 'Platoon flight information on desktop and mobile'],
          ['12', 'Platoon aircraft photography and branded lanyard'],
          ['13', 'Platoon form layouts and wordmark'],
          ['14', 'Platoon 404 page in motion', 'video'],
        ],
      },
    ],
  },
  {
    slug: 'toy-museum',
    links: {
      behance: 'https://www.behance.net/gallery/201315805/StPetersburg-Toy-Museum',
      dprofile: 'https://dprofile.ru/case/73315/stpetersburg-toy-museum',
    },
    assetFolder: 'toy-museum',
    title: 'Toy Museum',
    sector: sectorNames.culture,
    year: 2024,
    description: 'A website and visual identity for the St. Petersburg Toy Museum.',
    overview: 'The site introduces the museum, its collection and events. Visitors can browse the gallery, read museum stories and find practical information for a visit.',
    closing: 'Playful shapes and colour carry the museum’s identity from desktop and mobile screens to event posters, tickets and visitor materials.',
    role: 'Art direction, visual identity and web design',
    theme: { background: '#252236', foreground: '#FFFFFF', accent: '#E5DFFF' },
    chapters: [
      {
        title: 'Toy Museum website and visual identity',
        images: [
          ['02', 'Toy Museum exhibition poster'],
          ['03', 'Animated introduction to the Toy Museum homepage', 'video'],
          ['04', 'Toy Museum introduction and team pages'],
          ['05', 'Toy Museum logo animation', 'video'],
          ['06', 'Toy Museum app icon on a phone'],
          ['07', 'Toy Museum event page and programme in motion', 'video'],
          ['08', 'Museum events listing and event details'],
          ['09', 'Toy Museum visitor wristbands'],
          ['10', 'Toy Museum gallery page'],
          ['11', 'Toy Museum colour palette and characters in motion', 'video'],
          ['12', 'Toy Museum printed material on colourful shapes'],
          ['13', 'Toy Museum Infocenter page'],
          ['14', 'Toy Museum Infocenter and article layouts'],
          ['15', 'Toy Museum pictogram stickers'],
          ['16', 'Toy Museum’s on-site game in motion', 'video'],
          ['17', 'Printed museum admission ticket and mobile ticket screen'],
          ['18', 'Interactive map for visiting the Toy Museum', 'video'],
          ['19', 'Toy Museum error page and mobile navigation'],
        ],
      },
    ],
  },
];

const assets = import.meta.glob<ImageMetadata>('../assets/projects/*/*.webp', {
  eager: true,
  import: 'default',
});

const videos = import.meta.glob<string>('../assets/projects/*/*.mp4', {
  eager: true,
  import: 'default',
  query: '?url',
});

export function projectImage(project: string, filename: string): ImageMetadata {
  const image = assets[`../assets/projects/${project}/${filename}.webp`];
  if (!image) throw new Error(`Missing project image: ${project}/${filename}.webp`);
  return image;
}

function projectVideo(project: string, filename: string): string {
  const video = videos[`../assets/projects/${project}/${filename}.mp4`];
  if (!video) throw new Error(`Missing project video: ${project}/${filename}.mp4`);
  return video;
}

// Within each year, follow the publication order on Behance (newest first).
const orderedProjects = [...projects, ...catalogueProjects.slice().reverse()]
  .sort((a, b) => (b.year ?? 0) - (a.year ?? 0));

// Gallery order is independent of Space, which references the original frames.
const caseGalleries: Record<string, CaseChapter[]> = {
  'alcove': [
    {
      title: 'Finding the right club',
      images: [
        ["clean-01", "Alcove: Homepage and workspace search"],
        ["clean-03", "Alcove: Club previews"],
        ["clean-04", "Alcove: Arch symbol"],
        ["clean-31", "Alcove: Homepage on a desktop display"],
        ["clean-10", "Alcove: Editorial typeface"],
        ["clean-08", "Alcove: Colour palette"],
        ["clean-09", "Alcove: Site navigation"],
        ["clean-05", "Alcove: Membership comparison"],
        ["clean-11", "Alcove: Membership options"],
      ],
    },
    {
      title: 'Membership on desktop and mobile',
      images: [
        ["clean-13", "Alcove: Workspace services"],
        ["clean-16", "Alcove: Interior photography"],
        ["clean-17", "Alcove: Club overview"],
        ["clean-19", "Alcove: Club amenities"],
        ["clean-18", "Alcove: Service icons"],
        ["clean-27", "Alcove: Mobile club pages"],
        ["clean-26", "Alcove: Digital membership card"],
        ["clean-29", "Alcove: Mobile navigation"],
        ["clean-12", "Alcove: Supporting typefaces"],
      ],
    },
    {
      title: 'A common identity across locations',
      images: [
        ["clean-21", "Alcove: About the club"],
        ["clean-22", "Alcove: Stationery"],
        ["clean-23", "Alcove: Journal"],
        ["clean-25", "Alcove: Contact page"],
        ["clean-24", "Alcove: Social media"],
        ["clean-14", "Alcove: Type hierarchy"],
        ["clean-28", "Alcove: Signage and print"],
      ],
    },
  ],
  'fara': [
    {
      title: 'A single catalogue for different developments',
      images: [
        ["clean-01", "Fara: Homepage and property search"],
        ["clean-02", "Fara: Development previews"],
        ["clean-04", "Fara: Brand symbol"],
        ["clean-03", "Fara: Homepage features"],
        ["clean-06", "Fara: Colour palette"],
        ["clean-08", "Fara: Typefaces"],
      ],
    },
    {
      title: 'From a building to an apartment',
      images: [
        ["clean-07", "Fara: Development page and map"],
        ["clean-05", "Fara: Project catalogue"],
        ["clean-09", "Fara: Apartment catalogue"],
        ["clean-11", "Fara: Floor selection"],
        ["clean-10", "Fara: Apartment detail page"],
        ["clean-12", "Fara: Architectural photography"],
        ["clean-20", "Fara: Website on a laptop"],
      ],
    },
    {
      title: 'An identity built like a plan',
      images: [
        ["clean-13", "Fara: About and mortgage pages"],
        ["clean-14", "Fara: Brand applications"],
        ["clean-16", "Fara: Saved apartments"],
        ["clean-17", "Fara: Callback form"],
        ["clean-15", "Fara: Social media"],
        ["clean-18", "Fara: Contact and error pages"],
        ["clean-19", "Fara: Wordmark over the residential façade"],
      ],
    },
  ],
  'morant': [
    {
      title: 'Presenting the manufacturer',
      images: [
        ["clean-01", "Morant: Homepage"],
        ["clean-02", "Morant: Product advantages"],
        ["clean-06", "Morant: Visual identity"],
        ["clean-03", "Morant: Products and production process"],
        ["clean-00", "Morant: Facade"],
        ["clean-04", "Morant: Product catalogue"],
      ],
    },
    {
      title: 'Product selection and business orders',
      images: [
        ["clean-05", "Morant: Product catalogue on a laptop beside a branded hard hat"],
        ["clean-07", "Morant: Product details"],
        ["clean-12", "Morant: Typefaces"],
        ["clean-09", "Morant: Colour palette"],
        ["clean-10", "Morant: Project gallery"],
        ["clean-11", "Morant: Project details"],
        ["clean-08", "Morant: Reviews"],
        ["clean-14", "Morant: About the company"],
      ],
    },
    {
      title: 'An identity based on panel construction',
      images: [
        ["clean-15", "Morant: Information centre"],
        ["clean-16", "Morant: Social media"],
        ["clean-17", "Morant: Basket and checkout"],
        ["clean-18", "Morant: Documents and contacts"],
        ["clean-13", "Morant: Letterhead"],
        ["clean-19", "Morant: Search and navigation"],
      ],
    },
  ],
  'platoon': [
    {
      title: 'Platoon website and visual identity',
      images: [
        ['02', 'Platoon website in motion on a laptop', 'video'],
        ["clean-4a", "Platoon: Printed stationery"],
        ["clean-4b", "Platoon: Wordmark"],
        ['06', 'Animated Platoon website on a laptop', 'video'],
        ['clean-03', 'Platoon homepage and website layouts'],
        ["clean-13", "Platoon: Interaction notes, forms and wordmark"],
        ['clean-08', 'Platoon poster series'],
        ['05', 'Platoon typography and colour palette', 'video'],
        ['clean-07', 'Platoon aircraft and cabin pages'],
        ['clean-11', 'Platoon flight information on desktop and mobile'],
        ['10', 'Platoon web experience with aircraft information and a route map', 'video'],
        ["clean-12a", "Platoon: Aircraft detail"],
        ["clean-12b", "Platoon: Branded lanyard"],
        ['14', 'Platoon 404 page in motion', 'video'],
      ],
    },
  ],
  'toy-museum': [
    {
      title: 'Toy Museum website and visual identity',
      images: [
        ['03', 'Animated introduction to the Toy Museum homepage', 'video'],
        ['clean-02', 'Toy Museum exhibition poster'],
        ['clean-04', 'Toy Museum introduction and team pages'],
        ['05', 'Toy Museum logo animation', 'video'],
        ['clean-08', 'Museum events listing and event details'],
        ['clean-09', 'Toy Museum visitor wristbands'],
        ['clean-10', 'Toy Museum gallery page'],
        ['07', 'Toy Museum event page and programme in motion', 'video'],
        ['clean-06', 'Toy Museum app icon on a phone'],
        ['clean-14', 'Toy Museum Infocenter and article layouts'],
        ['11', 'Toy Museum colour palette and characters in motion', 'video'],
        ['clean-13', 'Toy Museum Infocenter page'],
        ['clean-12', 'Toy Museum printed material on colourful shapes'],
        ['clean-17', 'Printed museum admission ticket and mobile ticket screen'],
        ['16', 'Toy Museum’s on-site game in motion', 'video'],
        ['clean-15', 'Toy Museum pictogram stickers'],
        ['18', 'Interactive map for visiting the Toy Museum', 'video'],
        ['clean-19', 'Toy Museum error page and mobile navigation'],
      ],
    },
  ],
};

function resolveChapters(folder: string, chapters: CaseChapter[]) {
  return chapters.map((chapter) => ({
      ...chapter,
      images: chapter.images.map(([name, alt, kind]) => ({
        name,
        image: projectImage(folder, name),
        alt,
        video: kind === 'video' ? projectVideo(folder, name) : undefined,
      })),
    }));
}

export const portfolioProjects = orderedProjects.map((project, index) => ({
  ...project,
  number: String(index + 1).padStart(2, '0'),
  cover: projectImage(project.assetFolder, project.coverFrame ?? 'cover'),
  chapters: resolveChapters(project.assetFolder, project.chapters),
}));

const featuredSlugs = new Set(projects.map(({ slug }) => slug));
export const featuredProjects = portfolioProjects.filter(({ slug }) => featuredSlugs.has(slug));
export const catalogueOrder = portfolioProjects;

export function galleryFor(project: (typeof portfolioProjects)[number]) {
  const gallery = caseGalleries[project.slug];
  return gallery ? resolveChapters(project.assetFolder, gallery) : project.chapters;
}
