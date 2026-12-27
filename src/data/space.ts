import { galleryFor, portfolioProjects, projectImage } from './featured-projects';

// Keep neighbouring projects distinct, including across the grid seams.
const frameOrder = [
  ['kestrel', 'phone-facade'],
  ['toy-museum', 'cover'],
  ['fara', 'clean-11'],
  ['platoon', '02'],
  ['morant', 'clean-05'],
  ['alcove', 'clean-01'],

  ['morant', 'clean-07'],
  ['alcove', 'clean-31'],
  ['platoon', 'clean-12b'],
  ['kestrel', 'tablet-floor-plan'],
  ['platoon', 'clean-08'],
  ['fara', 'clean-09'],

  ['platoon', 'clean-07'],
  ['fara', 'clean-20'],
  ['alcove', 'clean-17'],
  ['morant', 'clean-01'],
  ['fara', 'clean-19'],
  ['kestrel', 'phone-residence'],

  ['alcove', 'clean-22'],
  ['kestrel', 'laptop-residences'],
  ['platoon', '06'],
  ['fara', 'clean-07'],
  ['alcove', 'clean-11'],
  ['morant', 'clean-00'],
] as const;

// Only device mockups in the shared carousel. Keep the full Space gallery above.
const floatingOrder = [
  ['platoon', '02'],
  ['fara', 'clean-20'],
  ['alcove', 'clean-31'],
  ['morant', 'clean-05'],
  ['kestrel', 'tablet-floor-plan'],
] as const;

const projectsByFolder = new Map(portfolioProjects.map(project => [project.assetFolder, project]));

function spaceFrame([folder, name]: readonly [string, string]) {
  const project = projectsByFolder.get(folder);
  if (!project) throw new Error(`Missing Space project: ${folder}`);
  if (name === 'cover') {
    return { image: project.cover, alt: project.title, title: project.title, slug: project.slug };
  }
  const frame = galleryFor(project).flatMap(({ images }) => images).find(image => image.name === name);
  if (!frame) throw new Error(`Missing Space frame: ${folder}/${name}`);

  return {
    image: folder === 'kestrel' ? projectImage(folder, `clean-${name}`) : frame.image,
    alt: frame.alt,
    title: project.title,
    slug: project.slug,
  };
}

export const spaceFrames = frameOrder.map(spaceFrame);
export const floatingSpace = floatingOrder.map(spaceFrame);
