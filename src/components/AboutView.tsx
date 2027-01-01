import { ArrowRight } from 'lucide-react';
import { profileData } from '../data/portfolio';
import type { RouteId } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';
import { MediaFrame } from './MediaFrame';

interface AboutViewProps {
  onNavigate: (route: RouteId) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div>
      <section className="bg-[#070B12] scientific-grid border-b border-[#1E2C42]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <p className="text-xs font-mono text-[#22D3EE] mb-3">About</p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F7FC] max-w-3xl">
            Academic Background &amp; Research Philosophy
          </h1>
          <p className="mt-4 text-base text-[#9FB0C8] leading-relaxed max-w-2xl">
            {profileData.title} · {profileData.affiliation}
          </p>
        </div>
      </section>

      <section className="bg-[#F4F6F9] text-[#0E1726] border-b border-[#DCE2EB]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-5">
            <MediaFrame
              src={profileData.portraitImage}
              alt={profileData.portraitAlt || profileData.name}
              fallbackTitle={profileData.name}
              fallbackMeta="Portrait not provided"
              aspectClass="aspect-[4/3]"
              tone="light"
              imgClassName="object-cover object-top"
            />
            <div className="text-sm text-[#4A5A70] space-y-1.5 pt-2 border-t border-[#DCE2EB]">
              <p className="font-semibold text-[#0E1726]">{profileData.name}</p>
              {profileData.affiliation && <p>{profileData.affiliation}</p>}
              {profileData.location && <p className="font-mono text-xs">{profileData.location}</p>}
            </div>
          </div>

          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-4">
              <SectionHeader index="01" title="Biography" tone="light" />
              <p className="text-base font-serif text-[#1E2C42] leading-[1.8]">
                {profileData.shortBio}
              </p>
              {profileData.extendedBio.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base font-serif text-[#334155] leading-[1.8]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="space-y-4">
              <SectionHeader index="02" title="Research Philosophy" tone="light" />
              <blockquote className="py-5 px-6 border border-[#DCE2EB] bg-[#FFFFFF] font-serif text-base sm:text-lg text-[#0E1726] leading-relaxed italic">
                “{profileData.researchPhilosophy}”
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0B111C] border-b border-[#1E2C42]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-5">
              <SectionHeader index="03" title="Scientific Interests" />
              <ul className="divide-y divide-[#1E2C42]">
                {profileData.scientificInterests.map((item) => (
                  <li key={item} className="py-3.5 text-sm text-[#CBD5E1] leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <SectionHeader index="04" title="Technical Interests" />
              <ul className="divide-y divide-[#1E2C42]">
                {profileData.technicalInterests.map((item) => (
                  <li key={item} className="py-3.5 text-sm text-[#CBD5E1] leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <SectionHeader
              index="05"
              title="Academic Background"
              description="Formal education and foundational coursework."
            />
            {profileData.academicBackground.length === 0 ? (
              <p className="text-sm text-[#9FB0C8]">
                No academic records configured in src/content/profile.json.
              </p>
            ) : (
              <div className="divide-y divide-[#1E2C42] border-b border-[#1E2C42]">
                {profileData.academicBackground.map((edu, idx) => (
                  <div
                    key={`${edu.degree}-${idx}`}
                    className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4"
                  >
                    <p className="md:col-span-3 font-mono text-xs text-[#22D3EE] tabular-nums">
                      {edu.period}
                    </p>
                    <div className="md:col-span-9 space-y-1.5">
                      <h3 className="text-lg font-medium text-[#F0F4FA]">{edu.degree}</h3>
                      <p className="text-sm text-[#CBD5E1]">{edu.institution}</p>
                      <p className="text-sm text-[#9FB0C8]">{edu.focus}</p>
                      {edu.notes && (
                        <p className="text-xs text-[#7184A0] pt-1">{edu.notes}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {profileData.currentLearning.length > 0 && (
            <div className="space-y-6">
              <SectionHeader
                index="06"
                title="Current Learning & Exploration"
                description="Ongoing reading lists, textbooks, and foundational topics currently in study."
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {profileData.currentLearning.map((item) => (
                  <div
                    key={item.topic}
                    className="p-5 border border-[#1E2C42] bg-[#070B12] space-y-2.5"
                  >
                    <p className="text-xs font-mono text-[#14B8A6]">{item.status}</p>
                    <h3 className="text-sm font-medium text-[#F0F4FA] leading-snug">
                      {item.topic}
                    </h3>
                    <p className="text-xs text-[#8E9DB5] leading-relaxed">{item.context}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 flex flex-wrap items-center gap-6 border-t border-[#1E2C42]">
            {(
              [
                { label: 'View Experience Timeline', route: 'experience' as RouteId },
                { label: 'View Awards & Achievements', route: 'awards' as RouteId },
                { label: 'View Certifications', route: 'certifications' as RouteId },
              ] as const
            ).map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#22D3EE] hover:text-[#67E8F9] cursor-pointer"
              >
                {item.label}
                <ArrowRight className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
