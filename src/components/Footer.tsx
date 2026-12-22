import { Link } from 'react-router-dom';
import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { MapEmbedCard } from './MapEmbedCard';
import { COMPANY } from '../config/company';
import { DIVISIONS } from '../data/divisions';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../config/whatsapp';

export function Footer() {
  return (
    <footer className="ocean-contrast-surface text-slate-200 w-full max-w-full overflow-x-clip border-t border-white/[0.08]">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/10">
          {/* Brand + Intro */}
          <div className="lg:col-span-4 min-w-0 space-y-5">
            <Link to="/" aria-label={COMPANY.name}>
              <BrandLogo variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              Chennai-based IT hardware partner for laptop &amp; desktop rentals, corporate IT
              buyback, DDR4/DDR5 RAM &amp; SSD trading, pre-owned computer sales, MacBook repairs,
              and office networking solutions.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={`tel:${COMPANY.phoneTel}`}
                className="inline-flex items-center gap-2 rounded-full btn-glass px-4 py-2 text-xs font-semibold text-white tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
                {COMPANY.phoneDisplay}
              </a>
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full btn-sky-primary px-4 py-2 text-xs font-semibold text-white"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Divisions / Services */}
          <div className="lg:col-span-2 min-w-0">
            <h3 className="font-display text-xs font-semibold tracking-wide text-slate-300 mb-4">
              Core Divisions
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {DIVISIONS.map((div) => (
                <li key={div.id}>
                  <Link to={div.path} className="hover:text-white transition-colors">
                    {div.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 min-w-0">
            <h3 className="font-display text-xs font-semibold tracking-wide text-slate-300 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">
                  Products Catalogue
                </Link>
              </li>
              <li>
                <Link to="/services/laptop-rental-chennai" className="hover:text-white transition-colors">
                  Laptop Rental Chennai
                </Link>
              </li>
              <li>
                <Link to="/services/corporate-laptop-buyback-chennai" className="hover:text-white transition-colors">
                  Corporate Buyback
                </Link>
              </li>
              <li>
                <Link to="/services/macbook-repair-chennai" className="hover:text-white transition-colors">
                  MacBook Repair
                </Link>
              </li>
              <li>
                <Link to="/services/computer-amc-chennai" className="hover:text-white transition-colors">
                  Computer AMC
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Address + Hours + Mini Map */}
          <div className="lg:col-span-4 min-w-0 space-y-4">
            <h3 className="font-display text-xs font-semibold tracking-wide text-slate-300">
              West Mambalam Location
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-slate-400 leading-relaxed min-w-0">
              <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" />
              <address className="not-italic min-w-0 break-words">
                {COMPANY.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>

            <MapEmbedCard
              title="KrishNex Technologies West Mambalam Map"
              heightClass="h-28"
              compact
              dark
            />

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span>{COMPANY.businessHours[0].hours}</span>
              <a
                href={COMPANY.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#38BDF8] hover:text-white transition-colors"
              >
                Get Directions
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY.name}. Serving Chennai, Tamil Nadu.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-slate-200 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-slate-200 transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
