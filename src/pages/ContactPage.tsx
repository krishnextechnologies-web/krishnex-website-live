import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MapEmbedCard } from '../components/MapEmbedCard';
import { GeneralContactForm } from '../components/EnquiryForms';
import { COMPANY } from '../config/company';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../config/whatsapp';

export function ContactPage() {
  return (
    <>
      <SeoHead
        title="Contact Us – KrishNex Technologies, West Mambalam, Chennai"
        description="Visit or contact KrishNex Technologies at 78, Brindavan Street, West Mambalam, Chennai – 600033. Call or WhatsApp +91 96006 37749 for rentals, buyback, RAM, repairs & networking."
        canonicalPath="/contact"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact Us', path: '/contact' },
          ]),
        ]}
      />

      <section className="sky-hero-surface text-white relative w-full max-w-full overflow-x-clip py-12 sm:py-16 lg:py-20">
        <div className="hero-grid-overlay pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />
          <div className="mt-6 max-w-2xl min-w-0">
            <h1 className="font-display font-bold tracking-[-0.03em] text-white text-[clamp(1.75rem,4.5vw,3rem)] leading-[1.1]">
              Contact {COMPANY.name}
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
              Reach our West Mambalam team directly by phone or WhatsApp for quotations, technical
              enquiries, corporate buyback evaluations, or repair bookings.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white w-full max-w-full overflow-x-clip py-12 sm:py-14 lg:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Contact Details */}
            <div className="lg:col-span-5 min-w-0 space-y-8">
              <div className="space-y-5">
                <div className="flex items-start gap-3 min-w-0">
                  <MapPin className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <h2 className="font-display text-sm font-bold text-[#0B1F3A]">Office Address</h2>
                    <address className="not-italic mt-1 text-sm text-[#4A5D7A] leading-relaxed break-words">
                      {COMPANY.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                    <a
                      href={COMPANY.googleMapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] hover:underline"
                    >
                      Get Directions on Google Maps
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-5 border-t border-[#EEF3F8] min-w-0">
                  <Phone className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <h2 className="font-display text-sm font-bold text-[#0B1F3A]">Phone</h2>
                    <a
                      href={`tel:${COMPANY.phoneTel}`}
                      className="mt-1 inline-block text-sm font-medium text-[#172B4D] hover:text-[#0284C7] tabular-nums break-words"
                    >
                      {COMPANY.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-5 border-t border-[#EEF3F8] min-w-0">
                  <MessageCircle className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <h2 className="font-display text-sm font-bold text-[#0B1F3A]">WhatsApp</h2>
                    <p className="mt-1 text-sm text-[#4A5D7A]">
                      Fastest channel for availability checks, quotes, and repair booking.
                    </p>
                    <a
                      href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-lg btn-whatsapp px-4 py-2.5 text-xs font-bold text-white transition-all hover:-translate-y-0.5 text-center"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>Chat on WhatsApp ({COMPANY.phoneDisplay})</span>
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-5 border-t border-[#EEF3F8] min-w-0">
                  <Clock className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <h2 className="font-display text-sm font-bold text-[#0B1F3A]">Business Hours</h2>
                    <p className="mt-1 text-xs text-[#4A5D7A] leading-relaxed">
                      {COMPANY.businessHoursNote}
                    </p>
                    <dl className="mt-2.5 divide-y divide-[#EEF3F8] text-xs">
                      {COMPANY.businessHours.map((row) => (
                        <div key={row.day} className="flex flex-wrap justify-between gap-x-4 gap-y-0.5 py-1.5">
                          <dt className="text-[#172B4D] font-medium">{row.day}</dt>
                          <dd className="text-[#4A5D7A]">{row.hours}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7 min-w-0">
              <div className="rounded-3xl bg-[#F4F8FC] border border-slate-200/75 p-6 sm:p-9 min-w-0">
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#050E1D]">
                  Send an Enquiry via WhatsApp
                </h2>
                <p className="mt-1.5 mb-7 text-sm text-[#52647D]">
                  Complete the fields below to open a structured message directly in WhatsApp.
                </p>
                <GeneralContactForm />
              </div>
            </div>
          </div>

          {/* Full Width Map */}
          <div className="mt-14 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#050E1D]">
              Find Us in West Mambalam, Chennai
            </h2>
            <MapEmbedCard
              title="Google Map – KrishNex Technologies, 78 Brindavan Street, West Mambalam, Chennai"
              heightClass="h-72 sm:h-96"
            />
            <p className="text-xs text-[#4A5D7A]">
              Chennai-wide service coverage (rentals, corporate buyback pickup, and office
              networking) is subject to service type, volume, and scheduling availability.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
