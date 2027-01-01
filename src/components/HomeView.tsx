import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import {
  profileData,
  siteConfig,
  researchEntries,
  projectEntries,
  experienceEntries,
  awardEntries,
  certificationEntries,
  publicationEntries,
  noteEntries,
} from '../data/portfolio';
import type { RouteId } from '../types/portfolio';
import { ScientificMotif } from './ScientificMotif';
import { SectionHeader } from './SectionHeader';
import { MediaFrame } from './MediaFrame';
import { formatDoiUrl, isConfiguredLink, isValidExternalUrl } from '../utils/url';

interface HomeViewProps {
  onNavigate: (route: RouteId) => void;
}

export function HomeView({ onNavigate }: HomeViewProps) {
  const hasTemplates =
    siteConfig.showTemplateNotice &&
    (researchEntries.some((i) => i.isTemplate) ||
      projectEntries.some((i) => i.isTemplate) ||
      publicationEntries.some((i) => i.isTemplate));

  const technicalAwards = awardEntries.filter(
    (a) => a.level !== 'Entrepreneurship' && a.level !== 'Extracurricular'
  );
  const entrepreneurshipAwards = awardEntries.filter(
    (a) => a.level === 'Entrepreneurship'
  );
  const extracurricularAwards = awardEntries.filter(
    (a) => a.level === 'Extracurricular'
  );
  const recognizedResearch = researchEntries.filter(
    (r) => r.status === 'Completed'
  );

  return (
    <div>
      {/* 0. Hero Band — Deep Midnight Navy with Portrait */}
      <section className="relative bg-[#070B12] scientific-grid border-b border-[#1E2C42]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left column: Researcher Identity, Bio, Links */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <p className="text-xs font-mono text-[#22D3EE] tracking-wide">
                  {[profileData.affiliation, profileData.location]
                    .filter(Boolean)
                    .join(' · ')}
                </p>

                <div className="space-y-2.5">
                  <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#F4F7FC]">
                    {profileData.name}
                  </h1>
                  <p className="text-lg sm:text-xl font-serif text-[#CBD5E1] leading-snug">
                    {profileData.title}
                  </p>
                  {profileData.researchPhilosophy && (
                    <p className="text-sm font-serif italic text-[#14B8A6]">
                      “{profileData.researchPhilosophy}”
                    </p>
                  )}
                </div>

                <p className="text-base text-[#A3B3CA] leading-[1.7] max-w-2xl">
                  {profileData.shortBio}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#/research"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('research');
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#22D3EE] text-[#070B12] hover:bg-[#38E1F8] transition-colors whitespace-nowrap shrink-0"
                  >
                    Explore Research
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#/projects"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('projects');
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-[#283A56] text-[#E6ECF5] hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors whitespace-nowrap shrink-0"
                  >
                    View Projects
                  </a>
                  <a
                    href="#/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('contact');
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-[#1E2C42] text-[#CBD5E1] hover:border-[#334866] hover:text-[#F0F4FA] transition-colors whitespace-nowrap shrink-0"
                  >
                    Contact &amp; Profiles
                  </a>
                </div>
              </div>

              {/* Clean unboxed social / external profile links */}
              <div className="pt-6 border-t border-[#1E2C42] flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#9FB0C8]">
                {profileData.email && (
                  <a
                    href={`mailto:${profileData.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#22D3EE] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{profileData.email}</span>
                  </a>
                )}
                {isValidExternalUrl(profileData.websiteUrl) && (
                  <a
                    href={profileData.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#22D3EE] transition-colors"
                  >
                    Website
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {isValidExternalUrl(profileData.githubUrl) && (
                  <a
                    href={profileData.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#22D3EE] transition-colors"
                  >
                    GitHub
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {isValidExternalUrl(profileData.linkedinUrl) && (
                  <a
                    href={profileData.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#22D3EE] transition-colors"
                  >
                    LinkedIn
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {profileData.zenodoHandle && (
                  <span className="font-mono text-xs text-[#8E9DB5]">
                    Zenodo: {profileData.zenodoHandle}
                  </span>
                )}
              </div>
            </div>

            {/* Right column: Portrait Photo Plate */}
            <div className="lg:col-span-5 flex flex-col">
              <figure className="flex flex-col h-full border border-[#1E2C42] bg-[#0B111C]">
                <div className="flex-1 p-3 pb-0">
                  <MediaFrame
                    src={profileData.portraitImage}
                    alt={profileData.portraitAlt || profileData.name}
                    fallbackTitle={profileData.name}
                    fallbackMeta="Portrait"
                    aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[300px]"
                    tone="dark"
                    imgClassName="object-cover object-top"
                  />
                </div>
                <figcaption className="px-4 py-3 flex items-center justify-between gap-3 text-xs text-[#8E9DB5]">
                  <span className="font-medium text-[#CBD5E1]">{profileData.name}</span>
                  <span className="font-mono text-[11px] truncate">
                    {profileData.location}
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Full-width archival summary strip */}
          <div className="mt-12 pt-8 border-t border-[#1E2C42] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              {
                label: 'Research Areas',
                value: String(researchEntries.length).padStart(2, '0'),
                route: 'research' as RouteId,
                note: 'Studies & inquiries',
              },
              {
                label: 'Leadership & Labs',
                value: String(experienceEntries.length).padStart(2, '0'),
                route: 'experience' as RouteId,
                note: 'Active roles',
              },
              {
                label: 'Projects',
                value: String(projectEntries.length).padStart(2, '0'),
                route: 'projects' as RouteId,
                note: 'Prototypes & systems',
              },
              {
                label: 'Achievements',
                value: String(awardEntries.length).padStart(2, '0'),
                route: 'awards' as RouteId,
                note: 'Awards & honors',
              },
              {
                label: 'Certifications',
                value: String(certificationEntries.length).padStart(2, '0'),
                route: 'certifications' as RouteId,
                note: 'Verified credentials',
              },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigate(item.route)}
                className="text-left group cursor-pointer"
              >
                <p className="text-2xl sm:text-3xl font-mono font-medium text-[#F0F4FA] tabular-nums group-hover:text-[#22D3EE] transition-colors">
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-medium text-[#CBD5E1]">{item.label}</p>
                <p className="text-xs text-[#7C90AB]">{item.note}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {hasTemplates && (
        <div className="bg-[#0B111C] border-b border-[#1E2C42]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#9FB0C8]">
            <p>{siteConfig.templateNoticeText}</p>
            <span className="font-mono text-[#7184A0] whitespace-nowrap shrink-0">
              src/content/*.json
            </span>
          </div>
        </div>
      )}

      {/* 1. Education, Focus & Academic Interests — Crisp Off-White Archival Band */}
      <section className="bg-[#F4F6F9] text-[#0E1726] paper-grid border-b border-[#DCE2EB]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-12">
          <SectionHeader
            index="01"
            title="Profile, Education & Academic Interests"
            description="Current academic foundation alongside core scientific and engineering focus areas."
            tone="light"
            action={
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0E7490] hover:text-[#083344] cursor-pointer whitespace-nowrap"
              >
                Full Profile
                <ArrowRight className="w-4 h-4" />
              </button>
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <h3 className="text-xs font-mono text-[#0E7490]">Education</h3>
                {profileData.academicBackground.map((edu, idx) => (
                  <div
                    key={`${edu.degree}-${idx}`}
                    className="p-5 border border-[#DCE2EB] bg-[#FFFFFF] space-y-1.5"
                  >
                    <p className="text-xs font-mono text-[#4A5A70]">{edu.period}</p>
                    <p className="text-base font-serif font-semibold text-[#0E1726]">
                      {edu.degree} — {edu.institution}
                    </p>
                    <p className="text-sm text-[#334155] leading-relaxed">{edu.focus}</p>
                  </div>
                ))}
              </div>

              {profileData.technicalInterests.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-mono text-[#0E7490]">Technical Focus</h3>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    {profileData.technicalInterests.join(' · ')}
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-xs font-mono text-[#0E7490]">Academic Interests</h3>
              <ul className="divide-y divide-[#DCE2EB] border-y border-[#DCE2EB]">
                {profileData.scientificInterests.map((item) => (
                  <li
                    key={item}
                    className="py-4 text-sm sm:text-[15px] text-[#1E2C42] leading-relaxed"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Research & Interactive Schematic — Deep Midnight Navy */}
      <section className="bg-[#070B12] border-b border-[#1E2C42]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-12">
          <SectionHeader
            index="02"
            title="Research & Areas of Inquiry"
            description="Completed research work and active inquiry areas across AI security, cybersecurity, quantum computing, and core scientific foundations."
            action={
              <button
                type="button"
                onClick={() => onNavigate('research')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#22D3EE] hover:text-[#67E8F9] cursor-pointer whitespace-nowrap"
              >
                Full Research View
                <ArrowRight className="w-4 h-4" />
              </button>
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 divide-y divide-[#1E2C42] border-y border-[#1E2C42]">
              {researchEntries.map((entry) => (
                <article key={entry.id} className="py-6 space-y-2">
                  <p className="text-xs font-mono text-[#8E9DB5] tabular-nums">
                    <span className="text-[#22D3EE]">{entry.status}</span>
                    {entry.date ? ` · ${entry.date}` : ''}
                    {` · ${entry.category}`}
                  </p>
                  <h3 className="text-lg font-serif font-semibold text-[#F0F4FA] leading-snug">
                    {entry.title}
                  </h3>
                  <p className="text-sm text-[#A3B3CA] leading-relaxed">
                    {entry.abstract}
                  </p>
                  {entry.tags && entry.tags.length > 0 && (
                    <p className="text-xs text-[#7184A0] pt-1">
                      {entry.tags.join(' · ')}
                    </p>
                  )}
                </article>
              ))}
            </div>

            <div className="lg:col-span-5">
              <ScientificMotif caption={siteConfig.heroFigureCaption} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Experience, Research, Ventures & Leadership — Charcoal Navy */}
      <section className="bg-[#0B111C] border-b border-[#1E2C42]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-10">
          <SectionHeader
            index="03"
            title="Research, Ventures & Leadership"
            description="Independent research laboratories, engineering initiatives, and student leadership positions."
            action={
              <button
                type="button"
                onClick={() => onNavigate('experience')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#22D3EE] hover:text-[#67E8F9] cursor-pointer whitespace-nowrap"
              >
                Experience Timeline
                <ArrowRight className="w-4 h-4" />
              </button>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experienceEntries.map((item) => (
              <article
                key={item.id}
                className="p-6 border border-[#1E2C42] bg-[#070B12] flex flex-col gap-3"
              >
                <p className="text-xs font-mono text-[#14B8A6] tabular-nums">
                  {[
                    [item.startDate, item.endDate].filter(Boolean).join(' — '),
                    item.location,
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
                <div>
                  <h3 className="text-lg font-semibold text-[#F0F4FA]">
                    {item.position}
                  </h3>
                  <p className="text-sm font-medium text-[#CBD5E1]">
                    {item.organization}
                  </p>
                </div>
                <p className="text-sm text-[#9FB0C8] leading-relaxed">
                  {item.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Key Engineering Projects — Deep Midnight Navy */}
      <section className="bg-[#070B12] border-b border-[#1E2C42]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-10">
          <SectionHeader
            index="04"
            title="Key Projects"
            description="Applied AI, healthcare, rural innovation, and environmental monitoring systems."
            action={
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#22D3EE] hover:text-[#67E8F9] cursor-pointer whitespace-nowrap"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" />
              </button>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projectEntries.map((project) => (
              <article
                key={project.id}
                className="flex flex-col border border-[#1E2C42] bg-[#0B111C] hover:border-[#2C4261] transition-colors"
              >
                <div className="p-4 pb-0">
                  <MediaFrame
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    fallbackTitle={project.title}
                    fallbackMeta={project.status}
                    aspectClass="aspect-[16/10]"
                    tone="dark"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col gap-3">
                  <p className="text-xs font-mono text-[#8E9DB5] tabular-nums">
                    {[project.status, project.date].filter(Boolean).join(' · ')}
                  </p>
                  <h3 className="text-base font-semibold text-[#F0F4FA] leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#9FB0C8] leading-relaxed">
                    {project.summary}
                  </p>
                  {project.results && (
                    <p className="text-xs text-[#CBD5E1] leading-relaxed pt-2 mt-auto border-t border-[#1E2C42]">
                      {project.results}
                    </p>
                  )}
                  {project.technologies.length > 0 && (
                    <p className="text-xs font-mono text-[#14B8A6]">
                      {project.technologies.join(' · ')}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Key Publications & Research Communication — Crisp Off-White Archival Band */}
      <section className="bg-[#F4F6F9] text-[#0E1726] border-b border-[#DCE2EB]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-10">
          <SectionHeader
            index="05"
            title="Publications & Research Record"
            description="Formal manuscripts, preprints, and recognized independent research."
            tone="light"
            action={
              <button
                type="button"
                onClick={() => onNavigate('publications')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0E7490] hover:text-[#083344] cursor-pointer whitespace-nowrap"
              >
                Publications Archive
                <ArrowRight className="w-4 h-4" />
              </button>
            }
          />

          {publicationEntries.length > 0 ? (
            <div className="divide-y divide-[#DCE2EB] border-b border-[#DCE2EB]">
              {publicationEntries.map((pub) => {
                const doiUrl = formatDoiUrl(pub.doi);
                const extUrl = isConfiguredLink(pub.url) ? pub.url : doiUrl;
                return (
                  <article
                    key={pub.id}
                    className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4"
                  >
                    <div className="lg:col-span-3 text-xs font-mono text-[#4A5A70] space-y-1">
                      <p className="text-[#0E7490] font-medium">{pub.status}</p>
                      <p className="tabular-nums">{pub.date}</p>
                    </div>
                    <div className="lg:col-span-9 space-y-2">
                      <h3 className="text-lg font-serif font-semibold text-[#0E1726]">
                        {pub.title}
                      </h3>
                      <p className="text-sm text-[#2C3B50]">
                        {pub.authors.join(', ')}
                      </p>
                      <p className="text-sm italic font-serif text-[#4A5A70]">
                        {pub.venue}
                        {pub.doi ? ` · DOI: ${pub.doi}` : ''}
                      </p>
                      <p className="text-sm text-[#4A5A70] leading-relaxed">
                        {pub.abstract}
                      </p>
                      {extUrl && (
                        <a
                          href={extUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#0E7490] hover:underline"
                        >
                          External Link
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="space-y-6">
              {recognizedResearch.map((entry) => (
                <article
                  key={entry.id}
                  className="p-6 border border-[#DCE2EB] bg-[#FFFFFF] grid grid-cols-1 lg:grid-cols-12 gap-4"
                >
                  <div className="lg:col-span-3 text-xs font-mono text-[#4A5A70] space-y-1">
                    <p className="text-[#0E7490] font-medium">Recognized Research</p>
                    {entry.date && <p className="tabular-nums">{entry.date}</p>}
                  </div>
                  <div className="lg:col-span-9 space-y-2">
                    <h3 className="text-xl font-serif font-semibold text-[#0E1726] leading-snug">
                      {entry.title}
                    </h3>
                    <p className="text-sm text-[#334155] leading-relaxed">
                      {entry.abstract}
                    </p>
                  </div>
                </article>
              ))}

              <div className="p-5 border border-[#DCE2EB] bg-[#EEF2F7]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#4A5A70]">
                <p>
                  No peer-reviewed journal papers or DOIs are currently listed in{' '}
                  <span className="font-mono text-xs text-[#1E2C42]">
                    src/content/publications.json
                  </span>
                  . Add verified manuscripts anytime via Pages CMS.
                </p>
                {profileData.zenodoHandle && (
                  <span className="font-mono text-xs text-[#0E7490] whitespace-nowrap shrink-0">
                    Zenodo: {profileData.zenodoHandle}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. Technical, Entrepreneurship & Extracurricular Achievements — Charcoal Navy */}
      <section className="bg-[#0B111C] border-b border-[#1E2C42]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-12">
          <SectionHeader
            index="06"
            title="Awards, Recognitions & Achievements"
            description="Technical honors, entrepreneurship competition milestones, and extracurricular accomplishments."
            action={
              <button
                type="button"
                onClick={() => onNavigate('awards')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#22D3EE] hover:text-[#67E8F9] cursor-pointer whitespace-nowrap"
              >
                Full Awards Ledger
                <ArrowRight className="w-4 h-4" />
              </button>
            }
          />

          <div className="space-y-12">
            {/* Technical Achievements */}
            {technicalAwards.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xs font-mono text-[#22D3EE]">
                  Technical Achievements &amp; Recognitions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {technicalAwards.map((award) => (
                    <article
                      key={award.id}
                      className="p-5 border border-[#1E2C42] bg-[#070B12] space-y-2"
                    >
                      <p className="text-xs font-mono text-[#14B8A6] tabular-nums">
                        {[award.date, award.level].filter(Boolean).join(' · ')}
                      </p>
                      <h4 className="text-base font-medium text-[#F0F4FA]">
                        {award.title}
                      </h4>
                      <p className="text-sm text-[#CBD5E1]">
                        {[award.organization, award.event].filter(Boolean).join(' · ')}
                      </p>
                      {award.description && (
                        <p className="text-sm text-[#8E9DB5] leading-relaxed">
                          {award.description}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* Entrepreneurship & Extracurricular side-by-side */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {entrepreneurshipAwards.length > 0 && (
                <div className="lg:col-span-5 space-y-4">
                  <h3 className="text-xs font-mono text-[#22D3EE]">
                    Entrepreneurship Competitions &amp; Recognition
                  </h3>
                  <ul className="divide-y divide-[#1E2C42] border-y border-[#1E2C42]">
                    {entrepreneurshipAwards.map((award) => (
                      <li key={award.id} className="py-3.5 space-y-0.5">
                        <p className="text-sm font-medium text-[#F0F4FA]">
                          {award.organization}: {award.title}
                        </p>
                        {award.date && (
                          <p className="text-xs font-mono text-[#8E9DB5] tabular-nums">
                            {award.date}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {extracurricularAwards.length > 0 && (
                <div className="lg:col-span-7 space-y-4">
                  <h3 className="text-xs font-mono text-[#22D3EE]">
                    Extracurricular Achievements
                  </h3>
                  <ul className="divide-y divide-[#1E2C42] border-y border-[#1E2C42]">
                    {extracurricularAwards.map((award) => (
                      <li key={award.id} className="py-4 space-y-1">
                        <p className="text-sm font-medium text-[#F0F4FA]">
                          {award.title}
                        </p>
                        {award.description && (
                          <p className="text-sm text-[#9FB0C8] leading-relaxed">
                            {award.description}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Certifications & Credentials — Deep Midnight Navy */}
      <section className="bg-[#070B12] border-b border-[#1E2C42]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-10">
          <SectionHeader
            index="07"
            title="Certifications & Credentials"
            description="Cybersecurity, AI, generative AI engineering, and entrepreneurship credentials."
            action={
              <button
                type="button"
                onClick={() => onNavigate('certifications')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#22D3EE] hover:text-[#67E8F9] cursor-pointer whitespace-nowrap"
              >
                View Credentials
                <ArrowRight className="w-4 h-4" />
              </button>
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificationEntries.map((cert) => (
              <article
                key={cert.id}
                className="p-5 border border-[#1E2C42] bg-[#0B111C] flex flex-col gap-2"
              >
                <p className="text-xs font-mono text-[#14B8A6] tabular-nums">
                  {[cert.organization, cert.completionDate].filter(Boolean).join(' · ')}
                </p>
                <h3 className="text-base font-medium text-[#F0F4FA] leading-snug">
                  {cert.name}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Notes, Profiles & Archive Index — Crisp Off-White Band */}
      <section className="bg-[#F4F6F9] text-[#0E1726]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <SectionHeader
              index="08"
              title="Notes & Learning"
              description="Informal scientific notes and study logs kept distinct from formal publications."
              tone="light"
              action={
                <button
                  type="button"
                  onClick={() => onNavigate('notes')}
                  className="text-sm font-medium text-[#0E7490] hover:text-[#083344] cursor-pointer whitespace-nowrap"
                >
                  Open Notes
                </button>
              }
            />
            {noteEntries.length === 0 ? (
              <p className="text-sm text-[#4A5A70] leading-relaxed">
                No study notes have been added yet. Add course notes, research observations, or
                technical articles in{' '}
                <span className="font-mono text-xs text-[#1E2C42]">src/content/notes.json</span>.
              </p>
            ) : (
              <ul className="divide-y divide-[#DCE2EB] border-b border-[#DCE2EB]">
                {noteEntries.slice(0, 4).map((note) => (
                  <li key={note.id} className="py-4 space-y-1">
                    <p className="text-xs font-mono text-[#0E7490]">
                      {[note.noteType, note.date].filter(Boolean).join(' · ')}
                    </p>
                    <p className="text-base font-serif font-semibold text-[#0E1726]">
                      {note.title}
                    </p>
                    <p className="text-sm text-[#4A5A70]">{note.summary}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <SectionHeader
              index="09"
              title="Dossier & Links"
              description="Navigate directly to any dedicated section or external profile."
              tone="light"
            />
            <ul className="divide-y divide-[#DCE2EB] border-b border-[#DCE2EB]">
              {[
                { label: 'About & Biography', route: 'about' as RouteId },
                { label: 'Research Overview', route: 'research' as RouteId },
                { label: 'Publications Archive', route: 'publications' as RouteId },
                { label: 'Engineering Projects', route: 'projects' as RouteId },
                { label: 'Experience Timeline', route: 'experience' as RouteId },
                { label: 'Awards & Achievements', route: 'awards' as RouteId },
                { label: 'Certifications', route: 'certifications' as RouteId },
                { label: 'Contact & External Profiles', route: 'contact' as RouteId },
              ].map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="w-full py-3 flex items-center justify-between gap-4 text-left group cursor-pointer"
                  >
                    <span className="text-sm font-medium text-[#1E2C42] group-hover:text-[#0E7490] transition-colors">
                      {link.label}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#0E7490] shrink-0 transition-colors" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
