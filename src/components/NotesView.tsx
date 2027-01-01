import { useState, useMemo } from 'react';
import { noteEntries } from '../data/portfolio';
import type { NoteEntry } from '../types/portfolio';
import { ModalDrawer } from './ModalDrawer';

export function NotesView() {
  const [selectedType, setSelectedType] = useState<string>('All');
  const [activeNote, setActiveNote] = useState<NoteEntry | null>(null);

  const noteTypes = useMemo(() => {
    const types = new Set<string>();
    noteEntries.forEach((n) => {
      if (n.noteType) types.add(n.noteType);
    });
    return ['All', ...Array.from(types)];
  }, []);

  const filteredNotes = useMemo(() => {
    if (selectedType === 'All') return noteEntries;
    return noteEntries.filter((n) => n.noteType === selectedType);
  }, [selectedType]);

  return (
    <div>
      <section className="bg-[#070B12] scientific-grid border-b border-[#1E2C42]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-5">
          <p className="text-xs font-mono text-[#22D3EE]">Notes &amp; Learning</p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F7FC] max-w-3xl">
            Scientific Notes, Study Logs &amp; Technical Exposition
          </h1>
          <p className="text-base text-[#9FB0C8] leading-relaxed max-w-2xl">
            Informal learning notes, course summaries, concept explorations, and research
            observations. Entries in this section are educational notes and are intentionally
            kept separate from formal publications.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F6F9] text-[#0E1726] min-h-[55vh]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10">
          <div className="flex flex-wrap gap-2 pb-6 border-b border-[#DCE2EB]" role="tablist" aria-label="Filter notes by type">
            {noteTypes.map((type) => {
              const isActive = selectedType === type;
              return (
                <button
                  key={type}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedType(type)}
                  className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#0E1726] text-[#FFFFFF] border-[#0E1726]'
                      : 'bg-[#FFFFFF] text-[#4A5A70] border-[#DCE2EB] hover:border-[#0E7490] hover:text-[#0E1726]'
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>

          {filteredNotes.length === 0 ? (
            <div className="p-10 border border-[#DCE2EB] bg-[#FFFFFF] text-center space-y-2">
              <p className="text-base font-medium text-[#0E1726]">
                No learning notes available yet
              </p>
              <p className="text-sm text-[#4A5A70]">
                Add course notes or technical articles in src/content/notes.json.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#DCE2EB] border-b border-[#DCE2EB]">
              {filteredNotes.map((note) => (
                <article
                  key={note.id}
                  className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-5"
                >
                  <div className="lg:col-span-3 space-y-1 text-xs font-mono text-[#4A5A70]">
                    <p className="text-[#0E7490] font-medium">{note.noteType}</p>
                    <p className="tabular-nums">
                      {note.date}
                      {note.readTime ? ` · ${note.readTime}` : ''}
                    </p>
                  </div>

                  <div className="lg:col-span-9 space-y-2.5">
                    <h2 className="text-xl font-serif font-semibold text-[#0E1726] leading-snug">
                      {note.title}
                    </h2>
                    <p className="text-xs text-[#5A6B82]">{note.domain}</p>
                    <p className="text-sm text-[#334155] leading-relaxed max-w-3xl">
                      {note.summary}
                    </p>
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => setActiveNote(note)}
                        className="text-xs font-medium text-[#0E7490] hover:text-[#083344] cursor-pointer"
                      >
                        Open note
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
        isOpen={Boolean(activeNote)}
        onClose={() => setActiveNote(null)}
        title={activeNote?.title || ''}
        meta={
          activeNote
            ? `${activeNote.noteType} · ${activeNote.domain} · ${activeNote.date}`
            : ''
        }
        tone="light"
      >
        {activeNote && (
          <div className="space-y-6">
            <p className="text-xs font-mono text-[#4A5A70] pb-4 border-b border-[#DCE2EB]">
              Educational note — distinct from peer-reviewed publications.
            </p>
            {activeNote.content.map((sec, idx) => (
              <div key={idx} className="space-y-2">
                <h4 className="text-base font-semibold text-[#0E1726]">{sec.heading}</h4>
                <p className="text-sm font-serif text-[#334155] leading-[1.8]">
                  {sec.body}
                </p>
              </div>
            ))}
            {activeNote.references && activeNote.references.length > 0 && (
              <div className="space-y-2 pt-4 border-t border-[#DCE2EB]">
                <h4 className="text-xs font-mono text-[#0E7490]">References &amp; Reading</h4>
                <ul className="space-y-1 text-xs text-[#4A5A70] list-disc list-inside">
                  {activeNote.references.map((ref, idx) => (
                    <li key={idx}>{ref}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </ModalDrawer>
    </div>
  );
}
