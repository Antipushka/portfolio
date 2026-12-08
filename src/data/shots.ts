import { featuredProjects } from './featured-projects';

const frameOrder = [
  ['kestrel', 'phone-facade'],
  ['alcove', 'home'],
  ['fara', 'logo'],
  ['morant', 'project-page'],
  ['alcove', 'digital-key'],
  ['kestrel', 'residence-sheet'],
  ['fara', 'apartments'],
  ['morant', 'identity'],
  ['kestrel', 'tablet-floor-plan'],
  ['alcove', 'social-media'],
  ['morant', 'home-hero'],
  ['fara', 'print-signage'],
  ['alcove', 'arch-pattern'],
  ['kestrel', 'business-card'],
  ['fara', 'project-page'],
  ['morant', 'cart-checkout'],
] as const;

const projectsByFolder = new Map(featuredProjects.map(project => [project.assetFolder, project]));

export const shots = frameOrder.map(([folder, name]) => {
  const project = projectsByFolder.get(folder);
  const frame = project?.chapters.flatMap(({ images }) => images).find(image => image.name === name);
  if (!project || !frame) throw new Error(`Missing Shots frame: ${folder}/${name}`);

  return { image: frame.image, alt: frame.alt, title: project.title, slug: project.slug };
});
