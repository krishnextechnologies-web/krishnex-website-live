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
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#BAE6FD] shadow-[0_2px_16px_-8px_rgba(2,132,199,0.22)]"
      onMouseLeave={() => setOpenDropdown(null)}
    >
      {/* Crisp Sky-Blue Top Accent Bar */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#0EA5E9] via-[#38BDF8] to-[#06B6D4]" aria-hidden="true" />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="shrink-0 whitespace-nowrap" aria-label="KrishNex Technologies Home">
          <BrandLogo variant="dark" />
        </Link>

        {/* Desktop Single-Row Navigation */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13.5px] font-semibold text-[#0B1F3A]">
          <Link to="/" className="hover:text-[#0284C7] transition-colors whitespace-nowrap shrink-0">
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
                  openDropdown === item.key ? 'text-[#0284C7]' : 'hover:text-[#0284C7]'
                }`}
                aria-expanded={openDropdown === item.key}
              >
                {item.label}
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    openDropdown === item.key ? 'rotate-180 text-[#0284C7]' : 'text-[#0EA5E9]'
                  }`}
                />
              </button>

              {openDropdown === item.key && (
                <div
                  className={`absolute left-1/2 -translate-x-1/2 top-full rounded-xl bg-white border border-[#BAE6FD] shadow-[0_20px_50px_-15px_rgba(2,132,199,0.28)] overflow-hidden ${
                    item.divisionIds.length > 1 ? 'w-[620px]' : 'w-[310px]'
                  }`}
                >
                  <div className="h-1 w-full bg-gradient-to-r from-[#0EA5E9] via-[#38BDF8] to-[#2563EB]" />
                  <div
                    className={`grid gap-6 p-5 ${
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
                            className="block font-display text-sm font-bold text-[#0284C7] hover:text-[#0B1F3A] pb-2 mb-2 border-b border-[#E0F2FE]"
                          >
                            {div.name}
                          </Link>
                          <ul className="space-y-1 max-h-72 overflow-y-auto pr-1">
                            {list.map((svc) => (
                              <li key={svc.slug}>
                                <Link
                                  to={`/services/${svc.slug}`}
                                  className="block rounded-md px-2.5 py-1.5 text-[13px] font-medium text-[#3F5575] hover:bg-[#E0F2FE] hover:text-[#0369A1] transition-colors"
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

          <Link to="/products" className="hover:text-[#0284C7] transition-colors whitespace-nowrap shrink-0">
            Products
          </Link>
          <Link to="/about" className="hover:text-[#0284C7] transition-colors whitespace-nowrap shrink-0">
            About
          </Link>
          <Link to="/contact" className="hover:text-[#0284C7] transition-colors whitespace-nowrap shrink-0">
            Contact
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search website"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#0B1F3A] bg-[#F0F9FF] hover:bg-[#E0F2FE] hover:text-[#0284C7] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open enquiry list"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#0B1F3A] bg-[#F0F9FF] hover:bg-[#E0F2FE] hover:text-[#0284C7] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            {totalCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#F59E0B] px-1 text-[10px] font-bold text-[#0B1F3A] tabular-nums shadow-sm">
                {totalCount}
              </span>
            )}
          </button>

          <a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg btn-whatsapp px-4 py-2 text-xs font-bold text-white transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            WhatsApp Quote
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg text-[#0B1F3A] bg-[#F0F9FF] hover:bg-[#E0F2FE] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[67px] bottom-0 z-40 overflow-y-auto bg-white border-t border-[#BAE6FD] px-5 py-6">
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
