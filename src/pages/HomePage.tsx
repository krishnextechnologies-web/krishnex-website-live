import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Cpu,
  ExternalLink,
  HardDrive,
  Laptop,
  MapPin,
  MessageCircle,
  Network,
  Phone,
  RefreshCw,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ImageFrame } from '../components/ImageFrame';
import { GeneralContactForm, RentalEnquiryForm } from '../components/EnquiryForms';
import { COMPANY } from '../config/company';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../config/whatsapp';
import { DIVISIONS, DivisionId } from '../data/divisions';
import { getCoreSolutions } from '../data/services';
import { CATALOG_ITEMS } from '../data/catalog';

const USED_SHOWCASE_IDS = [
  'cat-used-business-laptop',
  'cat-used-desktop-tower',
  'cat-used-macbook-pro',
  'cat-used-rack-server',
  'cat-refurb-workstation',
];

const DIVISION_STYLE: Record<
  DivisionId,
  { icon: typeof Laptop; iconBg: string; topBar: string; hoverBorder: string; linkText: string }
> = {
  rentals: {
    icon: Laptop,
    iconBg: 'bg-gradient-to-br from-[#0EA5E9] to-[#2563EB]',
    topBar: 'from-[#0EA5E9] to-[#2563EB]',
    hoverBorder: 'hover:border-[#0EA5E9]',
    linkText: 'text-[#0284C7]',
  },
  'corporate-buyback': {
    icon: RefreshCw,
    iconBg: 'bg-gradient-to-br from-[#F59E0B] to-[#EA580C]',
    topBar: 'from-[#FBBF24] to-[#EA580C]',
    hoverBorder: 'hover:border-[#F59E0B]',
    linkText: 'text-[#D97706]',
  },
  'ram-storage': {
    icon: Cpu,
    iconBg: 'bg-gradient-to-br from-[#06B6D4] to-[#0284C7]',
    topBar: 'from-[#22D3EE] to-[#0284C7]',
    hoverBorder: 'hover:border-[#06B6D4]',
    linkText: 'text-[#0891B2]',
  },
  'used-computers': {
    icon: HardDrive,
    iconBg: 'bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8]',
    topBar: 'from-[#38BDF8] to-[#1D4ED8]',
    hoverBorder: 'hover:border-[#3B82F6]',
    linkText: 'text-[#2563EB]',
  },
  repairs: {
    icon: Wrench,
    iconBg: 'bg-gradient-to-br from-[#10B981] to-[#0D9488]',
    topBar: 'from-[#34D399] to-[#0D9488]',
    hoverBorder: 'hover:border-[#10B981]',
    linkText: 'text-[#059669]',
  },
  networking: {
    icon: Network,
    iconBg: 'bg-gradient-to-br from-[#0284C7] to-[#4F46E5]',
    topBar: 'from-[#38BDF8] to-[#4F46E5]',
    hoverBorder: 'hover:border-[#4F46E5]',
    linkText: 'text-[#4F46E5]',
  },
};

const RENTAL_USE_CASES = [
  'Corporate employee onboarding',
  'IT companies and engineering teams',
  'Early-stage and scaling startups',
  'Educational institutions & exam labs',
  'Training centres and bootcamps',
  'Temporary project deployments',
  'Events, conferences & exhibitions',
];

const BUYBACK_POINTS = [
  'Bulk procurement across laptops, desktops, MacBooks, workstations, and servers',
  'Office IT asset clearance and floor decommissioning',
  'Employee laptop replacement and fleet refresh buyouts',
  'Corporate IT hardware liquidation with transparent evaluation',
  'Direct quotations with Chennai-wide collection subject to assessment',
];

const WHY_CHOOSE_US = [
  {
    title: 'Chennai-Based Hardware Hub',
    body: 'Located in West Mambalam with practical reach across T. Nagar, Guindy, OMR, Ambattur, and surrounding Chennai corridors.',
    accent: 'from-[#0EA5E9] to-[#2563EB]',
  },
  {
    title: 'Corporate & Bulk Procurement',
    body: 'Structured support for multi-seat rentals, office asset buybacks, and matched hardware supply without multi-layer broker friction.',
    accent: 'from-[#F59E0B] to-[#EA580C]',
  },
  {
    title: 'Six Divisions, One Partner',
    body: 'Rentals, buyback, RAM & storage trading, pre-owned sales, repairs, and office networking coordinated under one accountable team.',
    accent: 'from-[#06B6D4] to-[#0284C7]',
  },
  {
    title: 'RAM & Storage Depth',
    body: 'Active buying and selling of DDR4, DDR5, laptop/desktop/server memory, NVMe SSDs, SATA SSDs, and enterprise drives.',
    accent: 'from-[#3B82F6] to-[#4F46E5]',
  },
  {
    title: 'MacBook & Component Repair',
    body: 'Focused diagnostics for Windows laptops, desktop towers, MacBook displays, logic boards, batteries, keyboards, and upgrades.',
    accent: 'from-[#10B981] to-[#0D9488]',
  },
  {
    title: 'Direct WhatsApp Communication',
    body: 'No ticket black holes or fake stock counters—every quote, spec check, and booking happens directly with our team on WhatsApp.',
    accent: 'from-[#0284C7] to-[#38BDF8]',
  },
];

const RAM_CATEGORIES = [
  { label: 'DDR4 Desktop RAM', slug: 'desktop-ram-chennai', note: 'UDIMM · Single & bulk' },
  { label: 'DDR4 Laptop RAM', slug: 'laptop-ram-chennai', note: 'SO-DIMM · Upgrade & buyback' },
  { label: 'DDR4 Server RAM', slug: 'server-ram-chennai', note: 'ECC / RDIMM · Enterprise' },
  { label: 'DDR5 Desktop RAM', slug: 'ddr5-ram-buying-selling', note: 'High-speed workstation' },
  { label: 'DDR5 Laptop RAM', slug: 'ddr5-ram-buying-selling', note: 'Modern SO-DIMM modules' },
  { label: 'DDR5 Server RAM', slug: 'server-ram-chennai', note: 'Next-gen server RDIMM' },
];

const STORAGE_CATEGORIES = [
  { label: 'NVMe M.2 SSD', slug: 'nvme-ssd-chennai', note: 'PCIe Gen3 & Gen4 drives' },
  { label: 'SATA SSD', slug: 'sata-ssd-chennai', note: '2.5" laptop & desktop upgrades' },
  { label: 'Internal Hard Disks', slug: 'hard-disks-chennai', note: '3.5" & 2.5" SATA HDDs' },
  { label: 'External Hard Disks', slug: 'hard-disks-chennai', note: 'Portable USB backup storage' },
  { label: 'Enterprise Storage Drives', slug: 'hard-disks-chennai', note: 'High-duty SATA / SAS' },
];

export function HomePage() {
  const coreSolutions = getCoreSolutions();
  const usedShowcase = CATALOG_ITEMS.filter((item) => USED_SHOWCASE_IDS.includes(item.id));

  return (
    <>
      <SeoHead
        title="KrishNex Technologies – IT Hardware, Rentals & Buyback in Chennai"
        description="Complete IT hardware solutions in West Mambalam, Chennai. Laptop & desktop rentals, corporate IT buyback, DDR4/DDR5 RAM & SSD trading, used computers, MacBook repair, and networking."
        canonicalPath="/"
      />

      {/* 1. VIBRANT SKY-BLUE HERO SECTION */}
      <section className="sky-hero-surface text-white relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-bold tracking-wide text-[#7DD3FC] mb-3">
                West Mambalam, Chennai · Complete IT Hardware Partner
              </p>
              <h1 className="font-display font-extrabold tracking-tight text-white text-[clamp(2.35rem,4.2vw,3.65rem)] leading-[1.07]">
                Complete IT Hardware Solutions.{' '}
                <span className="bg-gradient-to-r from-[#7DD3FC] via-[#38BDF8] to-[#FCD34D] bg-clip-text text-transparent">
                  All Under One Roof.
                </span>
              </h1>
              <p className="mt-5 text-[16.5px] leading-relaxed text-sky-100/90 max-w-xl">
                From Laptop &amp; Desktop Rentals to Corporate IT Buyback, Computer Hardware Sales,
                Genuine Components and Professional IT Services — We Power Your Business with
                Reliable Technology Solutions.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#divisions"
                  className="inline-flex items-center gap-2 rounded-lg btn-amber-cta px-6 py-3.5 text-sm font-extrabold text-[#0B1F3A] transition-all hover:-translate-y-0.5 whitespace-nowrap"
                >
                  Explore Our Solutions
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg btn-whatsapp px-6 py-3.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  Get a WhatsApp Quote
                </a>
              </div>

              <div className="mt-9 pt-6 border-t border-white/20 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-sky-100">
                <span>Laptops &amp; MacBooks</span>
                <span aria-hidden="true" className="text-[#38BDF8]">·</span>
                <span>Desktops &amp; Tiny PCs</span>
                <span aria-hidden="true" className="text-[#38BDF8]">·</span>
                <span>DDR4 / DDR5 &amp; NVMe</span>
                <span aria-hidden="true" className="text-[#38BDF8]">·</span>
                <span>Servers &amp; LAN</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full rounded-2xl p-1.5 bg-gradient-to-br from-[#38BDF8]/80 via-[#06B6D4]/50 to-[#FBBF24]/50 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.5)]">
                <ImageFrame
                  imageKey="heroSuite"
                  loading="eager"
                  alt="Enterprise IT hardware suite featuring business laptop, MacBook, tiny PC, ultrawide monitor workstation, and rackmount server"
                  className="w-full h-72 sm:h-96 lg:h-full rounded-[13px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SIX MAJOR BUSINESS DIVISIONS */}
      <section id="divisions" className="sky-soft-surface py-16 lg:py-20 border-b border-[#BAE6FD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold text-[#0284C7] mb-2">Six Focused Divisions</p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
              Structured IT Hardware &amp; Service Capabilities
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#3F5575]">
              Jump directly to the division matching your business or personal requirement—backed
              by dedicated SEO pages and instant WhatsApp support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIVISIONS.map((div) => {
              const style = DIVISION_STYLE[div.id];
              const Icon = style.icon;
              return (
                <Link
                  key={div.id}
                  to={div.path}
                  className={`group flex flex-col justify-between rounded-xl bg-white border border-[#CBE2F7] overflow-hidden shadow-[0_6px_24px_-12px_rgba(2,132,199,0.2)] transition-all duration-200 hover:-translate-y-1 ${style.hoverBorder} hover:shadow-[0_18px_36px_-14px_rgba(2,132,199,0.32)]`}
                >
                  <div className={`h-1.5 w-full bg-gradient-to-r ${style.topBar}`} />
                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-sm ${style.iconBg}`}
                        >
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#7A94B2] tabular-nums">
                          {div.index}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#0B1F3A] group-hover:text-[#0284C7] transition-colors">
                        {div.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#3F5575]">{div.tagline}</p>
                    </div>
                    <div className={`mt-6 pt-4 border-t border-[#E0F2FE] inline-flex items-center gap-1.5 text-sm font-bold ${style.linkText}`}>
                      Open division page
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. OUR CORE SOLUTIONS (12 CARDS) */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold text-[#0284C7] mb-2">Core Services</p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
                Our Core Solutions
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#3F5575]">
                Explore our twelve primary hardware, trading, rental, repair, and networking
                offerings across Chennai.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-lg btn-sky-primary px-5 py-2.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              Browse Product Catalogue
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {coreSolutions.map((svc) => (
              <article
                key={svc.slug}
                className="group flex flex-col rounded-xl bg-gradient-to-b from-white to-[#F0F9FF]/60 border border-[#CBE2F7] overflow-hidden shadow-[0_4px_18px_-10px_rgba(2,132,199,0.2)] transition-all duration-200 hover:-translate-y-1 hover:border-[#0EA5E9] hover:shadow-[0_16px_32px_-12px_rgba(14,165,233,0.34)]"
              >
                <div className="relative">
                  <ImageFrame
                    imageKey={svc.imageKey}
                    alt={svc.title}
                    className="aspect-[4/3] border-b border-[#BAE6FD]"
                    imgClassName="group-hover:scale-[1.05]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="font-mono text-[11px] font-semibold text-[#0284C7] tabular-nums">
                    {String(svc.featuredCoreCard?.order ?? 1).padStart(2, '0')} · {svc.divisionId.replace('-', ' ')}
                  </span>
                  <h3 className="mt-1.5 font-display text-[17px] font-bold text-[#0B1F3A] leading-snug group-hover:text-[#0284C7] transition-colors">
                    {svc.shortTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3F5575] flex-1">
                    {svc.featuredCoreCard?.summary}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#DBEAFE] flex items-center justify-between gap-2">
                    <Link
                      to={`/services/${svc.slug}`}
                      className="text-xs font-bold text-[#0284C7] hover:text-[#0B1F3A] inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      Explore More
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(svc.whatsappPrompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-[#059669] hover:text-[#047857] inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Enquire
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LAPTOP & DESKTOP RENTALS + ENQUIRY FORM */}
      <section className="sky-soft-surface py-16 lg:py-24 border-y border-[#BAE6FD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-bold text-[#0284C7] mb-2">Laptop &amp; Desktop Rentals</p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
                  Flexible Systems Ready for Every Business Timeline
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#3F5575]">
                  Deploy business laptops, high-performance systems, desktop computers, MacBooks,
                  compact Tiny PCs, workstations, and servers—sized to your exact duration.
                </p>
              </div>

              <div className="rounded-xl p-1 bg-gradient-to-br from-[#38BDF8] to-[#2563EB] shadow-md">
                <ImageFrame
                  imageKey="rentalFleet"
                  alt="Corporate laptop and desktop rental fleet prepared for onboarding"
                  className="aspect-[4/3] rounded-[10px]"
                />
              </div>

              <div>
                <h3 className="font-display text-sm font-bold text-[#0B1F3A] mb-3">
                  Common Rental Use Cases
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#172B4D]">
                  {RENTAL_USE_CASES.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#0EA5E9] text-white shrink-0 mt-0.5">
                        <Check className="w-3 h-3" strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/rentals"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0284C7] hover:text-[#0B1F3A]"
              >
                Explore all 7 rental service pages
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-[#BAE6FD] shadow-[0_18px_45px_-20px_rgba(2,132,199,0.28)] overflow-hidden">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#0EA5E9] via-[#38BDF8] to-[#2563EB]" />
                <div className="p-6 sm:p-8">
                  <h3 className="font-display text-2xl font-bold text-[#0B1F3A]">
                    Quick Rental Enquiry
                  </h3>
                  <p className="mt-1.5 mb-6 text-sm text-[#3F5575]">
                    Enter your required specs below. This builds a formatted WhatsApp message ready
                    to send to our Chennai rental desk.
                  </p>
                  <RentalEnquiryForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CORPORATE IT BUYBACK */}
      <section className="ocean-contrast-surface text-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-bold text-[#FCD34D] mb-2">Corporate IT Buyback</p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Turn Your Unused IT Assets{' '}
                <span className="text-[#38BDF8]">Into Value.</span>
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-sky-100/90 max-w-xl">
                We partner with companies, IT departments, startups, and institutions in Chennai for
                bulk purchasing of retired laptops, desktops, MacBooks, workstations, and servers.
              </p>

              <ul className="mt-7 space-y-3 text-sm text-sky-50">
                {BUYBACK_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#F59E0B] text-[#0B1F3A] shrink-0 mt-0.5">
                      <Check className="w-3 h-3" strokeWidth={3} />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/corporate-buyback"
                  className="inline-flex items-center gap-2 rounded-lg btn-amber-cta px-6 py-3.5 text-sm font-extrabold text-[#0B1F3A] transition-all hover:-translate-y-0.5 whitespace-nowrap"
                >
                  Sell Your Corporate IT Assets
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.buybackGeneral)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 border border-[#38BDF8]/50 px-5 py-3 text-sm font-bold text-white hover:bg-[#38BDF8] hover:text-[#0B1F3A] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Discuss on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full rounded-2xl p-1.5 bg-gradient-to-br from-[#FBBF24]/70 via-[#38BDF8]/50 to-[#06B6D4]/70 shadow-2xl">
                <ImageFrame
                  imageKey="corporateBuyback"
                  alt="Organized corporate IT buyback staging facility with laptops, desktops, and server racks"
                  className="w-full h-72 sm:h-96 lg:h-full rounded-[13px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. RAM & STORAGE TRADING */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#BAE6FD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-bold text-[#0891B2] mb-2">Component Trading Desk</p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
                  RAM &amp; Storage Buying and Selling
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#3F5575]">
                  Single upgrades or bulk corporate lots—we actively trade DDR4, DDR5, ECC server
                  memory, NVMe SSDs, SATA SSDs, and enterprise hard drives in Chennai.
                </p>
              </div>

              <div className="rounded-xl p-1 bg-gradient-to-br from-[#06B6D4] to-[#0284C7] shadow-md">
                <ImageFrame
                  imageKey="ramStorage"
                  alt="DDR4 and DDR5 RAM modules beside NVMe M.2 SSD, SATA SSD, and enterprise hard disk drive"
                  className="aspect-[4/3] rounded-[10px]"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.ramBuy)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg btn-sky-primary px-6 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  Buy RAM
                </a>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.ramSell)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg btn-amber-cta px-6 py-3 text-sm font-extrabold text-[#0B1F3A] transition-all hover:-translate-y-0.5 whitespace-nowrap"
                >
                  Sell RAM
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[#F0F9FF] border border-[#BAE6FD] p-6">
                <h3 className="font-display text-base font-bold text-[#0284C7] pb-3 border-b border-[#BAE6FD]">
                  RAM Categories
                </h3>
                <ul className="divide-y divide-[#DBEAFE]">
                  {RAM_CATEGORIES.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={`/services/${item.slug}`}
                        className="group flex items-center justify-between py-3.5 hover:text-[#0284C7] transition-colors"
                      >
                        <div>
                          <div className="text-sm font-bold text-[#0B1F3A] group-hover:text-[#0284C7]">
                            {item.label}
                          </div>
                          <div className="text-xs text-[#3F5575] mt-0.5">{item.note}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#0EA5E9] shrink-0 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#ECFEFF] border border-[#A5F3FC] p-6">
                <h3 className="font-display text-base font-bold text-[#0891B2] pb-3 border-b border-[#A5F3FC]">
                  Storage Categories
                </h3>
                <ul className="divide-y divide-[#CFFAFE]">
                  {STORAGE_CATEGORIES.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={`/services/${item.slug}`}
                        className="group flex items-center justify-between py-3.5 hover:text-[#0891B2] transition-colors"
                      >
                        <div>
                          <div className="text-sm font-bold text-[#0B1F3A] group-hover:text-[#0891B2]">
                            {item.label}
                          </div>
                          <div className="text-xs text-[#3F5575] mt-0.5">{item.note}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#06B6D4] shrink-0 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/ram-storage"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0891B2] hover:text-[#0B1F3A]"
                >
                  Open RAM &amp; Storage trading desk
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. USED COMPUTER SALES */}
      <section className="sky-soft-surface py-16 lg:py-24 border-b border-[#BAE6FD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold text-[#0284C7] mb-2">Used Computer Sales</p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
                Inspected Pre-Owned Hardware
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#3F5575]">
                We do not display fabricated live prices or stock counters. Enquire directly on
                WhatsApp for real-time availability, exact specifications, warranty terms, and
                pricing.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-lg btn-sky-primary px-5 py-2.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              Open Full Catalogue
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {usedShowcase.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col rounded-xl bg-white border border-[#CBE2F7] overflow-hidden shadow-[0_6px_20px_-12px_rgba(2,132,199,0.22)] transition-all hover:-translate-y-1 hover:border-[#0EA5E9]"
              >
                <ImageFrame
                  imageKey={item.imageKey}
                  alt={item.name}
                  className="aspect-[4/3] border-b border-[#E0F2FE]"
                  imgClassName="group-hover:scale-[1.05]"
                />
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-[11px] font-bold text-[#0284C7]">{item.category}</p>
                  <h3 className="mt-1 font-display text-[15px] font-bold text-[#0B1F3A] leading-snug">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#3F5575] flex-1">
                    {item.shortSpec}
                  </p>
                  <a
                    href={buildWhatsAppUrl(item.whatsappPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg btn-whatsapp px-3 py-2 text-xs font-bold text-white transition-all whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Check Availability
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. WHY CHOOSE US */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold text-[#0284C7] mb-2">Why KrishNex Technologies</p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
              Practical IT Support Built Around Real Businesses
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-xl bg-[#F0F9FF]/60 border border-[#CBE2F7] p-6 transition-all hover:bg-white hover:border-[#0EA5E9] hover:shadow-md"
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${item.accent} text-white shadow-sm`}
                  >
                    <ShieldCheck className="w-5 h-5" />
                  </span>
                  <span className="font-mono text-xs font-bold text-[#0284C7] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#0B1F3A]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3F5575]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. ENERGETIC SKY-BLUE SERVICE LOCATIONS BAND */}
      <section className="sky-band-surface text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-bold text-[#FDE047] mb-2">Service Coverage Across Chennai</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Serving Businesses &amp; Customers Across Chennai
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-sky-50/90">
              Headquartered at West Mambalam, we support rental deliveries, corporate buyback
              pickups, hardware enquiries, and networking visits across Chennai. Availability
              depends on the service type and location.
            </p>
          </div>

          <div className="text-[15.5px] leading-9 text-white font-medium">
            {COMPANY.serviceLocations.map((loc, idx) => (
              <span key={loc}>
                <span className={loc === 'West Mambalam' ? 'font-extrabold text-[#FDE047]' : ''}>
                  {loc}
                </span>
                {idx < COMPANY.serviceLocations.length - 1 && (
                  <span aria-hidden="true" className="mx-2.5 text-[#BAE6FD]">
                    ·
                  </span>
                )}
              </span>
            ))}
            <span aria-hidden="true" className="mx-2.5 text-[#BAE6FD]">
              ·
            </span>
            <span className="text-sky-100">and other Chennai locations</span>
          </div>
        </div>
      </section>

      {/* 10. CUSTOMER ENQUIRY & LOCATION */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-bold text-[#0284C7] mb-2">Contact &amp; Enquiry</p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3A]">
                  Send Your Requirement Today
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#3F5575]">
                  Whether you need a single laptop upgrade, 50 rental systems, corporate asset
                  buyback, or office LAN cabling—start a direct conversation with our Chennai team.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F0F9FF]/70 border border-[#BAE6FD] p-6 sm:p-7">
                <GeneralContactForm />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="overflow-hidden rounded-2xl border-2 border-[#7DD3FC] h-72 sm:h-80 bg-[#F0F9FF] shadow-md">
                <iframe
                  title="KrishNex Technologies Location in West Mambalam, Chennai"
                  src={COMPANY.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pt-2">
                <div className="flex items-start gap-2.5 text-sm text-[#3F5575]">
                  <MapPin className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                  <address className="not-italic leading-relaxed">
                    <strong className="text-[#0B1F3A] block">{COMPANY.name}</strong>
                    {COMPANY.addressSingleLine}
                  </address>
                </div>

                <div className="flex flex-wrap gap-2.5 shrink-0">
                  <a
                    href={COMPANY.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#E0F2FE] border border-[#7DD3FC] px-4 py-2 text-xs font-bold text-[#0369A1] hover:bg-[#0284C7] hover:text-white transition-colors whitespace-nowrap"
                  >
                    Get Directions
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={`tel:${COMPANY.phoneTel}`}
                    className="inline-flex items-center gap-1.5 rounded-lg btn-sky-primary px-4 py-2 text-xs font-bold text-white whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
