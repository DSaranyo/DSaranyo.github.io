import { useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  meta?: string;
  tone?: 'dark' | 'light';
  children: React.ReactNode;
}

export function ModalDrawer({
  isOpen,
  onClose,
  title,
  meta,
  tone = 'dark',
  children,
}: ModalDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#04070D]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto border ${
          tone === 'dark'
            ? 'bg-[#0B111C] border-[#1E2C42] text-[#E6ECF5]'
            : 'bg-[#FFFFFF] border-[#DCE2EB] text-[#0E1726]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 border-b ${
            tone === 'dark'
              ? 'bg-[#0B111C]/95 backdrop-blur border-[#1E2C42]'
              : 'bg-[#FFFFFF]/95 backdrop-blur border-[#DCE2EB]'
          }`}
        >
          <div className="min-w-0">
            {meta && (
              <p
                className={`text-xs font-mono mb-1.5 ${
                  tone === 'dark' ? 'text-[#22D3EE]' : 'text-[#0E7490]'
                }`}
              >
                {meta}
              </p>
            )}
            <h3 className="text-lg sm:text-xl font-semibold tracking-tight leading-snug">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail view"
            className={`p-2 min-w-[40px] min-h-[40px] flex items-center justify-center border transition-colors shrink-0 cursor-pointer ${
              tone === 'dark'
                ? 'border-[#1E2C42] text-[#9FB0C8] hover:text-[#F0F4FA] hover:border-[#334866]'
                : 'border-[#DCE2EB] text-[#4A5A70] hover:text-[#0E1726] hover:border-[#94A3B8]'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-6 space-y-6">{children}</div>
      </div>
    </div>
  );
}
