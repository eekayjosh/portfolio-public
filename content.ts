export type SocialLink = { label: string; url: string; icon: string };

export type Project = {
  title: string;
  category: string;
  description?: string;
  coverImage?: string;
  coverAlt?: string;
  url?: string;
  featured?: boolean;
  section?: 'work' | 'lab';
};

export const site = {
  email: '',
  timeZone: 'Africa/Lagos',
  socials: [
    { label: 'Contra', url: '', icon: '/assets/icons/social-contra.svg' },
    { label: 'X', url: '', icon: '/assets/icons/social-x.svg' },
    { label: 'LinkedIn', url: '', icon: '/assets/icons/social-linkedin.svg' },
  ] satisfies SocialLink[],
};

export const projects: Project[] = [];
