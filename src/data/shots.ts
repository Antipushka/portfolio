import { featuredProjects } from './featured-projects';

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
] as const;

const projectsByFolder = new Map(featuredProjects.map(project => [project.assetFolder, project]));
const floatingFrameNames = {
  kestrel: 'phone-residence',
  alcove: 'mobile-flows',
  fara: 'project-page',
  morant: 'product-page',
};

export const shots = frameOrder.map(([folder, name]) => {
  const project = projectsByFolder.get(folder);
  const frame = project?.chapters.flatMap(({ images }) => images).find(image => image.name === name);
  if (!project || !frame) throw new Error(`Missing Shots frame: ${folder}/${name}`);

  return {
    image: frame.image,
    alt: frame.alt,
    title: project.title,
    slug: project.slug,
    floating: floatingFrameNames[folder] === name,
  };
});

export const floatingShots = shots.filter(({ floating }) => floating);
