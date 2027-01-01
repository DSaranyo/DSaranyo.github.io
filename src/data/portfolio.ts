import siteJson from '../content/site.json';
import profileJson from '../content/profile.json';
import researchJson from '../content/research.json';
import publicationsJson from '../content/publications.json';
import projectsJson from '../content/projects.json';
import experienceJson from '../content/experience.json';
import awardsJson from '../content/awards.json';
import certificationsJson from '../content/certifications.json';
import notesJson from '../content/notes.json';
import type {
  SiteConfig,
  ProfileData,
  ResearchEntry,
  PublicationEntry,
  ProjectEntry,
  ExperienceEntry,
  AwardEntry,
  CertificationEntry,
  NoteEntry,
} from '../types/portfolio';

export const siteConfig = siteJson as SiteConfig;
export const profileData = profileJson as ProfileData;
export const researchEntries = (Array.isArray(researchJson) ? researchJson : []) as ResearchEntry[];
export const publicationEntries = (Array.isArray(publicationsJson) ? publicationsJson : []) as PublicationEntry[];
export const projectEntries = (Array.isArray(projectsJson) ? projectsJson : []) as ProjectEntry[];
export const experienceEntries = (Array.isArray(experienceJson) ? experienceJson : []) as ExperienceEntry[];
export const awardEntries = (Array.isArray(awardsJson) ? awardsJson : []) as AwardEntry[];
export const certificationEntries = (Array.isArray(certificationsJson) ? certificationsJson : []) as CertificationEntry[];
export const noteEntries = (Array.isArray(notesJson) ? notesJson : []) as NoteEntry[];

export const RESEARCH_CATEGORIES = [
  'Quantum Computing and Quantum Information',
  'Artificial Intelligence and AI Safety',
  'Cybersecurity and Computer Science',
  'Theoretical Computer Science',
  'Physics and Astrophysics',
] as const;

export const PUBLICATION_STATUSES = [
  'Published',
  'Preprint',
  'Under Review',
  'Work in Progress',
] as const;
