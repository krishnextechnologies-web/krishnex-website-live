import { Link } from 'react-router-dom';
import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY } from '../config/company';
import { DIVISIONS } from '../data/divisions';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../config/whatsapp';

export function Footer() {
  return (
    <footer className="ocean-contrast-surface text-slate-100">
      <div className="h-1 w-full bg-gradient-to-r from-[#38BDF8] via-[#0EA5E9] to-[#F59E0B]" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand + Intro */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label={COMPANY.name}>
              <BrandLogo variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-sky-100/85 max-w-sm">
              Chennai-based IT hardware partner for laptop &amp; desktop rentals, corporate IT
              buyback, DDR4/DDR5 RAM &amp; SSD trading, pre-owned computer sales, MacBook repairs,
              and office networking solutions.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={`tel:${COMPANY.phoneTel}`}
                className="inline-flex items-center gap-2 rounded-lg bg-white/10 border border-[#38BDF8]/40 px-4 py-2 text-xs font-bold text-white hover:bg-[#38BDF8] hover:text-[#0B1F3A] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" />
                {COMPANY.phoneDisplay}
              </a>
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg btn-whatsapp px-4 py-2 text-xs font-bold text-white transition-all hover:-translate-y-0.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Divisions / Services */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-[#7DD3FC] mb-4">Core Divisions</h3>
            <ul className="space-y-2.5 text-sm text-sky-100/85">
              {DIVISIONS.map((div) => (
                <li key={div.id}>
                  <Link to={div.path} className="hover:text-[#38BDF8] transition-colors">
                    {div.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-[#7DD3FC] mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-sky-100/85">
              <li>
                <Link to="/" className="hover:text-[#38BDF8] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#38BDF8] transition-colors">
                  Products Catalogue
                </Link>
              </li>
              <li>
                <Link to="/services/laptop-rental-chennai" className="hover:text-[#38BDF8] transition-colors">
                  Laptop Rental Chennai
                </Link>
              </li>
              <li>
                <Link to="/services/corporate-laptop-buyback-chennai" className="hover:text-[#38BDF8] transition-colors">
                  Corporate Buyback
                </Link>
              </li>
              <li>
                <Link to="/services/macbook-repair-chennai" className="hover:text-[#38BDF8] transition-colors">
                  MacBook Repair
                </Link>
              </li>
              <li>
                <Link to="/services/computer-amc-chennai" className="hover:text-[#38BDF8] transition-colors">
                  Computer AMC
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#38BDF8] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#38BDF8] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Address + Hours + Mini Map */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display text-sm font-bold text-[#7DD3FC]">West Mambalam Location</h3>
            <div className="flex items-start gap-2.5 text-sm text-sky-100/90 leading-relaxed">
              <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" />
              <address className="not-italic">
                {COMPANY.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>

            <div className="overflow-hidden rounded-xl border-2 border-[#38BDF8]/35 h-32 bg-[#0E3460] shadow-lg">
              <iframe
                title="KrishNex Technologies West Mambalam Map"
                src={COMPANY.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-sky-100/85">
              <span>{COMPANY.businessHours[0].hours}</span>
              <a
                href={COMPANY.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#FCD34D] hover:text-white transition-colors"
              >
                Get Directions
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-sky-200/75">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY.name}. Serving Chennai, Tamil Nadu.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
