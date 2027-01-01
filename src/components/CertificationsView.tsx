import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { certificationEntries } from '../data/portfolio';
import type { CertificationEntry } from '../types/portfolio';
import { MediaFrame } from './MediaFrame';
import { ModalDrawer } from './ModalDrawer';
import { isConfiguredLink } from '../utils/url';

export function CertificationsView() {
  const [selectedCert, setSelectedCert] = useState<CertificationEntry | null>(null);

  return (
    <div>
      <section className="bg-[#070B12] scientific-grid border-b border-[#1E2C42]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-5">
          <p className="text-xs font-mono text-[#22D3EE]">Certifications</p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F7FC] max-w-3xl">
            Verified Courses &amp; Credentials
          </h1>
          <p className="text-base text-[#9FB0C8] leading-relaxed max-w-2xl">
            Completed certifications, specialized coursework, and technical credentials with
            verification links and certificate scans stored in public/uploads/.
          </p>
        </div>
      </section>

      <section className="bg-[#0B111C] min-h-[55vh]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          {certificationEntries.length === 0 ? (
            <div className="p-10 border border-[#1E2C42] bg-[#070B12] text-center space-y-2">
              <p className="text-base font-medium text-[#E6ECF5]">
                No certifications added yet
              </p>
              <p className="text-sm text-[#8E9DB5]">
                Add entries in src/content/certifications.json or through Pages CMS.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certificationEntries.map((cert) => (
                <article
                  key={cert.id}
                  className="flex flex-col border border-[#1E2C42] bg-[#070B12]"
                >
                  <div className="p-4 pb-0">
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="w-full text-left cursor-pointer"
                      aria-label={`Preview ${cert.name}`}
                    >
                      <MediaFrame
                        src={cert.image}
                        alt={cert.imageAlt || cert.name}
                        fallbackTitle={cert.name}
                        fallbackMeta="Certificate image"
                        aspectClass="aspect-[4/3]"
                      />
                    </button>
                  </div>
                  <div className="p-5 flex-1 flex flex-col gap-2.5">
                    {cert.completionDate && (
                      <p className="text-xs font-mono text-[#14B8A6] tabular-nums">
                        {cert.completionDate}
                      </p>
                    )}
                    <h2 className="text-base font-semibold text-[#F0F4FA] leading-snug">
                      {cert.name}
                    </h2>
                    <p className="text-sm text-[#9FB0C8]">{cert.organization}</p>
                    {cert.description && (
                      <p className="text-xs text-[#7C90AB] leading-relaxed flex-1 pt-1">
                        {cert.description}
                      </p>
                    )}
                    <div className="pt-3 border-t border-[#1E2C42] flex items-center justify-between gap-3 text-xs font-medium">
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="text-[#22D3EE] hover:text-[#67E8F9] cursor-pointer"
                      >
                        Inspect credential
                      </button>
                      {isConfiguredLink(cert.credentialUrl) && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#CBD5E1] hover:text-[#22D3EE]"
                        >
                          Verify
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <ModalDrawer
        isOpen={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
        title={selectedCert?.name || ''}
        meta={
          selectedCert
            ? [selectedCert.organization, selectedCert.completionDate].filter(Boolean).join(' · ')
            : ''
        }
      >
        {selectedCert && (
          <>
            <MediaFrame
              src={selectedCert.image}
              alt={selectedCert.imageAlt || selectedCert.name}
              fallbackTitle={selectedCert.name}
              fallbackMeta="Certificate image placeholder"
              aspectClass="aspect-[4/3]"
            />
            {selectedCert.description && (
              <p className="text-sm text-[#CBD5E1] leading-relaxed">
                {selectedCert.description}
              </p>
            )}
            {selectedCert.credentialId && (
              <p className="text-xs font-mono text-[#9FB0C8]">
                Credential ID: {selectedCert.credentialId}
              </p>
            )}
            {isConfiguredLink(selectedCert.credentialUrl) && (
              <a
                href={selectedCert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#22D3EE] text-[#070B12] hover:bg-[#38E1F8]"
              >
                Open Credential Verification
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </>
        )}
      </ModalDrawer>
    </div>
  );
}
