import { projectImage } from './featured-projects';
import { sectorNames } from './sectors';
import sports from '../assets/expertise/sports.webp';

export const sectors = [
  { title: sectorNames.realEstate, image: projectImage('kestrel', 'plan-types') },
  { title: sectorNames.sports, image: sports },
  { title: sectorNames.hospitality, image: projectImage('alcove', 'club-page') },
  { title: sectorNames.ecommerce, image: projectImage('morant', 'cart-checkout') },
  { title: sectorNames.fintech, image: projectImage('kestrel', 'mortgage') },
  { title: sectorNames.saas, image: projectImage('alcove', 'mobile-flows') },
  { title: sectorNames.consulting, image: projectImage('morant', 'about-company') },
];
