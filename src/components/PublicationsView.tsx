import { useState, useMemo } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { publicationEntries, PUBLICATION_STATUSES } from '../data/portfolio';
import type { PublicationEntry } from '../types/portfolio';
import { ModalDrawer } from './ModalDrawer';
import { formatDoiUrl, isConfiguredLink } from '../utils/url';

export function PublicationsView() {
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [activePaper, setActivePaper] = useState<PublicationEntry | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPublications = useMemo(() => {
    if (statusFilter === 'All') return publicationEntries;
    return publicationEntries.filter((pub) => pub.status === statusFilter);
  }, [statusFilter]);

  const handleCopyBibtex = async (pub: PublicationEntry) => {
    if (!pub.bibtex) return;
    try {
      await navigator.clipboard.writeText(pub.bibtex);
      setCopiedId(pub.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div>
      <section className="bg-[#070B12] scientific-grid border-b border-[#1E2C42]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-5">
          <p className="text-xs font-mono text-[#22D3EE]">Publications</p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F7FC] max-w-3xl">
            Publications &amp; Manuscripts Archive
          </h1>
          <p className="text-base text-[#9FB0C8] leading-relaxed max-w-2xl">
            Formal listing supporting published papers, preprints, manuscripts under review,
            and works in progress. No unverified papers, authors, venues, or DOI numbers are
            ever fabricated in this archive.
          </p>
        </div>
      </section>

      {/* Crisp Off-White Academic Journal Archive Band */}
      <section className="bg-[#F4F6F9] text-[#0E1726] min-h-[55vh]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10">
          <div className="flex flex-wrap gap-2 pb-6 border-b border-[#DCE2EB]" role="tablist" aria-label="Filter publications by status">
            {['All', ...PUBLICATION_STATUSES].map((status) => {
              const isActive = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setStatusFilter(status)}
                  className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#0E1726] text-[#FFFFFF] border-[#0E1726]'
                      : 'bg-[#FFFFFF] text-[#4A5A70] border-[#DCE2EB] hover:border-[#0E7490] hover:text-[#0E1726]'
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>

          {filteredPublications.length === 0 ? (
            <div className="p-10 border border-[#DCE2EB] bg-[#FFFFFF] text-center space-y-2">
              <p className="text-base font-medium text-[#0E1726]">
                No entries with status “{statusFilter}”
              </p>
              <p className="text-sm text-[#4A5A70]">
                Add verified manuscripts to src/content/publications.json or update them via Pages CMS.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#DCE2EB] border-b border-[#DCE2EB]">
              {filteredPublications.map((pub) => {
                const doiUrl = formatDoiUrl(pub.doi);
                const extUrl = isConfiguredLink(pub.url) ? pub.url : doiUrl;
                return (
                  <article
                    key={pub.id}
                    className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-5"
                  >
                    <div className="lg:col-span-3 space-y-1 text-xs font-mono text-[#4A5A70]">
                      <p className="text-[#0E7490] font-medium">{pub.status}</p>
                      <p className="tabular-nums">{pub.date}</p>
                      {pub.isTemplate && (
                        <p className="text-[#64748B] font-sans pt-1">Template record</p>
                      )}
                    </div>

                    <div className="lg:col-span-9 space-y-3">
                      <h2 className="text-xl font-serif font-semibold text-[#0E1726] leading-snug">
                        {pub.title}
                      </h2>
                      <p className="text-sm text-[#2C3B50]">
                        {pub.authors.join(', ')}
                      </p>
                      <p className="text-sm italic font-serif text-[#4A5A70]">
                        {pub.venue}
                        {pub.doi ? ` · DOI: ${pub.doi}` : ''}
                      </p>
                      <p className="text-sm text-[#4A5A70] leading-relaxed max-w-3xl">
                        {pub.abstract}
                      </p>

                      <div className="pt-2 flex flex-wrap items-center gap-5 text-xs font-medium">
                        <button
                          type="button"
                          onClick={() => setActivePaper(pub)}
                          className="text-[#0E7490] hover:text-[#083344] cursor-pointer"
                        >
                          Abstract &amp; BibTeX
                        </button>
                        {extUrl && (
                          <a
                            href={extUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#0E1726] hover:text-[#0E7490]"
                          >
                            External Link
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {pub.bibtex && (
                          <button
                            type="button"
                            onClick={() => handleCopyBibtex(pub)}
                            className="inline-flex items-center gap-1.5 text-[#4A5A70] hover:text-[#0E1726] cursor-pointer"
                          >
                            {copiedId === pub.id ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#0F766E]" />
                                Copied BibTeX
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                Copy BibTeX
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <ModalDrawer
        isOpen={Boolean(activePaper)}
        onClose={() => setActivePaper(null)}
        title={activePaper?.title || ''}
        meta={activePaper ? `${activePaper.status} · ${activePaper.date}` : ''}
        tone="light"
      >
        {activePaper && (
          <>
            <div className="space-y-1">
              <h4 className="text-xs font-mono text-[#0E7490]">Authors</h4>
              <p className="text-sm text-[#0E1726]">{activePaper.authors.join(', ')}</p>
            </div>
            <div className="space-y-1">
              <h4 className="text-xs font-mono text-[#0E7490]">Venue</h4>
              <p className="text-sm font-serif italic text-[#334155]">
                {activePaper.venue}
              </p>
            </div>
            <div className="space-y-1.5">
              <h4 className="text-xs font-mono text-[#0E7490]">Abstract</h4>
              <p className="text-sm text-[#334155] leading-relaxed">
                {activePaper.abstract}
              </p>
            </div>
            {activePaper.bibtex && (
              <div className="space-y-2 pt-3 border-t border-[#DCE2EB]">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-mono text-[#0E7490]">BibTeX Citation</h4>
                  <button
                    type="button"
                    onClick={() => handleCopyBibtex(activePaper)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0E7490] hover:text-[#083344] cursor-pointer"
                  >
                    {copiedId === activePaper.id ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <pre className="p-4 bg-[#F4F6F9] border border-[#DCE2EB] text-xs font-mono text-[#1E2C42] overflow-x-auto leading-relaxed">
                  {activePaper.bibtex}
                </pre>
              </div>
            )}
          </>
        )}
      </ModalDrawer>
    </div>
  );
}
