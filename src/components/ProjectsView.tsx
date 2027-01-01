import { useState, useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projectEntries } from '../data/portfolio';
import type { ProjectEntry } from '../types/portfolio';
import { MediaFrame } from './MediaFrame';
import { ModalDrawer } from './ModalDrawer';
import { isConfiguredLink } from '../utils/url';

export function ProjectsView() {
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectEntry | null>(null);

  const statuses = useMemo(() => {
    const set = new Set<string>();
    projectEntries.forEach((p) => {
      if (p.status) set.add(p.status);
    });
    return ['All', ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    if (statusFilter === 'All') return projectEntries;
    return projectEntries.filter((p) => p.status === statusFilter);
  }, [statusFilter]);

  return (
    <div>
      <section className="bg-[#070B12] scientific-grid border-b border-[#1E2C42]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-5">
          <p className="text-xs font-mono text-[#22D3EE]">Projects</p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F7FC] max-w-3xl">
            Research Engineering &amp; Software Projects
          </h1>
          <p className="text-base text-[#9FB0C8] leading-relaxed max-w-2xl">
            Each record documents the problem statement, technical approach, stack, current
            progress, repository, and documentation links.
          </p>
        </div>
      </section>

      <section className="bg-[#0B111C] min-h-[55vh]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10">
          {statuses.length > 1 && (
            <div className="flex flex-wrap gap-2 pb-6 border-b border-[#1E2C42]" role="tablist" aria-label="Filter projects by status">
              {statuses.map((status) => {
                const isSelected = statusFilter === status;
                return (
                  <button
                    key={status}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setStatusFilter(status)}
                    className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#22D3EE] text-[#070B12] border-[#22D3EE]'
                        : 'bg-[#070B12] text-[#A3B3CA] border-[#1E2C42] hover:border-[#22D3EE]/60 hover:text-[#F0F4FA]'
                    }`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="p-10 border border-[#1E2C42] bg-[#070B12] text-center space-y-2">
              <p className="text-base font-medium text-[#E6ECF5]">No projects listed yet</p>
              <p className="text-sm text-[#8E9DB5]">
                Add projects in src/content/projects.json or through Pages CMS.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col border border-[#1E2C42] bg-[#070B12] hover:border-[#2C4261] transition-colors"
                >
                  <div className="p-4 pb-0">
                    <MediaFrame
                      src={project.image}
                      alt={project.imageAlt || project.title}
                      fallbackTitle={project.title}
                      fallbackMeta={project.status}
                      aspectClass="aspect-[16/10]"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col gap-3">
                    <p className="text-xs font-mono text-[#8E9DB5] tabular-nums">
                      {[project.status, project.date].filter(Boolean).join(' · ')}
                    </p>
                    <h2 className="text-lg font-semibold text-[#F0F4FA] leading-snug">
                      {project.title}
                    </h2>
                    <p className="text-sm text-[#9FB0C8] leading-relaxed flex-1">
                      {project.summary}
                    </p>
                    {project.technologies.length > 0 && (
                      <p className="text-xs text-[#7184A0] pt-3 border-t border-[#1E2C42]">
                        {project.technologies.join(' · ')}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="text-[#22D3EE] hover:text-[#67E8F9] cursor-pointer"
                      >
                        Inspect details
                      </button>
                      {isConfiguredLink(project.githubUrl) && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#CBD5E1] hover:text-[#22D3EE]"
                        >
                          GitHub
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {isConfiguredLink(project.docsUrl) && (
                        <a
                          href={project.docsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#CBD5E1] hover:text-[#22D3EE]"
                        >
                          Docs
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
        isOpen={Boolean(activeProject)}
        onClose={() => setActiveProject(null)}
        title={activeProject?.title || ''}
        meta={
          activeProject
            ? [activeProject.status, activeProject.date].filter(Boolean).join(' · ')
            : ''
        }
      >
        {activeProject && (
          <>
            <MediaFrame
              src={activeProject.image}
              alt={activeProject.imageAlt || activeProject.title}
              fallbackTitle={activeProject.title}
              fallbackMeta={activeProject.status}
              aspectClass="aspect-[16/9]"
            />
            {activeProject.summary && (
              <div className="space-y-1.5">
                <h4 className="text-xs font-mono text-[#9FB0C8]">Overview</h4>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  {activeProject.summary}
                </p>
              </div>
            )}
            {activeProject.problemStatement && (
              <div className="space-y-1.5">
                <h4 className="text-xs font-mono text-[#22D3EE]">Problem Statement</h4>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  {activeProject.problemStatement}
                </p>
              </div>
            )}
            {activeProject.technicalApproach && (
              <div className="space-y-1.5">
                <h4 className="text-xs font-mono text-[#22D3EE]">Technical Approach</h4>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  {activeProject.technicalApproach}
                </p>
              </div>
            )}
            {activeProject.results && (
              <div className="space-y-1.5">
                <h4 className="text-xs font-mono text-[#9FB0C8]">Results &amp; Current Progress</h4>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  {activeProject.results}
                </p>
              </div>
            )}
            {activeProject.technologies.length > 0 && (
              <div className="space-y-1.5">
                <h4 className="text-xs font-mono text-[#9FB0C8]">Technologies</h4>
                <p className="text-sm text-[#E6ECF5]">
                  {activeProject.technologies.join(' · ')}
                </p>
              </div>
            )}
            {(isConfiguredLink(activeProject.githubUrl) ||
              isConfiguredLink(activeProject.docsUrl)) && (
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#1E2C42]">
                {isConfiguredLink(activeProject.githubUrl) && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#22D3EE] text-[#070B12] hover:bg-[#38E1F8]"
                  >
                    GitHub Repository
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {isConfiguredLink(activeProject.docsUrl) && (
                  <a
                    href={activeProject.docsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-[#283A56] text-[#E6ECF5] hover:border-[#22D3EE]"
                  >
                    Documentation
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}
          </>
        )}
      </ModalDrawer>
    </div>
  );
}
