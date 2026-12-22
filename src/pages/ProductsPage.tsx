import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MessageCircle, Plus, Search, ShoppingBag } from 'lucide-react';
import { CATALOG_CATEGORIES, CATALOG_ITEMS, CatalogCategory } from '../data/catalog';
import { buildWhatsAppUrl } from '../config/whatsapp';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ImageFrame } from '../components/ImageFrame';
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

      <section className="sky-hero-surface text-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: 'Home', to: '/' }, { label: 'Products Catalogue' }]} />
          <div className="mt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="font-display font-extrabold tracking-tight text-white text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1]">
                Hardware &amp; Components Catalogue
              </h1>
              <p className="mt-3 text-[15px] leading-relaxed text-sky-100/90">
                All enquiries are answered against live Chennai stock via WhatsApp. We do not
                publish fake prices, inventory counts, or simulated online checkouts.
              </p>
            </div>

            {totalCount > 0 && (
              <button
                type="button"
                onClick={openDrawer}
                className="inline-flex items-center gap-2 rounded-lg btn-amber-cta px-5 py-2.5 text-sm font-extrabold text-[#0B1F3A] cursor-pointer whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="w-4 h-4" />
                View Enquiry List ({totalCount})
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Search + Category Filter */}
          <div className="space-y-5 pb-8 border-b border-[#DDE7F2]">
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-[#4A5D7A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Search by device, DDR4, DDR5, NVMe, MacBook..."
                className="w-full rounded-lg border border-[#CFDCEB] bg-white pl-10 pr-4 py-2.5 text-sm text-[#0B1F3A] placeholder:text-[#7A8DA8] focus:border-[#0284C7] focus:outline-none"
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
                    className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      active
                        ? 'btn-sky-primary text-white'
                        : 'bg-[#E0F2FE] text-[#0369A1] hover:bg-[#BAE6FD]'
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
                  className="flex flex-col rounded-xl bg-white border border-[#DDE7F2] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <ImageFrame
                    imageKey={item.imageKey}
                    alt={item.name}
                    className="aspect-[4/3] border-b border-[#EEF3F8]"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#4A5D7A]">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#0284C7]">{item.enquiryType}</span>
                    </div>
                    <h2 className="mt-1.5 font-display text-lg font-bold text-[#0B1F3A]">
                      {item.name}
                    </h2>
                    <p className="mt-1 text-xs font-mono text-[#4A5D7A]">{item.shortSpec}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#4A5D7A] flex-1">
                      {item.description}
                    </p>
                    <p className="mt-4 text-[11px] text-[#4A5D7A] pt-3 border-t border-[#EEF3F8]">
                      {item.conditionNote}
                    </p>

                    <div className="mt-4 flex items-center gap-2.5">
                      <a
                        href={buildWhatsAppUrl(item.whatsappPrompt)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg btn-whatsapp px-3.5 py-2.5 text-xs font-bold text-white transition-all whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Enquire on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => addItem(item)}
                        aria-label={`Add ${item.name} to enquiry list`}
                        className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#E0F2FE] border border-[#7DD3FC] px-3 py-2.5 text-xs font-bold text-[#0369A1] hover:bg-[#0284C7] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Plus className="w-3.5 h-3.5" />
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
