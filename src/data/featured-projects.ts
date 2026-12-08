import type { ImageMetadata } from 'astro';
import type { ProjectLinks, ProjectTheme } from './projects';
import frames from './project-frames.json';

interface CaseChapter {
  title: string;
  images: [filename: string, alt: string][];
}

interface FeaturedProject {
  slug: string;
  assetFolder: string;
  title: string;
  type: string;
  year?: number;
  description: string;
  overview: string;
  challenge: string;
  closing: string;
  role: string;
  scope: string;
  theme: ProjectTheme;
  links?: ProjectLinks;
  chapters: CaseChapter[];
}

const projects: FeaturedProject[] = [
  {
    slug: 'kestrel-residence',
    assetFolder: 'kestrel',
    title: 'Kestrel Residence',
    type: 'Website design & branding',
    year: 2026,
    description: 'A website and visual identity for a residential building in Warsaw’s Wola district.',
    overview: 'A website for a 24-storey residence in Warsaw’s Wola district. Buyers move from apartment search and façade selection to the floor plan of a specific home.',
    challenge: 'Give the residence a calm architectural identity and make it easy to compare homes by bedrooms, area and price before assessing a floor and plan.',
    closing: 'Three arcs connect the identity to the building’s curved balconies. Forest and mist tones frame the architecture across the site and printed materials.',
    role: 'Art direction, branding, UX and UI',
    scope: 'Brand book, desktop, tablet and mobile website, and design system',
    theme: { background: '#162821', foreground: '#FFFFFF', muted: '#DAE7DE', border: '#5E7267', accent: '#EEF3EF' },
    chapters: [
      {
        title: 'From the first screen to a shortlist',
        images: [
          ['laptop-home', 'Laptop displaying the Kestrel Residence homepage'],
          ['home-search', 'Kestrel homepage introduction and apartment search controls'],
          ['laptop-residences', 'Residences catalogue shown on a laptop'],
          ['plan-types', 'Layout comparisons and apartment plan types'],
          ['phone-facade', 'Mobile interface for selecting a building façade'],
          ['tablet-floor-plan', 'Interactive floor plan displayed on a tablet'],
          ['phone-residence', 'Individual residence details shown on a phone'],
        ],
      },
      {
        title: 'A visual language drawn from the building',
        images: [
          ['logo', 'Three-arc Kestrel Residence symbol and wordmark'],
          ['photography', 'Daylight architectural photography selected for Kestrel Residence'],
          ['residence-sheet', 'Printed residence sheet showing property information'],
          ['business-card', 'Kestrel Residence business card mockup'],
        ],
      },
    ],
  },
  {
    slug: 'alcove',
    assetFolder: 'alcove',
    title: 'Alcove',
    type: 'Brand identity & website',
    year: 2026,
    description: 'A brand and digital experience for a network of private workspace clubs.',
    overview: 'Alcove brings private workspaces together across London, New York, Dubai, Lisbon, Singapore and Tokyo. The brand and website present each club through its rooms, service and membership experience.',
    challenge: 'Make a network of workspaces feel closer to hospitality than office rental, while giving visitors a clear way to explore clubs, memberships and day passes.',
    closing: 'Porcelain, ink and a restrained cherry accent carry the identity across club photography, stationery and the mobile key.',
    role: 'Art direction, brand identity, UX/UI, web design and motion',
    scope: 'Brand book, desktop and mobile website, and motion',
    theme: { background: '#2A1216', foreground: '#F6F4F1', muted: '#E6E2DD', border: '#8A8580', accent: '#FFFFFF' },
    chapters: [
      {
        title: 'Finding the right club',
        images: [
          ['home', 'Alcove homepage design'],
          ['clubs-day-pass', 'Homepage sections introducing the clubs and day pass'],
          ['clubs-map', 'Alcove club directory and interactive map'],
          ['club-page', 'Detail page for an individual Alcove club'],
          ['services', 'Alcove services presentation'],
        ],
      },
      {
        title: 'Membership on desktop and mobile',
        images: [
          ['membership', 'Alcove membership page and options'],
          ['mobile-flows', 'Mobile screens showing Alcove user flows'],
          ['digital-key', 'Digital key in the Alcove mobile experience'],
        ],
      },
      {
        title: 'A common identity across locations',
        images: [
          ['logo-variations', 'Alcove logo variants across brand backgrounds'],
          ['photography', 'Alcove photography direction for club spaces'],
          ['stationery', 'Alcove printed stationery and brand applications'],
        ],
      },
    ],
  },
  {
    slug: 'fara',
    assetFolder: 'fara',
    title: 'Fara',
    type: 'Brand identity & digital platform',
    year: 2026,
    description: 'A visual identity and property-search platform for a residential developer in Barcelona and on the coast.',
    overview: 'Fara brings city residences and coastal developments into one catalogue. The site lets buyers move from a portfolio of projects to a building, a floor and a specific apartment.',
    challenge: 'Give projects with different locations and typologies a consistent presentation, with a structure that can grow as new developments come to market.',
    closing: 'The floor-plan-inspired FA monogram connects the digital platform with Fara’s architectural photography, signage and social layouts.',
    role: 'Art direction, branding and UX/UI',
    scope: 'Brand book, desktop and mobile website, and design system',
    theme: { background: '#1A1918', foreground: '#FFFFFF', muted: '#F8F8F8', border: '#75726E', accent: '#FFFFFF' },
    chapters: [
      {
        title: 'A single catalogue for different developments',
        images: [
          ['home', 'Fara developer homepage'],
          ['apartment-search', 'Apartment search section on the Fara homepage'],
          ['projects', 'Catalogue of Fara residential developments'],
          ['project-page', 'Page presenting a single Fara development'],
        ],
      },
      {
        title: 'From a building to an apartment',
        images: [
          ['apartments', 'Filterable catalogue of Fara apartments'],
          ['floor-selection', 'Visual floor selector on a building photograph'],
          ['apartment-page', 'Fara apartment detail page with layout information'],
        ],
      },
      {
        title: 'An identity built like a plan',
        images: [
          ['logo', 'Fara monogram and logo construction'],
          ['photography', 'Fara architectural photography direction'],
          ['print-signage', 'Fara identity applied to print and signage'],
          ['social-media', 'Fara social media layouts'],
        ],
      },
    ],
  },
  {
    slug: 'morant',
    assetFolder: 'morant',
    title: 'Morant®',
    type: 'Brand identity & B2B e-commerce',
    description: 'An industrial identity, corporate website and B2B ordering experience for a sandwich-panel manufacturer.',
    overview: 'Morant manufactures sandwich panels in Elektrostal. The site brings the factory, its products and completed projects together with a way to order directly from the manufacturer.',
    challenge: 'Help contractors select panels for a specific job, find evidence of the manufacturer’s work and place a business order online.',
    closing: 'The modular mark recalls how the panels interlock. Deep pine, lime and aqua carry the identity from catalogue to checkout.',
    role: 'Art direction, identity, UX/UI and design system',
    scope: 'Desktop and mobile design for 21 screens, UI kit and brand book',
    theme: { background: '#012420', foreground: '#FFFFFF', muted: '#A3B5B3', border: '#5A706E', accent: '#E3FDAF' },
    chapters: [
      {
        title: 'Presenting the manufacturer',
        images: [
          ['positioning', 'Morant brand positioning presentation in Russian'],
          ['home-hero', 'First screen of the Morant corporate website'],
          ['production-process', 'Website sections presenting products and production processes'],
          ['about-company', 'Morant company and manufacturing information page'],
          ['projects', 'Morant completed-project portfolio'],
          ['project-page', 'Detail page for a completed Morant project'],
        ],
      },
      {
        title: 'Product selection and business orders',
        images: [
          ['catalog', 'Morant panel catalogue and filtering interface'],
          ['product-page', 'Morant sandwich-panel product detail page'],
          ['cart-checkout', 'Morant cart and B2B checkout screens'],
        ],
      },
      {
        title: 'An identity based on panel construction',
        images: [
          ['identity', 'Morant modular logo and visual identity'],
          ['social-media', 'Morant visual identity applied to social media'],
        ],
      },
    ],
  },
];

const assets = import.meta.glob<ImageMetadata>('../assets/projects/*/*.webp', {
  eager: true,
  import: 'default',
});

export const featuredProjects = projects.map((project, index) => {
  const expected = frames.filter((frame) => frame.project === project.assetFolder);
  const images = new Map(expected.flatMap(({ filename }) => {
    const image = assets[`../assets/projects/${project.assetFolder}/${filename}`];
    return image ? [[filename, image] as const] : [];
  }));
  const cover = images.get('cover.webp');

  return {
    ...project,
    number: String(index + 1).padStart(2, '0'),
    cover,
    chapters: project.chapters.map((chapter) => ({
      ...chapter,
      images: chapter.images.flatMap(([name, alt]) => {
        const image = images.get(`${name}.webp`);
        return image ? [{ image, alt }] : [];
      }),
    })),
  };
});
