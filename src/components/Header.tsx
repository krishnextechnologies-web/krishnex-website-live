import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, MessageCircle, Search, ShoppingBag, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { DIVISIONS, DivisionId } from '../data/divisions';
import { getServicesByDivision } from '../data/services';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../config/whatsapp';
import { useEnquiryCart } from '../context/EnquiryCartContext';

interface HeaderProps {
  onOpenSearch: () => void;
}

export function Header({ onOpenSearch }: HeaderProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const location = useLocation();
  const { totalCount, openDrawer } = useEnquiryCart();

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [location.pathname]);

  const dropdownDivisionIds: Array<{ key: string; label: string; path: string; divisionIds: DivisionId[] }> = [
    { key: 'rentals', label: 'Rentals', path: '/rentals', divisionIds: ['rentals'] },
    { key: 'buyback', label: 'Buyback', path: '/corporate-buyback', divisionIds: ['corporate-buyback'] },
    { key: 'ram', label: 'RAM & Storage', path: '/ram-storage', divisionIds: ['ram-storage'] },
    { key: 'services', label: 'IT Services', path: '/repairs', divisionIds: ['repairs', 'networking'] },
  ];

  return (
    <header
      className="sticky top-0 z-40 bg-white/98 border-b border-slate-900/[0.08]"
      onMouseLeave={() => setOpenDropdown(null)}
    >
      <div className="mx-auto flex h-[68px] w-full max-w-7xl min-w-0 items-center justify-between gap-2 sm:gap-4 px-3 sm:px-6 lg:px-8">
        <Link to="/" className="min-w-0 shrink overflow-hidden" aria-label="KrishNex Technologies Home">
          <BrandLogo variant="dark" />
        </Link>

        {/* Desktop Single-Row Navigation */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-7 text-[13px] font-medium text-[#3B4C63] min-w-0">
          <Link to="/" className="hover:text-[#050E1D] transition-colors whitespace-nowrap shrink-0">
            Home
          </Link>

          {dropdownDivisionIds.map((item) => (
            <div
              key={item.key}
              className="relative"
              onMouseEnter={() => setOpenDropdown(item.key)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === item.key ? null : item.key)}
                className={`inline-flex items-center gap-1 py-5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  openDropdown === item.key ? 'text-[#0284C7]' : 'hover:text-[#050E1D]'
                }`}
                aria-expanded={openDropdown === item.key}
              >
                {item.label}
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    openDropdown === item.key ? 'rotate-180 text-[#0284C7]' : 'text-slate-400'
                  }`}
                />
              </button>

              {openDropdown === item.key && (
                <div
                  className={`absolute left-1/2 -translate-x-1/2 top-full max-w-[calc(100vw-2rem)] rounded-2xl bg-white border border-slate-200/80 shadow-[0_24px_60px_-18px_rgba(5,14,29,0.22)] overflow-hidden ${
                    item.divisionIds.length > 1 ? 'w-[min(640px,calc(100vw-2rem))]' : 'w-[min(320px,calc(100vw-2rem))]'
                  }`}
                >
                  <div
                    className={`grid gap-6 p-6 ${
                      item.divisionIds.length > 1 ? 'grid-cols-2' : 'grid-cols-1'
                    }`}
                  >
                    {item.divisionIds.map((divId) => {
                      const div = DIVISIONS.find((d) => d.id === divId)!;
                      const list = getServicesByDivision(divId);
                      return (
                        <div key={divId}>
                          <Link
                            to={div.path}
                            className="block font-display text-xs font-semibold tracking-wide text-[#0284C7] hover:text-[#050E1D] pb-2.5 mb-2 border-b border-slate-100"
                          >
                            {div.name}
                          </Link>
                          <ul className="space-y-0.5 max-h-72 overflow-y-auto pr-1">
                            {list.map((svc) => (
                              <li key={svc.slug}>
                                <Link
                                  to={`/services/${svc.slug}`}
                                  className="block rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-[#3B4C63] hover:bg-[#F4F8FC] hover:text-[#050E1D] transition-colors"
                                >
                                  {svc.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}

          <Link to="/products" className="hover:text-[#050E1D] transition-colors whitespace-nowrap shrink-0">
            Products
          </Link>
          <Link to="/about" className="hover:text-[#050E1D] transition-colors whitespace-nowrap shrink-0">
            About
          </Link>
          <Link to="/contact" className="hover:text-[#050E1D] transition-colors whitespace-nowrap shrink-0">
            Contact
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search website"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#3B4C63] hover:bg-slate-100 hover:text-[#050E1D] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open enquiry list"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-[#3B4C63] hover:bg-slate-100 hover:text-[#050E1D] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            {totalCount > 0 && (
              <span className="absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#0EA5E9] px-1 text-[10px] font-bold text-white tabular-nums">
                {totalCount}
              </span>
            )}
          </button>

          <a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full btn-midnight px-4 xl:px-5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
            WhatsApp Quote
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full text-[#050E1D] hover:bg-slate-100 cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[69px] bottom-0 z-40 w-full max-w-full overflow-x-hidden overflow-y-auto bg-white border-t border-slate-100 px-4 sm:px-5 py-6">
          <div className="space-y-1">
            <Link to="/" className="block py-3 text-base font-bold text-[#0B1F3A] border-b border-[#E0F2FE]">
              Home
            </Link>

            {DIVISIONS.map((div) => {
              const expanded = mobileExpanded === div.id;
              const services = getServicesByDivision(div.id);
              return (
                <div key={div.id} className="border-b border-[#E0F2FE]">
                  <div className="flex items-center justify-between">
                    <Link
                      to={div.path}
                      className="flex-1 py-3 text-base font-bold text-[#0B1F3A]"
                    >
                      {div.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(expanded ? null : div.id)}
                      aria-label={`Toggle ${div.name} links`}
                      className="p-2.5 text-[#0284C7]"
                    >
                      <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                  {expanded && (
                    <ul className="pb-3 pl-3 space-y-1">
                      {services.map((svc) => (
                        <li key={svc.slug}>
                          <Link
                            to={`/services/${svc.slug}`}
                            className="block py-1.5 text-sm font-medium text-[#3F5575] hover:text-[#0284C7]"
                          >
                            {svc.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}

            <Link to="/products" className="block py-3 text-base font-bold text-[#0B1F3A] border-b border-[#E0F2FE]">
              Products Catalogue
            </Link>
            <Link to="/about" className="block py-3 text-base font-bold text-[#0B1F3A] border-b border-[#E0F2FE]">
              About Us
            </Link>
            <Link to="/contact" className="block py-3 text-base font-bold text-[#0B1F3A] border-b border-[#E0F2FE]">
              Contact Us
            </Link>
          </div>

          <div className="mt-6">
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-lg btn-whatsapp px-5 py-3 text-sm font-bold text-white"
            >
              <MessageCircle className="w-4 h-4" />
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
