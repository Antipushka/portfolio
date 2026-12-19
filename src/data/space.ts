import { portfolioProjects } from './featured-projects';

// Each row mixes all six projects. The order also separates them across the seams.
const frameOrder = [
  ['kestrel', 'phone-facade'],
  ['toy-museum', '03'],
  ['fara', 'floor-selection'],
  ['platoon', '02'],
  ['morant', 'project-page'],
  ['alcove', 'home'],

  ['morant', 'product-page'],
  ['alcove', 'mobile-flows'],
  ['toy-museum', '07'],
  ['kestrel', 'tablet-floor-plan'],
  ['platoon', '06'],
  ['fara', 'apartments'],

  ['platoon', '10'],
  ['fara', 'apartment-page'],
  ['alcove', 'clubs-map'],
  ['morant', 'home-hero'],
  ['toy-museum', '13'],
  ['kestrel', 'phone-residence'],

  ['toy-museum', '18'],
  ['kestrel', 'laptop-residences'],
  ['platoon', '14'],
  ['fara', 'project-page'],
  ['alcove', 'membership'],
  ['morant', 'advantages'],
] as const;

// Only device mockups in the shared carousel. Keep the full Space gallery above.
const floatingOrder = [
  ['platoon', '02'],
  ['kestrel', 'phone-facade'],
  ['kestrel', 'phone-residence'],
  ['platoon', '06'],
  ['kestrel', 'laptop-residences'],
  ['kestrel', 'tablet-floor-plan'],
] as const;

const projectsByFolder = new Map(portfolioProjects.map(project => [project.assetFolder, project]));

function spaceFrame([folder, name]: readonly [string, string]) {
  const project = projectsByFolder.get(folder);
  const frame = project?.chapters.flatMap(({ images }) => images).find(image => image.name === name);
  if (!project || !frame) throw new Error(`Missing Space frame: ${folder}/${name}`);

  return {
    image: frame.image,
    alt: frame.alt,
    title: project.title,
    slug: project.slug,
  };
}

export const spaceFrames = frameOrder.map(spaceFrame);
export const floatingSpace = floatingOrder.map(spaceFrame);
