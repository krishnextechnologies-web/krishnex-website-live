import { COMPANY } from '../config/company';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  showWordmark?: boolean;
}

/**
 * Displays the official uploaded logo when COMPANY.logoUrl is configured,
 * otherwise renders a clean geometric SVG monogram matched to the brand palette.
 */
export function BrandLogo({ variant = 'dark', showWordmark = true }: BrandLogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#050E1D]';
  const markBg = variant === 'light' ? '#FFFFFF' : '#050E1D';
  const primaryBar = variant === 'light' ? '#050E1D' : '#FFFFFF';

  if (COMPANY.logoUrl) {
    if (variant === 'light') {
      return (
        <span className="inline-flex max-w-full min-w-0 items-center rounded-xl bg-white px-3 py-1.5 shadow-xs">
          <img
            src={COMPANY.logoUrl}
            alt={COMPANY.name}
            className="h-8 sm:h-9 w-auto max-w-[175px] sm:max-w-[205px] object-contain"
          />
        </span>
      );
    }

    return (
      <span className="inline-flex max-w-full min-w-0 items-center">
        <img
          src={COMPANY.logoUrl}
          alt={COMPANY.name}
          className="h-9 sm:h-10 w-auto max-w-[155px] sm:max-w-[195px] object-contain mix-blend-multiply shrink-0"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="32"
        height="32"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="14" fill={markBg} />
        <path d="M18 16H26V30.5L40.5 16H50L34.5 31.5L51 48H41L26 32.5V48H18V16Z" fill={primaryBar} />
        <path d="M40.5 16H50L39.2 26.8L34.5 22L40.5 16Z" fill="#38BDF8" />
        <rect x="18" y="42" width="8" height="6" fill="#06B6D4" />
      </svg>
      {showWordmark && (
        <span className={`font-display text-[17px] font-bold tracking-tight leading-none ${textColor}`}>
          {COMPANY.shortName}
          <span className={variant === 'light' ? 'text-[#38BDF8]' : 'text-[#0284C7]'}>.</span>
        </span>
      )}
    </span>
  );
}
