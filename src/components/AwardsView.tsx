import { ArrowUpRight } from 'lucide-react';
import { awardEntries } from '../data/portfolio';
import { isConfiguredLink } from '../utils/url';

export function AwardsView() {
  return (
    <div>
      <section className="bg-[#070B12] scientific-grid border-b border-[#1E2C42]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-5">
          <p className="text-xs font-mono text-[#22D3EE]">Awards &amp; Achievements</p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F7FC] max-w-3xl">
            Honors, Distinctions &amp; Recognitions
          </h1>
          <p className="text-base text-[#9FB0C8] leading-relaxed max-w-2xl">
            Structured ledger of verified academic awards, competitions, fellowships, and
            program recognitions with supporting documentation links.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F6F9] text-[#0E1726] min-h-[55vh]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          {awardEntries.length === 0 ? (
            <div className="p-10 border border-[#DCE2EB] bg-[#FFFFFF] text-center space-y-2">
              <p className="text-base font-medium text-[#0E1726]">
                No awards listed yet
              </p>
              <p className="text-sm text-[#4A5A70]">
                Add verified achievements to src/content/awards.json or via Pages CMS.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#DCE2EB] border-y border-[#DCE2EB]">
              {awardEntries.map((award) => (
                <article
                  key={award.id}
                  className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-5"
                >
                  <div className="lg:col-span-3 space-y-1 text-xs font-mono text-[#4A5A70]">
                    {award.date && (
                      <p className="text-[#0E7490] font-medium tabular-nums">{award.date}</p>
                    )}
                    {award.level && <p className="font-sans text-[#4A5A70]">{award.level}</p>}
                  </div>
                  <div className="lg:col-span-9 space-y-2.5">
                    <h2 className="text-xl font-serif font-semibold text-[#0E1726]">
                      {award.title}
                    </h2>
                    {(award.organization || award.event) && (
                      <p className="text-sm font-medium text-[#2C3B50]">
                        {[award.organization, award.event].filter(Boolean).join(' · ')}
                      </p>
                    )}
                    {award.description && (
                      <p className="text-sm text-[#4A5A70] leading-relaxed max-w-3xl">
                        {award.description}
                      </p>
                    )}
                    {isConfiguredLink(award.evidenceUrl) && (
                      <div className="pt-1">
                        <a
                          href={award.evidenceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#0E7490] hover:text-[#083344]"
                        >
                          Supporting Evidence
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
