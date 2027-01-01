export type SocialLink = { label: string; url: string; icon: string };

export type Project = {
  title: string;
  category: string;
  tags?: string[];
  description?: string;
  coverImage?: string;
  coverAlt?: string;
  url?: string;
  featured?: boolean;
  section?: 'work' | 'lab';
  tone?: string;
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

export const projects: Project[] = [
  { title: 'Fathom', category: 'Mobile Apps', tags: ['Mobile App', 'Product Design', 'UX'], description: 'A clearer way to understand what matters in a busy day.', tone: 'fathom' },
  { title: 'Overwerk', category: 'UI Components', tags: ['UI Components', 'Design System', 'Web'], description: 'A focused interface system for teams that ship quickly.', tone: 'overwerk' },
  { title: 'Morrow', category: 'Case Study', tags: ['Case Study', 'Onboarding', 'Product Design'], description: 'A calmer onboarding experience for a growing product.', tone: 'morrow' },
  { title: 'Onda', category: 'Mobile Apps', tags: ['Mobile App', 'Planning', 'UX'], description: 'Making everyday planning feel lighter and more visual.', tone: 'onda' },
  { title: 'Common Room', category: 'UI Components', tags: ['UI Components', 'Interaction', 'Web'], description: 'A small collection of useful patterns and interactions.', tone: 'common-room' },
  { title: 'Northstar', category: 'Case Study', tags: ['Case Study', 'Workflow', 'Dashboard'], description: 'Turning a complex workflow into a sequence people can follow.', tone: 'northstar' },
];
