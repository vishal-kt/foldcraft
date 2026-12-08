export type PanelSection = 'projects' | 'studio' | 'contact' | null;

export type NavItemId = 'home' | 'projects' | 'studio' | 'contact';

export interface NavItem {
  id: NavItemId;
  label: string;
  href: string;
}

export type ProjectDiscipline = 'All' | 'Brand Identity' | 'Motion' | 'Digital';

export interface StudioProject {
  id: string;
  title: string;
  client: string;
  year: string;
  discipline: Exclude<ProjectDiscipline, 'All'>;
  summary: string;
  deliverables: string;
  outcome: string;
}

export interface StudioCapability {
  index: string;
  title: string;
  description: string;
}

export const HERO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_204221_5339e40b-e73d-4ab0-9c65-79c18c66fd50.mp4';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'studio', label: 'Studio', href: '#studio' },
  { id: 'contact', label: 'Reach Us', href: '#reach-us' },
];

export const PROJECT_DISCIPLINES: ProjectDiscipline[] = [
  'All',
  'Brand Identity',
  'Motion',
  'Digital',
];

export const STUDIO_PROJECTS: StudioProject[] = [
  {
    id: 'kestrel-acoustics',
    title: 'Kestrel Reference Series',
    client: 'Kestrel Acoustics',
    year: '2026',
    discipline: 'Brand Identity',
    summary:
      'Complete visual architecture, packaging materiality, and typographic system for a studio-monitor loudspeaker launch.',
    deliverables: 'Identity System · Art Direction · Packaging',
    outcome: 'Sold out initial 1,200-unit flagship run in 18 days',
  },
  {
    id: 'solis-kinetic',
    title: 'Solis Kinetic Reel',
    client: 'Solis Mobility',
    year: '2026',
    discipline: 'Motion',
    summary:
      'Spatial motion language and 60fps launch film translating aerodynamic sculpture into tactile screen choreography.',
    deliverables: '3D Direction · Launch Film · Motion Tokens',
    outcome: '4.2M organic launch views across global keynote channels',
  },
  {
    id: 'monolith-press',
    title: 'Monolith Archive',
    client: 'Monolith Architectural Press',
    year: '2025',
    discipline: 'Digital',
    summary:
      'Editorial reading platform and interactive monograph catalog built for collectors of contemporary brutalist photography.',
    deliverables: 'Digital Flagship · Design System · Interaction',
    outcome: '+68% collector conversion within 90 days of relaunch',
  },
  {
    id: 'verve-optics',
    title: 'Verve Cinema Lenses',
    client: 'Verve Optics GmbH',
    year: '2025',
    discipline: 'Motion',
    summary:
      'Optical flare studies, documentary title sequence, and monochrome campaign direction for anamorphic prime lenses.',
    deliverables: 'Campaign Film · Title Design · Stills',
    outcome: 'Featured at Cannes Lions Design Craft shortlist',
  },
];

export const STUDIO_CAPABILITIES: StudioCapability[] = [
  {
    index: '01',
    title: 'Brand Identity & Architecture',
    description:
      'Distinctive visual languages, bespoke typographic systems, and editorial guidelines built to endure beyond seasonal trends.',
  },
  {
    index: '02',
    title: 'Motion & Visual Direction',
    description:
      'Tactile 3D studies, film direction, and kinetic identity systems that give still brands unmistakable physical presence.',
  },
  {
    index: '03',
    title: 'Interactive Digital Craft',
    description:
      'High-frame-rate flagship websites, product launches, and interactive narratives engineered with pixel-level precision.',
  },
];

export const INQUIRY_SCOPES = [
  'Brand Identity',
  'Motion & Film',
  'Digital Flagship',
  'Full Rebrand',
] as const;
