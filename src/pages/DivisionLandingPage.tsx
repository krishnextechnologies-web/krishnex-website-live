import { Link } from 'react-router-dom';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { DIVISION_BY_ID, DivisionId } from '../data/divisions';
import { getServicesByDivision } from '../data/services';
import { buildWhatsAppUrl, formatQuickWhatsAppMessage } from '../config/whatsapp';
import { SeoHead, buildBreadcrumbSchema, buildFaqSchema } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ImageFrame } from '../components/ImageFrame';
import { FaqAccordion } from '../components/FaqAccordion';
import {
  BuybackEnquiryForm,
  ComponentEnquiryForm,
  GeneralContactForm,
  RentalEnquiryForm,
  RepairBookingForm,
} from '../components/EnquiryForms';

export function DivisionLandingPage({ divisionId }: { divisionId: DivisionId }) {
  const division = DIVISION_BY_ID[divisionId];
  const childServices = getServicesByDivision(divisionId);

  const schemas = [
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: division.name, path: division.path },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: division.name,
      description: division.seoDescription,
      areaServed: { '@type': 'City', name: 'Chennai' },
      provider: { '@type': 'Organization', name: 'KrishNex Technologies' },
    },
    buildFaqSchema(division.faqs),
  ];

  const renderDivisionForm = () => {
    switch (divisionId) {
      case 'rentals':
        return <RentalEnquiryForm />;
      case 'corporate-buyback':
        return <BuybackEnquiryForm />;
      case 'ram-storage':
        return <ComponentEnquiryForm />;
      case 'repairs':
        return <RepairBookingForm />;
      default:
        return <GeneralContactForm defaultTopic={division.name} />;
    }
  };

  return (
    <>
      <SeoHead
        title={division.seoTitle}
        description={division.seoDescription}
        canonicalPath={division.path}
        schemas={schemas}
      />

      {/* Hero */}
      <section className="sky-hero-surface text-white relative w-full max-w-full overflow-x-clip">
        <div className="hero-grid-overlay pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <Breadcrumbs light items={[{ label: 'Home', to: '/' }, { label: division.name }]} />

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 min-w-0 flex flex-col justify-center">
              <p className="font-mono text-xs font-medium text-[#7DD3FC] mb-3">
                Division {division.index}
              </p>
              <h1 className="font-display font-bold tracking-[-0.03em] text-white text-[clamp(1.75rem,4.5vw,3.15rem)] leading-[1.08]">
                {division.heroTitle}
              </h1>
              <p className="mt-4 text-[15px] sm:text-[16px] leading-relaxed text-slate-300">
                {division.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <a
                  href="#division-services"
                  className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full btn-sky-primary px-6 py-3 text-sm font-semibold text-white hover:-translate-y-0.5 sm:whitespace-nowrap text-center"
                >
                  Explore Services
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    formatQuickWhatsAppMessage(division.name, division.whatsappPrompt, [
                      { label: 'Division', value: `${division.index} · ${division.shortName}` },
                    ])
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full btn-glass px-6 py-3 text-sm font-semibold text-white hover:-translate-y-0.5 sm:whitespace-nowrap text-center"
                >
                  <MessageCircle className="w-4 h-4 text-[#34D399] shrink-0" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <div className="h-full max-w-full rounded-[22px] p-1.5 bg-white/[0.04] border border-white/[0.14] shadow-[0_32px_90px_-20px_rgba(14,165,233,0.28)]">
                <ImageFrame
                  imageKey={division.imageKey}
                  loading="eager"
                  alt={division.heroTitle}
                  className="w-full h-64 sm:h-80 lg:h-full rounded-[16px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities + Ideal For */}
      <section className="sky-soft-surface w-full max-w-full overflow-x-clip py-12 sm:py-14 border-b border-[#BAE6FD]">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10">
            <div className="lg:col-span-5 min-w-0">
              <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">Overview</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4A5D7A]">{division.summary}</p>
            </div>
            <div className="lg:col-span-4 min-w-0">
              <h3 className="font-display text-sm font-bold text-[#0B1F3A] mb-3">What We Handle</h3>
              <ul className="space-y-2 text-sm text-[#4A5D7A]">
                {division.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2 min-w-0">
                    <Check className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                    <span className="min-w-0">{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-3 min-w-0">
              <h3 className="font-display text-sm font-bold text-[#0B1F3A] mb-3">Ideal For</h3>
              <ul className="space-y-2 text-sm text-[#4A5D7A]">
                {division.idealFor.map((use) => (
                  <li key={use} className="flex items-start gap-2 min-w-0">
                    <span aria-hidden="true" className="text-[#0284C7] font-bold shrink-0">
                      ·
                    </span>
                    <span className="min-w-0">{use}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* All Dedicated Service Pages inside this Division */}
      <section id="division-services" className="bg-white w-full max-w-full overflow-x-clip py-16 sm:py-20 border-b border-slate-200/70">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 min-w-0">
            <p className="text-xs font-semibold tracking-wide text-[#0284C7] mb-2">
              Dedicated Service Pages
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#050E1D]">
              {division.name} Offerings in Chennai
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {childServices.map((svc) => (
              <article
                key={svc.slug}
                className="group flex flex-col min-w-0 rounded-2xl border border-slate-200/75 bg-white p-6 flex-1 surface-card hover:border-[#38BDF8]"
              >
                <h3 className="font-display text-lg font-bold text-[#050E1D] group-hover:text-[#0284C7] transition-colors">
                  {svc.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52647D] flex-1">
                  {svc.heroSubtitle}
                </p>
                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <Link
                    to={`/services/${svc.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#050E1D] hover:text-[#0284C7]"
                  >
                    Read full details
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      formatQuickWhatsAppMessage(svc.title, svc.whatsappPrompt, [
                        { label: 'Division', value: division.name },
                      ])
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#059669] hover:text-[#047857]"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Form + FAQ */}
      <section className="sky-soft-surface w-full max-w-full overflow-x-clip py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 min-w-0">
              <div className="rounded-3xl bg-white border border-slate-200/75 p-6 sm:p-9 min-w-0">
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#050E1D]">
                  Request a {division.shortName} Quote on WhatsApp
                </h2>
                <p className="mt-1.5 mb-7 text-sm text-[#52647D]">
                  Fill in the details below to open a pre-formatted WhatsApp conversation with our
                  Chennai team.
                </p>
                {renderDivisionForm()}
              </div>
            </div>

            <div className="lg:col-span-5 min-w-0">
              <h2 className="font-display text-2xl font-bold text-[#0B1F3A] mb-5">
                Frequently Asked Questions
              </h2>
              <FaqAccordion items={division.faqs} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
