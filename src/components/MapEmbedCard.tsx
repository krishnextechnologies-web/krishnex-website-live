import { useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { COMPANY } from '../config/company';

interface MapEmbedCardProps {
  title: string;
  heightClass?: string;
  compact?: boolean;
  dark?: boolean;
}

/**
 * Click-to-load Google Maps embed that eliminates heavy third-party map tiles,
 * JS payloads, and scroll-hijacking iframes during initial page load and scrolling.
 */
export function MapEmbedCard({
  title,
  heightClass = 'h-72 sm:h-[360px]',
  compact = false,
  dark = false,
}: MapEmbedCardProps) {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <div
        className={`w-full max-w-full overflow-hidden ${compact ? 'rounded-xl border border-white/15 bg-[#0B1F3A]' : 'rounded-3xl border border-slate-200/80 bg-[#F4F8FC]'} ${heightClass}`}
      >
        <iframe
          title={title}
          src={COMPANY.googleMapsEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
        />
      </div>
    );
  }

  if (compact) {
    return (
      <div
        className={`relative flex w-full max-w-full flex-col justify-between overflow-hidden rounded-xl border border-white/15 bg-[#0A1B33] p-4 ${heightClass}`}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(56,189,248,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.18) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
          aria-hidden="true"
        />
        <div className="relative flex items-center gap-2 text-xs font-semibold text-white">
          <MapPin className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
          <span>West Mambalam, Chennai – 600033</span>
        </div>
        <div className="relative flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="rounded-full bg-white/10 border border-white/20 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#0EA5E9] hover:border-[#0EA5E9] transition-colors cursor-pointer"
          >
            Load interactive map
          </button>
          <a
            href={COMPANY.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#7DD3FC] hover:text-white transition-colors"
          >
            Open Maps
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full max-w-full flex-col items-center justify-center overflow-hidden rounded-3xl border p-6 text-center ${
        dark
          ? 'border-white/15 bg-[#0A1B33] text-white'
          : 'border-slate-200/80 bg-[#F4F8FC] text-[#050E1D]'
      } ${heightClass}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(14,165,233,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,165,233,0.12) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
        aria-hidden="true"
      />
      <div className="relative max-w-sm space-y-3">
        <span
          className={`mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl ${
            dark
              ? 'bg-[#38BDF8]/15 border border-[#38BDF8]/30 text-[#7DD3FC]'
              : 'bg-white border border-[#BAE6FD] text-[#0284C7] shadow-xs'
          }`}
        >
          <MapPin className="w-5 h-5" />
        </span>
        <div>
          <p className="font-display text-base font-bold">{COMPANY.name}</p>
          <p className={`mt-1 text-xs leading-relaxed ${dark ? 'text-slate-300' : 'text-[#52647D]'}`}>
            {COMPANY.addressSingleLine}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="inline-flex items-center gap-1.5 rounded-full btn-sky-primary px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
          >
            Load Interactive Map
          </button>
          <a
            href={COMPANY.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors ${
              dark
                ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                : 'border-slate-300 bg-white text-[#050E1D] hover:border-[#0284C7] hover:text-[#0284C7]'
            }`}
          >
            Get Directions
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
