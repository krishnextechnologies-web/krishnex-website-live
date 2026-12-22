import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MessageCircle, Plus, Search, ShoppingBag } from 'lucide-react';
import { CATALOG_CATEGORIES, CATALOG_ITEMS, CatalogCategory } from '../data/catalog';
import { buildWhatsAppUrl, formatQuickWhatsAppMessage } from '../config/whatsapp';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CatalogIconGlyph } from '../components/HardwareIcon';
import { useEnquiryCart } from '../context/EnquiryCartContext';

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<'All' | CatalogCategory>('All');
  const { addItem, totalCount, openDrawer } = useEnquiryCart();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATALOG_ITEMS.filter((item) => {
      const catMatch = category === 'All' || item.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.shortSpec.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    if (value.trim()) {
      setSearchParams({ q: value });
    } else {
      setSearchParams({});
    }
  };

  return (
    <>
      <SeoHead
        title="Products & Components Catalogue – Laptops, RAM, SSD & Servers | KrishNex"
        description="Browse used laptops, desktops, MacBooks, servers, workstations, DDR4/DDR5 RAM, NVMe/SATA SSDs, and accessories in Chennai. Enquire live via WhatsApp."
        canonicalPath="/products"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Products', path: '/products' },
          ]),
        ]}
      />

      <section className="sky-hero-surface text-white relative w-full max-w-full overflow-x-clip py-12 sm:py-16 lg:py-20">
        <div className="hero-grid-overlay pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: 'Home', to: '/' }, { label: 'Products Catalogue' }]} />
          <div className="mt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl min-w-0">
              <h1 className="font-display font-bold tracking-[-0.03em] text-white text-[clamp(1.75rem,4.5vw,3rem)] leading-[1.1]">
                Hardware &amp; Components Catalogue
              </h1>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                All enquiries are answered against live Chennai stock via WhatsApp. No fabricated
                prices, inventory counts, or simulated online checkouts.
              </p>
            </div>

            {totalCount > 0 && (
              <button
                type="button"
                onClick={openDrawer}
                className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full btn-sky-primary px-6 py-2.5 text-sm font-semibold text-white cursor-pointer sm:whitespace-nowrap shrink-0 text-center"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" />
                View Enquiry List ({totalCount})
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white w-full max-w-full overflow-x-clip py-12 sm:py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Search + Category Filter */}
          <div className="space-y-5 pb-8 border-b border-slate-200/75">
            <div className="relative w-full max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Search by device, DDR4, DDR5, NVMe, MacBook..."
                className="w-full rounded-full border border-slate-200 bg-[#F4F8FC] pl-10 pr-4 py-2.5 text-sm text-[#050E1D] placeholder:text-slate-400 focus:bg-white focus:border-[#0EA5E9] focus:ring-4 focus:ring-[#38BDF8]/15 focus:outline-none transition-all"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {CATALOG_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer max-w-full text-left sm:whitespace-nowrap ${
                      active
                        ? 'bg-[#050E1D] text-white'
                        : 'bg-[#F4F8FC] text-[#3B4C63] border border-slate-200/75 hover:border-[#0EA5E9] hover:text-[#050E1D]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Count */}
          <div className="py-5 text-xs text-[#4A5D7A] tabular-nums">
            Showing {filtered.length} {filtered.length === 1 ? 'category' : 'categories'}
            {category !== 'All' ? ` in ${category}` : ''}
          </div>

          {filtered.length === 0 ? (
            <div className="py-16 text-center rounded-xl border border-[#DDE7F2] bg-[#F0F9FF]/50">
              <p className="font-display text-base font-bold text-[#0B1F3A]">
                No matching catalogue categories
              </p>
              <p className="mt-1.5 text-sm text-[#4A5D7A]">
                Try clearing your search or ask us directly on WhatsApp for custom sourcing.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  handleQueryChange('');
                }}
                className="mt-4 rounded-lg border border-[#CFDCEB] bg-white px-4 py-2 text-xs font-semibold text-[#0B1F3A] hover:border-[#0284C7] cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col min-w-0 rounded-2xl bg-white border border-slate-200/75 p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8] hover:shadow-[0_18px_40px_-20px_rgba(14,165,233,0.28)]"
                >
                  <div className="flex items-start justify-between gap-3 mb-5 pb-4 border-b border-slate-100">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F0F9FF] text-[#0284C7] border border-[#BAE6FD]/70 transition-colors group-hover:bg-[#050E1D] group-hover:text-[#38BDF8] group-hover:border-[#050E1D]">
                      <CatalogIconGlyph category={item.category} slug={item.slug} className="w-5 h-5" />
                    </span>
                    <div className="text-right min-w-0">
                      <span className="block font-mono text-[10px] font-medium tracking-wide text-[#64748B]">
                        {item.skuGroup}
                      </span>
                      <span className="mt-1 inline-block text-[11px] font-semibold text-[#0284C7]">
                        {item.enquiryType}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col min-w-0">
                    <span className="text-xs font-medium text-[#52647D]">{item.category}</span>
                    <h2 className="mt-1 font-display text-lg font-bold text-[#050E1D] break-words group-hover:text-[#0284C7] transition-colors">
                      {item.name}
                    </h2>
                    <p className="mt-1 text-xs font-mono text-[#4A5D7A] break-words">{item.shortSpec}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#4A5D7A] flex-1">
                      {item.description}
                    </p>
                    <p className="mt-4 text-[11px] text-[#4A5D7A] pt-3 border-t border-[#EEF3F8]">
                      {item.conditionNote}
                    </p>

                    <div className="mt-4 flex flex-wrap sm:flex-nowrap items-center gap-2">
                      <a
                        href={buildWhatsAppUrl(
                          formatQuickWhatsAppMessage(item.name, item.whatsappPrompt, [
                            { label: 'Category', value: item.category },
                            { label: 'Code', value: item.skuGroup },
                            { label: 'Enquiry Type', value: item.enquiryType },
                          ])
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto sm:flex-1 inline-flex items-center justify-center gap-1.5 rounded-full btn-midnight px-3.5 py-2.5 text-xs font-semibold text-white sm:whitespace-nowrap text-center"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                        Enquire on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => addItem(item)}
                        aria-label={`Add ${item.name} to enquiry list`}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-1 rounded-full bg-[#F4F8FC] border border-slate-200 px-3.5 py-2.5 text-xs font-semibold text-[#050E1D] hover:border-[#0EA5E9] hover:text-[#0284C7] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Plus className="w-3.5 h-3.5 shrink-0" />
                        Add
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
