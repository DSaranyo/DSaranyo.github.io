export type RouteId =
  | 'home'
  | 'about'
  | 'research'
  | 'publications'
  | 'projects'
  | 'experience'
  | 'awards'
  | 'certifications'
  | 'notes'
  | 'contact';

export interface NavItem {
  id: RouteId;
  label: string;
  hash: string;
}

export interface SiteConfig {
  siteTitle: string;
  metaDescription: string;
  brandLabel: string;
  siteUrl: string;
  copyrightHolder: string;
  footerNote: string;
  showTemplateNotice: boolean;
  templateNoticeText: string;
  heroFigureCaption: string;
  navigation: NavItem[];
  secondaryNavigation: NavItem[];
}

export interface AcademicEntry {
  degree: string;
  institution: string;
  period: string;
  focus: string;
  notes?: string;
}

export interface LearningTopic {
  topic: string;
  context: string;
  status: string;
}

export interface ProfileData {
  name: string;
  title: string;
  affiliation: string;
  location: string;
  email: string;
  websiteUrl?: string;
  githubUrl: string;
  linkedinUrl: string;
  zenodoHandle?: string;
  orcidUrl?: string;
  scholarUrl?: string;
  portraitImage?: string;
  portraitAlt?: string;
  shortBio: string;
  extendedBio: string[];
  academicBackground: AcademicEntry[];
  researchInterests: string[];
  scientificInterests: string[];
  technicalInterests: string[];
  researchPhilosophy: string;
  currentLearning: LearningTopic[];
  contactNote: string;
}

export interface ExternalLinkItem {
  label: string;
  url: string;
}

export type ResearchCategory =
  | 'Quantum Computing and Quantum Information'
  | 'Artificial Intelligence and AI Safety'
  | 'Cybersecurity and Computer Science'
  | 'Theoretical Computer Science'
  | 'Physics and Astrophysics';

export interface ResearchEntry {
  id: string;
  title: string;
  category: ResearchCategory | string;
  status: string;
  date: string;
  featured?: boolean;
  isTemplate?: boolean;
  researchQuestion: string;
  abstract: string;
  methodology: string;
  tags?: string[];
  links?: ExternalLinkItem[];
}

export type PublicationStatus =
  | 'Published'
  | 'Preprint'
  | 'Under Review'
  | 'Work in Progress';

export interface PublicationEntry {
  id: string;
  title: string;
  authors: string[];
  abstract: string;
  date: string;
  venue: string;
  doi?: string;
  url?: string;
  pdfUrl?: string;
  bibtex?: string;
  status: PublicationStatus | string;
  tags?: string[];
  isTemplate?: boolean;
}

export interface ProjectEntry {
  id: string;
  title: string;
  summary: string;
  problemStatement: string;
  technicalApproach: string;
  technologies: string[];
  results: string;
  image?: string;
  imageAlt?: string;
  githubUrl?: string;
  docsUrl?: string;
  status: string;
  date: string;
  featured?: boolean;
  isTemplate?: boolean;
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  position: string;
  startDate: string;
  endDate: string;
  location?: string;
  summary: string;
  responsibilities: string[];
  contributions: string[];
  links?: ExternalLinkItem[];
  isTemplate?: boolean;
}

export interface AwardEntry {
  id: string;
  title: string;
  organization: string;
  event?: string;
  level: string;
  date: string;
  description: string;
  evidenceUrl?: string;
  featured?: boolean;
  isTemplate?: boolean;
}

export interface CertificationEntry {
  id: string;
  name: string;
  organization: string;
  completionDate: string;
  credentialId?: string;
  credentialUrl?: string;
  image?: string;
  imageAlt?: string;
  description?: string;
  isTemplate?: boolean;
}

export interface NoteSection {
  heading: string;
  body: string;
}

export interface NoteEntry {
  id: string;
  title: string;
  noteType: string;
  domain: string;
  date: string;
  readTime?: string;
  summary: string;
  content: NoteSection[];
  references?: string[];
  isTemplate?: boolean;
}
