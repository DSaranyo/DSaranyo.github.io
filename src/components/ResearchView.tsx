import { useState, useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { researchEntries, RESEARCH_CATEGORIES } from '../data/portfolio';
import type { ResearchEntry } from '../types/portfolio';
import { ModalDrawer } from './ModalDrawer';
import { isConfiguredLink } from '../utils/url';

export function ResearchView() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeEntry, setActiveEntry] = useState<ResearchEntry | null>(null);

  const categories = useMemo(() => {
    const unique = new Set<string>(RESEARCH_CATEGORIES);
    researchEntries.forEach((entry) => {
      if (entry.category) unique.add(entry.category);
    });
    return ['All', ...Array.from(unique)];
  }, []);

  const filteredEntries = useMemo(() => {
    if (selectedCategory === 'All') return researchEntries;
    return researchEntries.filter((entry) => entry.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div>
      <section className="bg-[#070B12] scientific-grid border-b border-[#1E2C42]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-5">
          <p className="text-xs font-mono text-[#22D3EE]">Research</p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F7FC] max-w-3xl">
            Research Overview &amp; Areas of Inquiry
          </h1>
          <p className="text-base text-[#9FB0C8] leading-relaxed max-w-2xl">
            Organized across five primary domains. Each entry explicitly states whether it is an
            area of inquiry, literature review, exploratory study, or active research draft so
            exploratory interests are never misrepresented as completed projects.
          </p>
        </div>
      </section>

      <section className="bg-[#0B111C] min-h-[55vh]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10">
          {/* Interactive category filter controls */}
          <div className="flex flex-wrap gap-2 pb-6 border-b border-[#1E2C42]" role="tablist" aria-label="Filter research by category">
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              const shortLabel =
                category === 'All'
                  ? 'All Domains'
                  : category === 'Quantum Computing and Quantum Information'
                  ? 'Quantum Information'
                  : category === 'Artificial Intelligence and AI Safety'
                  ? 'AI & AI Safety'
                  : category === 'Cybersecurity and Computer Science'
                  ? 'Cybersecurity & CS'
                  : category === 'Theoretical Computer Science'
                  ? 'Theoretical CS'
                  : category === 'Physics and Astrophysics'
                  ? 'Physics & Astrophysics'
                  : category;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#22D3EE] text-[#070B12] border-[#22D3EE]'
                      : 'bg-[#070B12] text-[#A3B3CA] border-[#1E2C42] hover:border-[#22D3EE]/60 hover:text-[#F0F4FA]'
                  }`}
                >
                  {shortLabel}
                </button>
              );
            })}
          </div>

          {filteredEntries.length === 0 ? (
            <div className="p-10 border border-[#1E2C42] bg-[#070B12] text-center space-y-2">
              <p className="text-base font-medium text-[#E6ECF5]">
                No entries in this category yet
              </p>
              <p className="text-sm text-[#8E9DB5]">
                Add research entries to src/content/research.json or edit them in Pages CMS.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#1E2C42] border-b border-[#1E2C42]">
              {filteredEntries.map((entry) => (
                <article
                  key={entry.id}
                  className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                >
                  <div className="lg:col-span-3 space-y-1.5 text-xs font-mono">
                    <p className="text-[#22D3EE]">{entry.status}</p>
                    {entry.date && <p className="text-[#8E9DB5] tabular-nums">{entry.date}</p>}
                    <p className="font-sans text-[#7C90AB] pt-1 leading-snug">
                      {entry.category}
                    </p>
                  </div>

                  <div className="lg:col-span-9 space-y-3">
                    <h2 className="text-xl font-serif font-semibold text-[#F0F4FA] leading-snug">
                      {entry.title}
                    </h2>
                    {entry.researchQuestion && (
                      <p className="text-sm text-[#CBD5E1] leading-relaxed">
                        <span className="font-medium text-[#9FB0C8]">Research Question: </span>
                        {entry.researchQuestion}
                      </p>
                    )}
                    <p className="text-sm text-[#9FB0C8] leading-relaxed max-w-3xl">
                      {entry.abstract}
                    </p>
                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                      <p className="text-xs text-[#7184A0]">
                        {entry.tags?.length ? entry.tags.join(' · ') : 'Structured Research Record'}
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveEntry(entry)}
                        className="text-xs font-medium text-[#22D3EE] hover:text-[#67E8F9] cursor-pointer whitespace-nowrap"
                      >
                        Read full record
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <ModalDrawer
        isOpen={Boolean(activeEntry)}
        onClose={() => setActiveEntry(null)}
        title={activeEntry?.title || ''}
        meta={
          activeEntry
            ? [activeEntry.category, activeEntry.status, activeEntry.date].filter(Boolean).join(' · ')
            : ''
        }
      >
        {activeEntry && (
          <>
            {activeEntry.researchQuestion && (
              <div className="space-y-1.5">
                <h4 className="text-xs font-mono text-[#22D3EE]">Research Question</h4>
                <p className="text-base font-serif text-[#F0F4FA] leading-relaxed">
                  {activeEntry.researchQuestion}
                </p>
              </div>
            )}
            <div className="space-y-1.5">
              <h4 className="text-xs font-mono text-[#9FB0C8]">Abstract / Summary</h4>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">
                {activeEntry.abstract}
              </p>
            </div>
            {activeEntry.methodology && (
              <div className="space-y-1.5">
                <h4 className="text-xs font-mono text-[#9FB0C8]">Methodology</h4>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  {activeEntry.methodology}
                </p>
              </div>
            )}
            {activeEntry.links && activeEntry.links.some((l) => isConfiguredLink(l.url)) && (
              <div className="space-y-2 pt-4 border-t border-[#1E2C42]">
                <h4 className="text-xs font-mono text-[#9FB0C8]">Relevant Links</h4>
                <ul className="space-y-2">
                  {activeEntry.links
                    .filter((l) => isConfiguredLink(l.url))
                    .map((link) => (
                      <li key={link.url}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm text-[#22D3EE] hover:underline"
                        >
                          {link.label}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
            )}
          </>
        )}
      </ModalDrawer>
    </div>
  );
}
