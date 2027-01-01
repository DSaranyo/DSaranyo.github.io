import { ArrowUpRight } from 'lucide-react';
import { experienceEntries } from '../data/portfolio';
import { isConfiguredLink } from '../utils/url';

export function ExperienceView() {
  return (
    <div>
      <section className="bg-[#070B12] scientific-grid border-b border-[#1E2C42]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-5">
          <p className="text-xs font-mono text-[#22D3EE]">Experience</p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F7FC] max-w-3xl">
            Research &amp; Engineering Timeline
          </h1>
          <p className="text-base text-[#9FB0C8] leading-relaxed max-w-2xl">
            Chronological record of research assistantships, engineering roles, laboratory
            appointments, and collaborative technical contributions.
          </p>
        </div>
      </section>

      <section className="bg-[#0B111C] min-h-[55vh]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          {experienceEntries.length === 0 ? (
            <div className="p-10 border border-[#1E2C42] bg-[#070B12] text-center space-y-2">
              <p className="text-base font-medium text-[#E6ECF5]">
                No experience entries listed yet
              </p>
              <p className="text-sm text-[#8E9DB5]">
                Add timeline entries in src/content/experience.json or via Pages CMS.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#1E2C42] border-y border-[#1E2C42]">
              {experienceEntries.map((item) => (
                <article
                  key={item.id}
                  className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6"
                >
                  <div className="lg:col-span-3 space-y-1 text-xs font-mono">
                    <p className="text-[#22D3EE] tabular-nums">
                      {[item.startDate, item.endDate].filter(Boolean).join(' — ')}
                    </p>
                    {item.location && <p className="text-[#8E9DB5]">{item.location}</p>}
                  </div>

                  <div className="lg:col-span-9 space-y-4">
                    <div className="space-y-1">
                      <h2 className="text-xl font-semibold text-[#F0F4FA]">
                        {item.position}
                      </h2>
                      <p className="text-sm font-medium text-[#CBD5E1]">
                        {item.organization}
                      </p>
                    </div>

                    <p className="text-sm text-[#9FB0C8] leading-relaxed max-w-3xl">
                      {item.summary}
                    </p>

                    {item.responsibilities?.length > 0 && (
                      <div className="space-y-2">
                        <h3 className="text-xs font-mono text-[#7C90AB]">Responsibilities</h3>
                        <ul className="space-y-1.5 text-sm text-[#CBD5E1] list-disc list-inside leading-relaxed">
                          {item.responsibilities.map((res, idx) => (
                            <li key={idx}>{res}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {item.contributions?.length > 0 && (
                      <div className="space-y-2">
                        <h3 className="text-xs font-mono text-[#14B8A6]">Contributions</h3>
                        <ul className="space-y-1.5 text-sm text-[#CBD5E1] list-disc list-inside leading-relaxed">
                          {item.contributions.map((contrib, idx) => (
                            <li key={idx}>{contrib}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {item.links && item.links.some((l) => isConfiguredLink(l.url)) && (
                      <div className="pt-2 flex flex-wrap gap-4">
                        {item.links
                          .filter((l) => isConfiguredLink(l.url))
                          .map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#22D3EE] hover:underline"
                            >
                              {link.label}
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          ))}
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
