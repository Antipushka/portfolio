export interface ProjectTheme {
  background: string;
  foreground: string;
  muted: string;
  accent: string;
}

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
