import type { ImageMetadata, MarkdownInstance } from 'astro';

interface JournalFrontmatter {
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  author: string;
  publishedDate: string | null;
  readingTime: number;
  order: number;
  seoTitle: string;
  seoDescription: string;
  coverImage: string | null;
  coverAlt?: string;
  contentImage: string | null;
  contentAlt?: string;
  relatedArticles: string[];
}

const articles = import.meta.glob<MarkdownInstance<JournalFrontmatter>>('./journal/*.md', { eager: true });
const artwork = import.meta.glob<ImageMetadata>('../assets/journal/*.{webp,avif,png,jpg,jpeg}', {
  eager: true,
  import: 'default',
});

function journalImage(file: string | null, alt?: string) {
  const image = file && artwork[`../assets/journal/${file}`];
  return image && alt ? { image, alt } : undefined;
}

export const notes = Object.values(articles)
  .map(({ frontmatter, compiledContent }) => ({
    ...frontmatter,
    cover: journalImage(frontmatter.coverImage, frontmatter.coverAlt),
    detail: journalImage(frontmatter.contentImage, frontmatter.contentAlt),
    compiledContent,
  }))
  .sort((a, b) => a.order - b.order);

export function journalMetadata(path: string, title: string, description: string) {
  return {
    canonical: new URL(path, 'https://ad2.design').href,
    openGraphTitle: title,
    openGraphDescription: description,
    siteName: 'AD²',
  };
}
