import { useState } from 'react';
import { resolveAssetUrl } from '../utils/url';

interface MediaFrameProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  fallbackMeta?: string;
  aspectClass?: string;
  tone?: 'dark' | 'light';
  imgClassName?: string;
}

/**
 * Resilient media frame for /uploads/ assets managed in Pages CMS.
 * Renders a restrained geometric plate when no asset is uploaded yet.
 */
export function MediaFrame({
  src,
  alt,
  fallbackTitle,
  fallbackMeta,
  aspectClass = 'aspect-[16/10]',
  tone = 'dark',
  imgClassName = 'object-cover',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);
  const resolved = resolveAssetUrl(src);

  if (resolved && !failed) {
    return (
      <div
        className={`relative w-full ${aspectClass} overflow-hidden border ${
          tone === 'dark' ? 'border-[#1E2C42] bg-[#0B111C]' : 'border-[#DCE2EB] bg-[#F4F6F9]'
        }`}
      >
        <img
          src={resolved}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className={`w-full h-full ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden border flex flex-col justify-between p-5 ${
        tone === 'dark'
          ? 'border-[#1E2C42] bg-[#0B111C] scientific-grid-fine'
          : 'border-[#DCE2EB] bg-[#EEF2F7] paper-grid'
      }`}
      role="img"
      aria-label={alt}
    >
      <div className="flex items-center justify-between text-[11px] font-mono">
        <span className={tone === 'dark' ? 'text-[#7184A0]' : 'text-[#5A6B82]'}>
          {fallbackMeta || 'Visual plate pending'}
        </span>
        <span className={tone === 'dark' ? 'text-[#22D3EE]/70' : 'text-[#0E7490]'}>
          /uploads/
        </span>
      </div>

      {/* Minimal geometric coordinate cross */}
      <svg
        viewBox="0 0 240 64"
        className="w-full h-14 opacity-60"
        aria-hidden="true"
      >
        <line
          x1="0"
          y1="32"
          x2="240"
          y2="32"
          stroke={tone === 'dark' ? '#1E2C42' : '#CBD5E1'}
          strokeWidth="1"
        />
        <path
          d="M 0 32 Q 30 8, 60 32 T 120 32 T 180 32 T 240 32"
          fill="none"
          stroke={tone === 'dark' ? '#22D3EE' : '#0E7490'}
          strokeWidth="1.25"
          strokeOpacity="0.65"
        />
        <circle
          cx="120"
          cy="32"
          r="3"
          fill={tone === 'dark' ? '#14B8A6' : '#0F766E'}
        />
      </svg>

      <div
        className={`text-xs font-medium truncate ${
          tone === 'dark' ? 'text-[#9FB0C8]' : 'text-[#334155]'
        }`}
      >
        {fallbackTitle}
      </div>
    </div>
  );
}
