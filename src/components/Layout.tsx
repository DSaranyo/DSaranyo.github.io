import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig, profileData } from '../data/portfolio';
import type { RouteId } from '../types/portfolio';
import { isConfiguredLink } from '../utils/url';

interface LayoutProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  children: React.ReactNode;
}

export function Layout({ activeRoute, onNavigate, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (route: RouteId) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070B12] text-[#E6ECF5]">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-40 h-16 border-b border-[#1E2C42]/90 bg-[#070B12]/92 backdrop-blur-md">
        <div className="max-w-6xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home');
            }}
            className="text-base font-semibold tracking-tight text-[#F0F4FA] hover:text-[#22D3EE] transition-colors whitespace-nowrap shrink-0"
          >
            {siteConfig.brandLabel}
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {siteConfig.navigation.map((item) => {
              const isActive = activeRoute === item.id;
              return (
                <a
                  key={item.id}
                  href={item.hash}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b ${
                    isActive
                      ? 'text-[#F0F4FA] border-[#22D3EE]'
                      : 'text-[#9FB0C8] border-transparent hover:text-[#F0F4FA] hover:border-[#334866]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (+ mobile menu trigger on small screens) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                handleNav('contact');
              }}
              className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 border transition-colors ${
                activeRoute === 'contact'
                  ? 'bg-[#22D3EE] text-[#070B12] border-[#22D3EE]'
                  : 'bg-[#0F1726] text-[#E6ECF5] border-[#283A56] hover:border-[#22D3EE] hover:text-[#22D3EE]'
              }`}
            >
              Contact
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-[#1E2C42] text-[#E6ECF5] hover:border-[#22D3EE] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation sheet */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-b border-[#1E2C42] bg-[#0B111C] px-5 py-4 space-y-1 shadow-xl"
          >
            {[
              { id: 'home' as RouteId, label: 'Home', hash: '#/' },
              ...siteConfig.navigation,
              ...siteConfig.secondaryNavigation,
            ].map((item) => {
              const isActive = activeRoute === item.id;
              return (
                <a
                  key={item.id}
                  href={item.hash}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.id);
                  }}
                  className={`flex items-center min-h-[44px] px-3 text-sm font-medium border-b border-[#1E2C42]/50 last:border-b-0 ${
                    isActive ? 'text-[#22D3EE]' : 'text-[#CBD5E1] hover:text-[#F0F4FA]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-[#1E2C42] bg-[#070B12] text-[#9FB0C8]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#1E2C42]/80">
            <div className="md:col-span-5 space-y-3">
              <p className="text-base font-semibold text-[#F0F4FA] tracking-tight">
                {profileData.name}
              </p>
              <p className="text-sm text-[#9FB0C8] leading-relaxed max-w-sm">
                {profileData.title}
              </p>
              <p className="text-xs font-mono text-[#7184A0]">
                {[profileData.affiliation, profileData.location].filter(Boolean).join(' · ')}
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-mono text-[#7184A0] mb-3">Archive Directory</p>
              <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
                {[
                  { id: 'home' as RouteId, label: 'Home', hash: '#/' },
                  ...siteConfig.navigation,
                  ...siteConfig.secondaryNavigation,
                ].map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.hash}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(item.id);
                      }}
                      className="text-[#9FB0C8] hover:text-[#22D3EE] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-mono text-[#7184A0]">Profiles &amp; Contact</p>
              <ul className="space-y-2 text-sm">
                {profileData.email && (
                  <li>
                    <a
                      href={`mailto:${profileData.email}`}
                      className="text-[#9FB0C8] hover:text-[#22D3EE] transition-colors break-all"
                    >
                      {profileData.email}
                    </a>
                  </li>
                )}
                {isConfiguredLink(profileData.websiteUrl) && (
                  <li>
                    <a
                      href={profileData.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#9FB0C8] hover:text-[#22D3EE] transition-colors"
                    >
                      Website
                    </a>
                  </li>
                )}
                {isConfiguredLink(profileData.githubUrl) && (
                  <li>
                    <a
                      href={profileData.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#9FB0C8] hover:text-[#22D3EE] transition-colors"
                    >
                      GitHub
                    </a>
                  </li>
                )}
                {isConfiguredLink(profileData.linkedinUrl) && (
                  <li>
                    <a
                      href={profileData.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#9FB0C8] hover:text-[#22D3EE] transition-colors"
                    >
                      LinkedIn
                    </a>
                  </li>
                )}
                {profileData.zenodoHandle && (
                  <li className="text-[#9FB0C8] text-xs font-mono pt-1">
                    Zenodo: {profileData.zenodoHandle}
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#7184A0]">
            <p>
              © {new Date().getFullYear()} {siteConfig.copyrightHolder}
            </p>
            <p>{siteConfig.footerNote}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
