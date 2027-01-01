interface SectionHeaderProps {
  index?: string;
  title: string;
  description?: string;
  tone?: 'dark' | 'light';
  action?: React.ReactNode;
}

export function SectionHeader({
  index,
  title,
  description,
  tone = 'dark',
  action,
}: SectionHeaderProps) {
  return (
    <div
      className={`flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b ${
        tone === 'dark' ? 'border-[#1E2C42]' : 'border-[#DCE2EB]'
      }`}
    >
      <div className="max-w-2xl">
        <h2
          className={`text-2xl sm:text-3xl font-semibold tracking-tight leading-tight ${
            tone === 'dark' ? 'text-[#F0F4FA]' : 'text-[#0E1726]'
          }`}
        >
          {index ? (
            <span
              className={`font-mono font-normal text-lg mr-2.5 tabular-nums ${
                tone === 'dark' ? 'text-[#22D3EE]' : 'text-[#0E7490]'
              }`}
            >
              {index}.
            </span>
          ) : null}
          {title}
        </h2>
        {description && (
          <p
            className={`mt-2.5 text-sm sm:text-base leading-relaxed ${
              tone === 'dark' ? 'text-[#9FB0C8]' : 'text-[#4A5A70]'
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
