import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ImageFrame } from '../components/ImageFrame';
import { COMPANY } from '../config/company';
import { DIVISIONS } from '../data/divisions';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../config/whatsapp';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About KrishNex Technologies – Chennai IT Hardware Solutions"
        description="Learn about KrishNex Technologies in West Mambalam, Chennai—spanning IT rentals, corporate buyback, RAM & SSD trading, pre-owned computer sales, repairs, and networking."
        canonicalPath="/about"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About Us', path: '/about' },
          ]),
        ]}
      />

      <section className="sky-hero-surface text-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs light items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-bold text-[#7DD3FC] mb-2">About Us · Chennai</p>
              <h1 className="font-display font-extrabold tracking-tight text-white text-[clamp(2rem,3.5vw,3rem)] leading-[1.1]">
                One Dependable IT Hardware Partner in West Mambalam
              </h1>
              <p className="mt-4 text-[16px] leading-relaxed text-sky-100/90">
                {COMPANY.name} operates from {COMPANY.addressSingleLine}, helping Chennai
                businesses, startups, institutes, and individual users source, rent, upgrade,
                maintain, and liquidate computing hardware with clarity.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-sky-100/85">
                Rather than publishing artificial online discounts, invented review scores, or
                stale stock counts, every enquiry is handled directly against real hardware
                availability and practical technical assessment through WhatsApp and phone.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg btn-whatsapp px-6 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  Connect on WhatsApp
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg btn-amber-cta px-5 py-3 text-sm font-extrabold text-[#0B1F3A] transition-all hover:-translate-y-0.5"
                >
                  Visit &amp; Contact
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full rounded-2xl p-1.5 bg-gradient-to-br from-[#38BDF8]/80 via-[#06B6D4]/50 to-[#FBBF24]/50 shadow-2xl">
                <ImageFrame
                  imageKey="heroSuite"
                  loading="eager"
                  alt="KrishNex Technologies IT hardware range including laptops, MacBooks, desktops, tiny PCs, and servers"
                  className="w-full h-72 sm:h-96 lg:h-full rounded-[13px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sky-soft-surface py-16 border-b border-[#BAE6FD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-3xl font-bold text-[#0B1F3A]">
              Our Six Operating Divisions
            </h2>
            <p className="mt-2 text-sm text-[#4A5D7A]">
              Structured so procurement teams, IT admins, and individual customers reach the right
              specialist immediately.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIVISIONS.map((div) => (
              <Link
                key={div.id}
                to={div.path}
                className="group rounded-xl bg-white border border-[#DDE7F2] p-6 hover:border-[#38BDF8] transition-all"
              >
                <span className="font-mono text-xs text-[#0284C7]">{div.index}.</span>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#0B1F3A] group-hover:text-[#0284C7]">
                  {div.name}
                </h3>
                <p className="mt-2 text-sm text-[#4A5D7A] leading-relaxed">{div.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7]">
                  Explore division
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
            How We Work With You
          </h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-8 border-t border-[#DDE7F2] pt-8">
            <div>
              <span className="font-mono text-xs text-[#0284C7]">Step 01</span>
              <h3 className="mt-2 font-display text-base font-bold text-[#0B1F3A]">
                Share Your Need
              </h3>
              <p className="mt-2 text-sm text-[#4A5D7A] leading-relaxed">
                Send your device spec, rental quantity, buyback asset list, component model, or
                repair symptom via WhatsApp.
              </p>
            </div>
            <div>
              <span className="font-mono text-xs text-[#0284C7]">Step 02</span>
              <h3 className="mt-2 font-display text-base font-bold text-[#0B1F3A]">
                Honest Verification
              </h3>
              <p className="mt-2 text-sm text-[#4A5D7A] leading-relaxed">
                We check live inventory, compatibility, or physical diagnostics before confirming
                quotation and terms.
              </p>
            </div>
            <div>
              <span className="font-mono text-xs text-[#0284C7]">Step 03</span>
              <h3 className="mt-2 font-display text-base font-bold text-[#0B1F3A]">
                Clear Execution
              </h3>
              <p className="mt-2 text-sm text-[#4A5D7A] leading-relaxed">
                Proceed with West Mambalam handover or scheduled Chennai pickup/delivery based on
                service scope.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
