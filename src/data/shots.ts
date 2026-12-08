import { featuredProjects } from './featured-projects';

const frameNames: Record<string, string[]> = {
  kestrel: ['phone-facade', 'tablet-floor-plan', 'residence-sheet', 'business-card'],
  alcove: ['home', 'arch-pattern', 'digital-key', 'social-media'],
  fara: ['logo', 'project-page', 'print-signage', 'apartments'],
  morant: ['identity', 'home-hero', 'project-page', 'cart-checkout'],
};

export const shots = featuredProjects.flatMap(({ title, slug, assetFolder, chapters }) =>
  chapters.flatMap(({ images }) => images
    .filter(({ name }) => frameNames[assetFolder]?.includes(name))
    .map(({ image, alt }) => ({ image, alt, title, slug })))
);
