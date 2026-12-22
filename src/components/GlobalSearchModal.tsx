import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { ALL_SERVICES } from '../data/services';
import { CATALOG_ITEMS } from '../data/catalog';
import { DIVISIONS } from '../data/divisions';

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function GlobalSearchModal({ open, onClose }: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedDivisions = q
      ? DIVISIONS.filter(
          (d) => d.name.toLowerCase().includes(q) || d.tagline.toLowerCase().includes(q)
        )
      : DIVISIONS;

    const matchedServices = q
      ? ALL_SERVICES.filter(
          (s) =>
            s.title.toLowerCase().includes(q) ||
            s.seoDescription.toLowerCase().includes(q) ||
            s.slug.toLowerCase().includes(q)
        ).slice(0, 8)
      : ALL_SERVICES.filter((s) => Boolean(s.featuredCoreCard)).slice(0, 6);

    const matchedCatalog = q
      ? CATALOG_ITEMS.filter(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            c.category.toLowerCase().includes(q) ||
            c.shortSpec.toLowerCase().includes(q)
        ).slice(0, 6)
      : CATALOG_ITEMS.slice(0, 4);

    return { matchedDivisions, matchedServices, matchedCatalog };
  }, [query]);

  if (!open) return null;

  const hasAny =
    results.matchedDivisions.length > 0 ||
    results.matchedServices.length > 0 ||
    results.matchedCatalog.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0B1F3A]/55 backdrop-blur-xs px-3 sm:px-4 pt-12 sm:pt-20 pb-6 sm:pb-8 overflow-x-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Search services and hardware"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl min-w-0 rounded-xl bg-white shadow-2xl border border-[#DDE7F2] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-3.5 border-b border-[#DDE7F2]">
          <Search className="w-5 h-5 text-[#4A5D7A] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search laptops, rentals, DDR5 RAM, MacBook repair, AMC..."
            className="w-full min-w-0 flex-1 bg-transparent text-[15px] text-[#0B1F3A] placeholder:text-[#7A8DA8] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#4A5D7A] hover:bg-[#F0F9FF] hover:text-[#0B1F3A] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto overflow-x-hidden p-4 sm:p-5 space-y-6">
          {!hasAny && (
            <p className="text-sm text-[#4A5D7A] py-8 text-center">
              No matches found for &ldquo;{query}&rdquo;. Try searching for Laptop Rental, DDR4 RAM,
              MacBook Repair, or LAN Setup.
            </p>
          )}

          {results.matchedDivisions.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-[#4A5D7A] mb-2.5">Business Divisions</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {results.matchedDivisions.map((d) => (
                  <Link
                    key={d.id}
                    to={d.path}
                    onClick={onClose}
                    className="flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-[#0B1F3A] hover:bg-[#F0F9FF] transition-colors"
                  >
                    <span className="truncate">{d.name}</span>
                    <ArrowRight className="w-4 h-4 text-[#0284C7] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {results.matchedServices.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-[#4A5D7A] mb-2.5">
                {query ? 'Matching Services' : 'Popular Services'}
              </h3>
              <div className="divide-y divide-[#EEF3F8]">
                {results.matchedServices.map((s) => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 py-2.5 text-sm hover:text-[#0284C7] transition-colors"
                  >
                    <span className="font-medium text-[#0B1F3A] min-w-0 break-words">{s.title}</span>
                    <span className="text-xs text-[#4A5D7A] shrink-0">View page</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {results.matchedCatalog.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-[#4A5D7A] mb-2.5">Product Catalogue</h3>
              <div className="divide-y divide-[#EEF3F8]">
                {results.matchedCatalog.map((c) => (
                  <Link
                    key={c.id}
                    to={`/products?q=${encodeURIComponent(c.name)}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 py-2.5 text-sm hover:text-[#0284C7] transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="font-medium text-[#0B1F3A] truncate">{c.name}</div>
                      <div className="text-xs text-[#4A5D7A] truncate">{c.category}</div>
                    </div>
                    <span className="text-xs text-[#0284C7] shrink-0">Catalogue</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
