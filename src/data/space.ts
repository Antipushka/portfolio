import { portfolioProjects } from './featured-projects';

const frameOrder = [
  ['kestrel', 'phone-facade'],
  ['alcove', 'home'],
  ['fara', 'floor-selection'],
  ['morant', 'project-page'],
  ['alcove', 'mobile-flows'],
  ['kestrel', 'residences-catalogue'],
  ['fara', 'apartments'],
  ['morant', 'product-page'],
  ['kestrel', 'tablet-floor-plan'],
  ['alcove', 'clubs-map'],
  ['morant', 'home-hero'],
  ['fara', 'apartment-page'],
  ['alcove', 'membership'],
  ['kestrel', 'phone-residence'],
  ['fara', 'project-page'],
  ['morant', 'cart-checkout'],
  ['platoon', '03'],
  ['platoon', '07'],
  ['platoon', '10'],
  ['platoon', '11'],
  ['platoon', '14'],
  ['toy-museum', '04'],
  ['toy-museum', '07'],
  ['toy-museum', '08'],
  ['toy-museum', '10'],
  ['toy-museum', '13'],
  ['toy-museum', '14'],
  ['toy-museum', '18'],
  ['toy-museum', '19'],
] as const;

const projectsByFolder = new Map(portfolioProjects.map(project => [project.assetFolder, project]));
const floatingFrameNames: Partial<Record<(typeof frameOrder)[number][0], string>> = {
  kestrel: 'phone-residence',
  alcove: 'mobile-flows',
  fara: 'project-page',
  morant: 'product-page',
};

export const spaceFrames = frameOrder.map(([folder, name]) => {
  const project = projectsByFolder.get(folder);
  const frame = project?.chapters.flatMap(({ images }) => images).find(image => image.name === name);
  if (!project || !frame) throw new Error(`Missing Space frame: ${folder}/${name}`);

  return {
    image: frame.image,
    alt: frame.alt,
    title: project.title,
    slug: project.slug,
    floating: floatingFrameNames[folder] === name,
  };
});

export const floatingSpace = spaceFrames.filter(({ floating }) => floating);
