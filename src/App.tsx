import { useState, useEffect, useCallback } from 'react';
import type { RouteId } from './types/portfolio';
import { siteConfig, profileData } from './data/portfolio';
import { Layout } from './components/Layout';
import { HomeView } from './components/HomeView';
import { AboutView } from './components/AboutView';
import { ResearchView } from './components/ResearchView';
import { PublicationsView } from './components/PublicationsView';
import { ProjectsView } from './components/ProjectsView';
import { ExperienceView } from './components/ExperienceView';
import { AwardsView } from './components/AwardsView';
import { CertificationsView } from './components/CertificationsView';
import { NotesView } from './components/NotesView';
import { ContactView } from './components/ContactView';

const VALID_ROUTES: RouteId[] = [
  'home',
  'about',
  'research',
  'publications',
  'projects',
  'experience',
  'awards',
  'certifications',
  'notes',
  'contact',
];

const ROUTE_TITLES: Record<RouteId, string> = {
  home: siteConfig.siteTitle,
  about: `About — ${profileData.name}`,
  research: `Research — ${profileData.name}`,
  publications: `Publications — ${profileData.name}`,
  projects: `Projects — ${profileData.name}`,
  experience: `Experience — ${profileData.name}`,
  awards: `Awards — ${profileData.name}`,
  certifications: `Certifications — ${profileData.name}`,
  notes: `Notes & Learning — ${profileData.name}`,
  contact: `Contact — ${profileData.name}`,
};

function parseRouteFromHash(): RouteId {
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  if (!raw) return 'home';
  if (VALID_ROUTES.includes(raw as RouteId)) {
    return raw as RouteId;
  }
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<RouteId>(() => parseRouteFromHash());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route] || siteConfig.siteTitle;
  }, [route]);

  const handleNavigate = useCallback((nextRoute: RouteId) => {
    const nextHash = nextRoute === 'home' ? '#/' : `#/${nextRoute}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setRoute(nextRoute);
  }, []);

  return (
    <Layout activeRoute={route} onNavigate={handleNavigate}>
      {route === 'home' && <HomeView onNavigate={handleNavigate} />}
      {route === 'about' && <AboutView onNavigate={handleNavigate} />}
      {route === 'research' && <ResearchView />}
      {route === 'publications' && <PublicationsView />}
      {route === 'projects' && <ProjectsView />}
      {route === 'experience' && <ExperienceView />}
      {route === 'awards' && <AwardsView />}
      {route === 'certifications' && <CertificationsView />}
      {route === 'notes' && <NotesView />}
      {route === 'contact' && <ContactView />}
    </Layout>
  );
}
