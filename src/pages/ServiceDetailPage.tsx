import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, MapPin, MessageCircle } from 'lucide-react';
import { SERVICE_BY_SLUG } from '../data/services';
import { DIVISION_BY_ID } from '../data/divisions';
import { buildWhatsAppUrl, formatQuickWhatsAppMessage } from '../config/whatsapp';
import { SeoHead, buildBreadcrumbSchema, buildFaqSchema } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ServiceIconGlyph } from '../components/HardwareIcon';
import { FaqAccordion } from '../components/FaqAccordion';
import {
  BuybackEnquiryForm,
  ComponentEnquiryForm,
  GeneralContactForm,
  RentalEnquiryForm,
  RepairBookingForm,
} from '../components/EnquiryForms';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? SERVICE_BY_SLUG[slug] : undefined;

  if (!service) {
    return <NotFoundPage />;
  }

  const division = DIVISION_BY_ID[service.divisionId];
  const related = service.relatedSlugs
    .map((s) => SERVICE_BY_SLUG[s])
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const schemas = [
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: division.name, path: division.path },
      { name: service.title, path: `/services/${service.slug}` },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      serviceType: service.title,
      description: service.seoDescription,
      areaServed: { '@type': 'City', name: 'Chennai' },
      provider: { '@type': 'Organization', name: 'KrishNex Technologies' },
    },
    buildFaqSchema(service.faqs),
  ];

  const renderForm = () => {
    switch (service.formKind) {
      case 'rental':
        return <RentalEnquiryForm />;
      case 'buyback':
        return <BuybackEnquiryForm />;
      case 'component':
        return <ComponentEnquiryForm />;
      case 'repair':
        return <RepairBookingForm />;
      default:
        return <GeneralContactForm defaultTopic={service.title} />;
    }
  };

  return (
    <>
      <SeoHead
        title={service.seoTitle}
        description={service.seoDescription}
        canonicalPath={`/services/${service.slug}`}
        schemas={schemas}
      />

      {/* Hero Banner */}
      <section className="sky-hero-surface text-white relative w-full max-w-full overflow-x-clip">
        <div className="hero-grid-overlay pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <Breadcrumbs
            light
            items={[
              { label: 'Home', to: '/' },
              { label: division.name, to: division.path },
              { label: service.shortTitle },
            ]}
          />

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 min-w-0 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-wide text-[#7DD3FC] mb-3">
                {division.name} · Chennai
              </p>
              <h1 className="font-display font-bold tracking-[-0.03em] text-white text-[clamp(1.75rem,4.5vw,3rem)] leading-[1.1]">
                {service.h1}
              </h1>
              <p className="mt-4 text-[15px] sm:text-[16px] leading-relaxed text-slate-300 max-w-2xl">
                {service.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <a
                  href="#enquiry-form"
                  className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full btn-sky-primary px-6 py-3 text-sm font-semibold text-white hover:-translate-y-0.5 sm:whitespace-nowrap text-center"
                >
                  Fill Enquiry Form
                </a>
                <a
                  href={buildWhatsAppUrl(
                    formatQuickWhatsAppMessage(service.title, service.whatsappPrompt, [
                      { label: 'Division', value: division.name },
                    ])
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full btn-glass px-6 py-3 text-sm font-semibold text-white hover:-translate-y-0.5 sm:whitespace-nowrap text-center"
                >
                  <MessageCircle className="w-4 h-4 text-[#34D399] shrink-0" />
                  Enquire on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 min-w-0 flex items-center">
              <div className="w-full rounded-[22px] p-6 sm:p-7 bg-white/[0.06] border border-white/[0.14] space-y-5">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#38BDF8]/15 border border-[#38BDF8]/30 text-[#7DD3FC]">
                    <ServiceIconGlyph divisionId={service.divisionId} slug={service.slug} className="w-5 h-5" />
                  </span>
                  <span className="font-mono text-xs text-[#7DD3FC] tabular-nums">
                    Division {division.index}
                  </span>
                </div>
                <dl className="divide-y divide-white/10 text-sm">
                  {service.serviceNotes.slice(0, 3).map((note) => (
                    <div key={note.label} className="py-3 first:pt-0 last:pb-0">
                      <dt className="text-[11px] font-semibold tracking-wide text-[#7DD3FC]">
                        {note.label}
                      </dt>
                      <dd className="mt-1 text-slate-200 leading-snug break-words">{note.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white w-full max-w-full overflow-x-clip py-12 sm:py-14 lg:py-20 border-b border-[#DDE7F2]">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-8 min-w-0 space-y-10">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                  About This Service
                </h2>
                <div className="mt-4 space-y-4 text-[15.5px] leading-relaxed text-[#4A5D7A] break-words">
                  {service.overview.map((para) => (
                    <p key={para.slice(0, 32)}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#DDE7F2]">
                <div className="min-w-0">
                  <h2 className="font-display text-lg font-bold text-[#0B1F3A] mb-3.5">
                    Key Benefits
                  </h2>
                  <ul className="space-y-2.5 text-sm text-[#4A5D7A]">
                    {service.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 min-w-0">
                        <Check className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                        <span className="min-w-0">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="min-w-0">
                  <h2 className="font-display text-lg font-bold text-[#0B1F3A] mb-3.5">
                    Who We Serve
                  </h2>
                  <ul className="space-y-2.5 text-sm text-[#4A5D7A]">
                    {service.customerTypes.map((c) => (
                      <li key={c} className="flex items-start gap-2.5 min-w-0">
                        <span aria-hidden="true" className="text-[#0284C7] font-bold shrink-0">
                          ·
                        </span>
                        <span className="min-w-0">{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-[#DDE7F2]">
                <h2 className="font-display text-2xl font-bold text-[#0B1F3A] mb-5">
                  Frequently Asked Questions
                </h2>
                <FaqAccordion items={service.faqs} />
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 min-w-0 space-y-6">
              <div className="rounded-xl bg-[#F0F9FF] border border-[#DDE7F2] p-5 sm:p-6 space-y-4">
                <h2 className="font-display text-base font-bold text-[#0B1F3A]">
                  Service Information
                </h2>
                <dl className="divide-y divide-[#DDE7F2] text-sm">
                  {service.serviceNotes.map((note) => (
                    <div key={note.label} className="py-3 first:pt-0 last:pb-0">
                      <dt className="text-xs font-semibold text-[#0284C7]">{note.label}</dt>
                      <dd className="mt-1 text-[#172B4D] leading-snug break-words">{note.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-xl border border-[#DDE7F2] p-5 sm:p-6 space-y-3">
                <div className="flex items-center gap-2 text-[#0B1F3A] font-display text-sm font-bold">
                  <MapPin className="w-4 h-4 text-[#0284C7] shrink-0" />
                  Chennai Service Relevance
                </div>
                <p className="text-sm leading-relaxed text-[#4A5D7A] break-words">{service.localityNote}</p>
              </div>

              <div className="rounded-2xl sky-band-surface text-white p-6 space-y-4">
                <h3 className="font-display text-base font-bold">Need a quick quote?</h3>
                <p className="text-xs leading-relaxed text-slate-300">
                  Message our team directly on WhatsApp to confirm live availability, pricing, and
                  scheduling.
                </p>
                <a
                  href={buildWhatsAppUrl(
                    formatQuickWhatsAppMessage(service.title, service.whatsappPrompt, [
                      { label: 'Division', value: division.name },
                    ])
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full btn-sky-primary px-4 py-2.5 text-xs font-semibold text-white"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section id="enquiry-form" className="sky-soft-surface w-full max-w-full overflow-x-clip py-16 sm:py-20 border-b border-slate-200/70">
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-slate-200/75 p-6 sm:p-9 min-w-0">
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#050E1D]">
              Enquire for {service.shortTitle}
            </h2>
            <p className="mt-1.5 mb-7 text-sm text-[#52647D]">
              Submit your requirements below to generate a pre-filled WhatsApp enquiry.
            </p>
            {renderForm()}
          </div>
        </div>
      </section>

      {/* Related Services */}
      {related.length > 0 && (
        <section className="bg-white w-full max-w-full overflow-x-clip py-12 sm:py-14">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-[#0B1F3A] mb-6">
              Related Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  className="group min-w-0 rounded-xl border border-[#DDE7F2] p-5 transition-all hover:border-[#38BDF8] hover:shadow-sm"
                >
                  <h3 className="font-display text-sm font-bold text-[#0B1F3A] group-hover:text-[#0284C7] break-words">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#4A5D7A] line-clamp-2">{item.heroSubtitle}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7]">
                    View page
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
