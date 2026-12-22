import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, MapPin, MessageCircle } from 'lucide-react';
import { SERVICE_BY_SLUG } from '../data/services';
import { DIVISION_BY_ID } from '../data/divisions';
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
      <section className="sky-hero-surface text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Breadcrumbs
            light
            items={[
              { label: 'Home', to: '/' },
              { label: division.name, to: division.path },
              { label: service.shortTitle },
            ]}
          />

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-bold text-[#7DD3FC] mb-2">
                {division.name} · Chennai
              </p>
              <h1 className="font-display font-extrabold tracking-tight text-white text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.12]">
                {service.h1}
              </h1>
              <p className="mt-4 text-[16px] leading-relaxed text-sky-100/90 max-w-2xl">
                {service.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(service.whatsappPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg btn-whatsapp px-6 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  Enquire on WhatsApp
                </a>
                <a
                  href="#enquiry-form"
                  className="inline-flex items-center gap-2 rounded-lg btn-amber-cta px-5 py-3 text-sm font-extrabold text-[#0B1F3A] transition-all hover:-translate-y-0.5 whitespace-nowrap"
                >
                  Fill Enquiry Form
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full rounded-2xl p-1.5 bg-gradient-to-br from-[#38BDF8]/80 via-[#06B6D4]/50 to-[#FBBF24]/50 shadow-2xl">
                <ImageFrame
                  imageKey={service.imageKey}
                  loading="eager"
                  alt={service.title}
                  className="w-full h-64 sm:h-72 lg:h-full rounded-[13px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-14 lg:py-20 border-b border-[#DDE7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-10">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                  About This Service
                </h2>
                <div className="mt-4 space-y-4 text-[15.5px] leading-relaxed text-[#4A5D7A]">
                  {service.overview.map((para) => (
                    <p key={para.slice(0, 32)}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#DDE7F2]">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#0B1F3A] mb-3.5">
                    Key Benefits
                  </h2>
                  <ul className="space-y-2.5 text-sm text-[#4A5D7A]">
                    {service.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="font-display text-lg font-bold text-[#0B1F3A] mb-3.5">
                    Who We Serve
                  </h2>
                  <ul className="space-y-2.5 text-sm text-[#4A5D7A]">
                    {service.customerTypes.map((c) => (
                      <li key={c} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="text-[#0284C7] font-bold">
                          ·
                        </span>
                        <span>{c}</span>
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
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-xl bg-[#F0F9FF] border border-[#DDE7F2] p-6 space-y-4">
                <h2 className="font-display text-base font-bold text-[#0B1F3A]">
                  Service Information
                </h2>
                <dl className="divide-y divide-[#DDE7F2] text-sm">
                  {service.serviceNotes.map((note) => (
                    <div key={note.label} className="py-3 first:pt-0 last:pb-0">
                      <dt className="text-xs font-semibold text-[#0284C7]">{note.label}</dt>
                      <dd className="mt-1 text-[#172B4D] leading-snug">{note.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-xl border border-[#DDE7F2] p-6 space-y-3">
                <div className="flex items-center gap-2 text-[#0B1F3A] font-display text-sm font-bold">
                  <MapPin className="w-4 h-4 text-[#0284C7]" />
                  Chennai Service Relevance
                </div>
                <p className="text-sm leading-relaxed text-[#4A5D7A]">{service.localityNote}</p>
              </div>

              <div className="rounded-xl sky-band-surface text-white p-6 space-y-4 shadow-lg">
                <h3 className="font-display text-base font-extrabold">Need a quick quote?</h3>
                <p className="text-xs leading-relaxed text-sky-50">
                  Message our team directly on WhatsApp to confirm live availability, pricing, and
                  scheduling.
                </p>
                <a
                  href={buildWhatsAppUrl(service.whatsappPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg btn-whatsapp px-4 py-2.5 text-xs font-bold text-white transition-all"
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
      <section id="enquiry-form" className="sky-soft-surface py-16 border-b border-[#BAE6FD]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-white border border-[#BAE6FD] shadow-[0_14px_38px_-18px_rgba(2,132,199,0.28)] overflow-hidden">
            <div className="h-1.5 w-full bg-gradient-to-r from-[#0EA5E9] via-[#38BDF8] to-[#2563EB]" />
            <div className="p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                Enquire for {service.shortTitle}
              </h2>
              <p className="mt-1.5 mb-6 text-sm text-[#3F5575]">
                Submit your requirements below to generate a pre-filled WhatsApp enquiry.
              </p>
              {renderForm()}
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      {related.length > 0 && (
        <section className="bg-white py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-[#0B1F3A] mb-6">
              Related Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  className="group rounded-xl border border-[#DDE7F2] p-5 transition-all hover:border-[#38BDF8] hover:shadow-sm"
                >
                  <h3 className="font-display text-sm font-bold text-[#0B1F3A] group-hover:text-[#0284C7]">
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
