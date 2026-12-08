export interface ProjectTheme {
  background: string;
  foreground: string;
  muted: string;
  border: string;
  accent: string;
}

interface Project {
  slug: string;
  title: string;
  number: string;
  location: string;
  type: string;
  theme: ProjectTheme;
  links: ProjectLinks;
}

export const hakeaStreet: Project = {
  slug: 'hakea-street',
  title: '9 Hakea Street',
  number: '01',
  location: 'Lucindale, South Australia',
  type: 'Property listing',
  theme: {
    background: '#17243a',
    foreground: '#fff',
    muted: '#b8b8b8',
    border: '#777',
    accent: '#fff',
  },
  links: {},
};

export type ProjectLinks = Partial<Record<'behance' | 'dprofile' | 'live', string>>;

const publicationLabels = {
  behance: 'Behance',
  dprofile: 'Dprofile',
  live: 'Live Website',
} as const;

export function publicationsFor(project: { slug: string; links?: ProjectLinks }) {
  return (Object.keys(publicationLabels) as (keyof typeof publicationLabels)[]).flatMap((key) => {
    const href = project.links?.[key];
    if (!href) return [];

    const url = new URL(href);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      throw new Error(`Unsupported publication URL for ${project.slug}: ${key}`);
    }
    return [{ label: publicationLabels[key], href: url.href }];
  });
}
