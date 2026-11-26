import type { LinkBioCardItem } from '../../data/linkbioData';

interface IconProps {
  kind: LinkBioCardItem['icon'];
}

export function LinkBioIcon({ kind }: IconProps) {
  if (kind === 'whatsapp') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" vectorEffect="non-scaling-stroke">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" vectorEffect="non-scaling-stroke" />
      </svg>
    );
  }
  if (kind === 'cactus') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" vectorEffect="non-scaling-stroke">
        <path d="M12 3v18M12 13c-3 0-5-2-5-5V7M12 15c3 0 5-2 5-5V9M6 21h12" vectorEffect="non-scaling-stroke" />
      </svg>
    );
  }
  if (kind === 'pot') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" vectorEffect="non-scaling-stroke">
        <path d="M5 11h14l-1.5 9h-11L5 11ZM8 11c0-3 2-5 4-5s4 2 4 5M12 6V3" vectorEffect="non-scaling-stroke" />
      </svg>
    );
  }
  if (kind === 'gift') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" vectorEffect="non-scaling-stroke">
        <rect x="3" y="8" width="18" height="4" rx="1" vectorEffect="non-scaling-stroke" />
        <path d="M12 8v13M5 12v8h14v-8M12 8c-2 0-4-1.2-4-3a2 2 0 0 1 4 0c0-1.8 2-3 4-3s2 3 0 4.5" vectorEffect="non-scaling-stroke" />
      </svg>
    );
  }
  if (kind === 'pin') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" vectorEffect="non-scaling-stroke">
        <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z" vectorEffect="non-scaling-stroke" />
        <circle cx="12" cy="11" r="2.2" vectorEffect="non-scaling-stroke" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" vectorEffect="non-scaling-stroke">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" vectorEffect="non-scaling-stroke" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export default LinkBioIcon;
