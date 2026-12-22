import { Link } from 'react-router-dom';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { DIVISION_BY_ID, DivisionId } from '../data/divisions';
import { getServicesByDivision } from '../data/services';
import { buildWhatsAppUrl } from '../config/whatsapp';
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
      <section className="sky-hero-surface text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Breadcrumbs light items={[{ label: 'Home', to: '/' }, { label: division.name }]} />

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="font-mono text-xs font-bold text-[#7DD3FC] mb-2">
                Division {division.index}
              </p>
              <h1 className="font-display font-extrabold tracking-tight text-white text-[clamp(2rem,3.6vw,3rem)] leading-[1.1]">
                {division.heroTitle}
              </h1>
              <p className="mt-4 text-[16px] leading-relaxed text-sky-100/90">
                {division.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(division.whatsappPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg btn-whatsapp px-6 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Enquiry
                </a>
                <a
                  href="#division-services"
                  className="inline-flex items-center gap-2 rounded-lg btn-amber-cta px-5 py-3 text-sm font-extrabold text-[#0B1F3A] transition-all hover:-translate-y-0.5 whitespace-nowrap"
                >
                  Explore Services
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full rounded-2xl p-1.5 bg-gradient-to-br from-[#38BDF8]/80 via-[#06B6D4]/50 to-[#FBBF24]/50 shadow-2xl">
                <ImageFrame
                  imageKey={division.imageKey}
                  loading="eager"
                  alt={division.heroTitle}
                  className="w-full h-64 sm:h-80 lg:h-full rounded-[13px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities + Ideal For */}
      <section className="sky-soft-surface py-14 border-b border-[#BAE6FD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">Overview</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4A5D7A]">{division.summary}</p>
            </div>
            <div className="lg:col-span-4">
              <h3 className="font-display text-sm font-bold text-[#0B1F3A] mb-3">What We Handle</h3>
              <ul className="space-y-2 text-sm text-[#4A5D7A]">
                {division.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold text-[#0B1F3A] mb-3">Ideal For</h3>
              <ul className="space-y-2 text-sm text-[#4A5D7A]">
                {division.idealFor.map((use) => (
                  <li key={use} className="flex items-start gap-2">
                    <span aria-hidden="true" className="text-[#0284C7] font-bold">
                      ·
                    </span>
                    <span>{use}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* All Dedicated Service Pages inside this Division */}
      <section id="division-services" className="bg-white py-16 border-b border-[#BAE6FD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold text-[#0284C7] mb-2">Dedicated Service Pages</p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
              {division.name} Offerings in Chennai
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {childServices.map((svc) => (
              <article
                key={svc.slug}
                className="group flex flex-col rounded-xl border border-[#CBE2F7] bg-gradient-to-b from-white to-[#F0F9FF]/50 overflow-hidden shadow-[0_6px_20px_-14px_rgba(2,132,199,0.22)] transition-all hover:-translate-y-1 hover:border-[#0EA5E9] hover:shadow-lg"
              >
                <div className="h-1 w-full bg-gradient-to-r from-[#0EA5E9] to-[#2563EB]" />
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display text-lg font-bold text-[#0B1F3A] group-hover:text-[#0284C7] transition-colors">
                    {svc.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3F5575] flex-1">
                    {svc.heroSubtitle}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#DBEAFE] flex items-center justify-between gap-2">
                    <Link
                      to={`/services/${svc.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0284C7] hover:text-[#0B1F3A]"
                    >
                      Read full details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(svc.whatsappPrompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#059669] hover:text-[#047857]"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Form + FAQ */}
      <section className="sky-soft-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-[#BAE6FD] shadow-[0_14px_38px_-18px_rgba(2,132,199,0.28)] overflow-hidden">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#0EA5E9] via-[#38BDF8] to-[#2563EB]" />
                <div className="p-6 sm:p-8">
                  <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                    Request a {division.shortName} Quote on WhatsApp
                  </h2>
                  <p className="mt-1.5 mb-6 text-sm text-[#3F5575]">
                    Fill in the details below to open a pre-formatted WhatsApp conversation with our
                    Chennai team.
                  </p>
                  {renderDivisionForm()}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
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
