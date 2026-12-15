import type { APIRoute } from 'astro';
import { portfolioProjects } from '../data/featured-projects';
import { notes } from '../data/journal';

const paths = [
  '/', '/works/', '/space/', '/about/', '/journal/', '/contact/', '/privacy/',
  ...portfolioProjects.map(({ slug }) => `/works/${slug}/`),
  ...notes.map(({ slug }) => `/journal/${slug}/`),
];

export const GET: APIRoute = ({ site }) => {
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`);
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
