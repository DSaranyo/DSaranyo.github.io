import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { profileData } from '../data/portfolio';
import { isValidExternalUrl } from '../utils/url';

export function ContactView() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    if (!profileData.email) return;
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div>
      <section className="bg-[#070B12] scientific-grid border-b border-[#1E2C42]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-5">
          <p className="text-xs font-mono text-[#22D3EE]">Contact</p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F7FC] max-w-3xl">
            Academic &amp; Technical Correspondence
          </h1>
          {profileData.contactNote && (
            <p className="text-base text-[#9FB0C8] leading-relaxed max-w-2xl">
              {profileData.contactNote}
            </p>
          )}
        </div>
      </section>

      <section className="bg-[#0B111C] min-h-[55vh]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="p-6 sm:p-8 border border-[#1E2C42] bg-[#070B12] space-y-5">
              <p className="text-xs font-mono text-[#22D3EE]">Direct Email</p>
              {profileData.email ? (
                <>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <a
                      href={`mailto:${profileData.email}`}
                      className="text-xl sm:text-2xl font-mono text-[#F0F4FA] hover:text-[#22D3EE] transition-colors break-all"
                    >
                      {profileData.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium border border-[#283A56] text-[#E6ECF5] hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#14B8A6]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy Address
                        </>
                      )}
                    </button>
                  </div>
                  <div className="pt-2">
                    <a
                      href={`mailto:${profileData.email}?subject=Research%20Inquiry`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#22D3EE] text-[#070B12] hover:bg-[#38E1F8] transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      Compose Email
                    </a>
                  </div>
                </>
              ) : (
                <p className="text-sm text-[#8E9DB5] leading-relaxed">
                  No email address was listed in the attached CV. Add your preferred public
                  email address in <span className="font-mono text-[#CBD5E1]">src/content/profile.json</span> or via Pages CMS when ready.
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-sm font-mono text-[#9FB0C8] pb-3 border-b border-[#1E2C42]">
              Profiles &amp; Links
            </h2>
            <ul className="divide-y divide-[#1E2C42] border-b border-[#1E2C42]">
              {profileData.websiteUrl && (
                <li className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#F0F4FA]">Website</p>
                    <p className="text-xs font-mono text-[#7C90AB] break-all">
                      {profileData.websiteUrl}
                    </p>
                  </div>
                  {isValidExternalUrl(profileData.websiteUrl) && (
                    <a
                      href={profileData.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#22D3EE] hover:underline shrink-0"
                    >
                      Open
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </li>
              )}

              {profileData.githubUrl && (
                <li className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#F0F4FA]">GitHub</p>
                    <p className="text-xs font-mono text-[#7C90AB] break-all">
                      {profileData.githubUrl}
                    </p>
                  </div>
                  {isValidExternalUrl(profileData.githubUrl) && (
                    <a
                      href={profileData.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#22D3EE] hover:underline shrink-0"
                    >
                      Open
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </li>
              )}

              {profileData.linkedinUrl && (
                <li className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#F0F4FA]">LinkedIn</p>
                    <p className="text-xs font-mono text-[#7C90AB] break-all">
                      {profileData.linkedinUrl}
                    </p>
                  </div>
                  {isValidExternalUrl(profileData.linkedinUrl) && (
                    <a
                      href={profileData.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#22D3EE] hover:underline shrink-0"
                    >
                      Open
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </li>
              )}

              {profileData.zenodoHandle && (
                <li className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#F0F4FA]">Zenodo</p>
                    <p className="text-xs font-mono text-[#7C90AB]">
                      {profileData.zenodoHandle}
                    </p>
                  </div>
                </li>
              )}

              {profileData.orcidUrl && (
                <li className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#F0F4FA]">ORCID</p>
                    <p className="text-xs font-mono text-[#7C90AB] break-all">
                      {profileData.orcidUrl}
                    </p>
                  </div>
                  <a
                    href={profileData.orcidUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#22D3EE] hover:underline shrink-0"
                  >
                    Open
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              )}

              {profileData.scholarUrl && (
                <li className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#F0F4FA]">Google Scholar</p>
                    <p className="text-xs font-mono text-[#7C90AB] break-all">
                      {profileData.scholarUrl}
                    </p>
                  </div>
                  <a
                    href={profileData.scholarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#22D3EE] hover:underline shrink-0"
                  >
                    Open
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
