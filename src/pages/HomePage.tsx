import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ImageFrame } from '../components/ImageFrame';
import { MapEmbedCard } from '../components/MapEmbedCard';
import { ServiceIconGlyph } from '../components/HardwareIcon';
import { GeneralContactForm, RentalEnquiryForm } from '../components/EnquiryForms';
import { COMPANY, type SiteImageKey } from '../config/company';
import {
  buildWhatsAppUrl,
  formatQuickWhatsAppMessage,
  WHATSAPP_MESSAGES,
} from '../config/whatsapp';
import { DIVISIONS } from '../data/divisions';
import { getCoreSolutions } from '../data/services';
import { CATALOG_ITEMS } from '../data/catalog';

const USED_SHOWCASE_IMAGES: Record<string, SiteImageKey> = {
  'cat-used-business-laptop': 'usedBusinessLaptop',
  'cat-used-desktop-tower': 'usedOfficeDesktop',
  'cat-used-macbook-pro': 'usedMacbookPro',
  'cat-used-rack-server': 'usedRackServer',
  'cat-refurb-workstation': 'usedWorkstationPc',
};

const FACILITY_GALLERY = [
  {
    imageKey: 'krishnexDellStock' as const,
    title: 'Dell SFF Desktop Bulk Inventory',
    caption:
      'Stacked Dell Small Form Factor business desktops and boxed stock staged at our West Mambalam office for corporate orders.',
    tag: 'Bulk Desktop Stock',
  },
  {
    imageKey: 'krishnexHpMonitors' as const,
    title: 'HP Desktop Towers & Displays',
    caption:
      'Office-ready HP desktop towers and monitors arranged beside our inspection desk for business back offices and labs.',
    tag: 'Towers & Monitors',
  },
  {
    imageKey: 'krishnexShowroomDisplay' as const,
    title: 'Towers, ThinkCentre & Business Laptops',
    caption:
      'HP towers, Lenovo ThinkCentre mini PCs, and enterprise laptops displayed inside the KrishNex Technologies showroom.',
    tag: 'West Mambalam Showroom',
  },
];

const USED_SHOWCASE_IDS = [
  'cat-used-business-laptop',
  'cat-used-desktop-tower',
  'cat-used-macbook-pro',
  'cat-used-rack-server',
  'cat-refurb-workstation',
];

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
  },
  {
    title: 'Corporate & Bulk Procurement',
    body: 'Structured support for multi-seat rentals, office asset buybacks, and matched hardware supply without multi-layer broker friction.',
  },
  {
    title: 'Six Divisions, One Partner',
    body: 'Rentals, buyback, RAM & storage trading, pre-owned sales, repairs, and office networking coordinated under one accountable team.',
  },
  {
    title: 'RAM & Storage Depth',
    body: 'Active buying and selling of DDR4, DDR5, laptop/desktop/server memory, NVMe SSDs, SATA SSDs, and enterprise drives.',
  },
  {
    title: 'MacBook & Component Repair',
    body: 'Focused diagnostics for Windows laptops, desktop towers, MacBook displays, logic boards, batteries, keyboards, and upgrades.',
  },
  {
    title: 'Direct WhatsApp Communication',
    body: 'No ticket black holes or fake stock counters—every quote, spec check, and booking happens directly with our team on WhatsApp.',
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
  const [divRentals, divBuyback, divRam, divUsed, divRepairs, divNetwork] = DIVISIONS;

  return (
    <>
      <SeoHead
        title="KrishNex Technologies – IT Hardware, Rentals & Buyback in Chennai"
        description="Complete IT hardware solutions in West Mambalam, Chennai. Laptop & desktop rentals, corporate IT buyback, DDR4/DDR5 RAM & SSD trading, used computers, MacBook repair, and networking."
        canonicalPath="/"
      />

      {/* 1. FLAGSHIP ARCHITECTURAL KEYNOTE HERO */}
      <section className="sky-hero-surface text-white relative w-full max-w-full overflow-x-clip">
        <div className="hero-grid-overlay pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-xs sm:text-[13px] font-medium tracking-wide text-[#7DD3FC] mb-5">
              West Mambalam, Chennai · IT Hardware, Rentals &amp; Services
            </p>
            <h1 className="font-display font-bold tracking-[-0.035em] text-white text-[clamp(2rem,5.2vw,4.25rem)] leading-[1.06]">
              Complete IT Hardware Solutions.{' '}
              <span className="block bg-gradient-to-r from-[#E0F2FE] via-[#7DD3FC] to-[#38BDF8] bg-clip-text text-transparent mt-1">
                All Under One Roof.
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-[15.5px] sm:text-[17px] leading-relaxed text-slate-300 font-normal">
              From Laptop &amp; Desktop Rentals to Corporate IT Buyback, Genuine RAM &amp; Storage,
              Pre-Owned Systems, and Professional IT Services across Chennai.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
              <a
                href="#divisions"
                className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full btn-sky-primary px-7 py-3.5 text-sm font-semibold text-white hover:-translate-y-0.5 text-center sm:whitespace-nowrap"
              >
                Explore Our Solutions
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full btn-glass px-7 py-3.5 text-sm font-semibold text-white hover:-translate-y-0.5 text-center sm:whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#34D399] shrink-0" />
                Get a WhatsApp Quote
              </a>
            </div>
          </div>

          {/* Panoramic Glass-Framed Hardware Showcase */}
          <div className="mt-12 sm:mt-16 mx-auto max-w-6xl">
            <div className="rounded-[20px] sm:rounded-[28px] p-1.5 sm:p-2 bg-white/[0.04] border border-white/[0.14] shadow-[0_32px_90px_-24px_rgba(14,165,233,0.28)]">
              <div className="overflow-hidden rounded-[14px] sm:rounded-[22px] aspect-[16/9] bg-[#050E1D]">
                <ImageFrame
                  imageKey="heroSuite"
                  loading="eager"
                  alt="Flagship IT hardware suite featuring MacBook Pro, enterprise laptop, minimalist tiny PC, and studio display"
                  className="h-full w-full"
                />
              </div>
            </div>

            {/* Quiet Capability Strip */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-[13px] font-medium text-slate-400">
              <span>Laptops &amp; MacBooks</span>
              <span aria-hidden="true" className="text-[#38BDF8]/60">·</span>
              <span>Desktops &amp; Tiny PCs</span>
              <span aria-hidden="true" className="text-[#38BDF8]/60">·</span>
              <span>Corporate IT Buyback</span>
              <span aria-hidden="true" className="text-[#38BDF8]/60">·</span>
              <span>DDR4 / DDR5 &amp; NVMe</span>
              <span aria-hidden="true" className="text-[#38BDF8]/60">·</span>
              <span>Repairs &amp; Networking</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ASYMMETRIC BENTO GRID — SIX BUSINESS DIVISIONS */}
      <section id="divisions" className="bg-white w-full max-w-full overflow-x-clip py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-2xl min-w-0">
              <p className="text-xs font-semibold tracking-wide text-[#0284C7] mb-3">
                Six Focused Divisions
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.03em] leading-[1.1] text-[#050E1D]">
                Every IT Hardware Capability, Organized Cleanly
              </h2>
            </div>
            <p className="max-w-sm text-sm sm:text-[15px] leading-relaxed text-[#52647D]">
              Navigate directly to the division matching your team&apos;s hardware, trading,
              repair, or infrastructure need.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {/* Marquee Card 01: Rentals (wide span on desktop) */}
            <Link
              to={divRentals.path}
              className="group relative lg:col-span-2 min-w-0 min-h-[340px] sm:min-h-[400px] overflow-hidden rounded-3xl bg-[#050E1D] surface-card flex flex-col justify-end"
            >
              <ImageFrame
                imageKey="bentoRentalStudio"
                alt="Corporate laptop and desktop rental fleet in a modern workspace"
                className="absolute inset-0 h-full w-full"
                imgClassName="group-hover:scale-[1.04] transition-transform duration-500"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#050E1D]/92 via-[#050E1D]/45 to-[#050E1D]/10"
                aria-hidden="true"
              />
              <div className="relative p-6 sm:p-9 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="max-w-lg min-w-0">
                  <span className="font-mono text-xs font-medium text-[#7DD3FC] tabular-nums">
                    {divRentals.index} · Rentals
                  </span>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {divRentals.name}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-slate-200/90">
                    {divRentals.tagline}
                  </p>
                </div>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 border border-white/25 text-white transition-colors group-hover:bg-[#0EA5E9] group-hover:border-[#0EA5E9]">
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </div>
            </Link>

            {/* Card 02: Corporate Buyback (Deep Midnight Architectural Tile) */}
            <Link
              to={divBuyback.path}
              className="group min-w-0 min-h-[340px] sm:min-h-[400px] overflow-hidden rounded-3xl ocean-contrast-surface border border-white/10 p-6 sm:p-8 flex flex-col justify-between surface-card text-white"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-medium text-[#38BDF8] tabular-nums">
                    {divBuyback.index} · Bulk Liquidation
                  </span>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors group-hover:bg-[#38BDF8] group-hover:border-[#38BDF8] group-hover:text-[#050E1D]">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
                <h3 className="mt-8 font-display text-2xl sm:text-[28px] font-bold tracking-tight leading-[1.15]">
                  {divBuyback.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {divBuyback.tagline}
                </p>
              </div>
              <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs font-medium text-[#7DD3FC]">
                <span>Request bulk asset evaluation</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>

            {/* Card 03: RAM & Storage (Dark Macro Photo Overlay) */}
            <Link
              to={divRam.path}
              className="group relative min-w-0 min-h-[310px] overflow-hidden rounded-3xl bg-[#050E1D] surface-card flex flex-col justify-end"
            >
              <ImageFrame
                imageKey="bentoRamMacro"
                alt="DDR5 RAM modules and NVMe M.2 SSD drives on dark slate"
                className="absolute inset-0 h-full w-full"
                imgClassName="group-hover:scale-[1.05] transition-transform duration-500"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#050E1D]/92 via-[#050E1D]/45 to-transparent"
                aria-hidden="true"
              />
              <div className="relative p-6 sm:p-7 text-white">
                <span className="font-mono text-xs font-medium text-[#7DD3FC] tabular-nums">
                  {divRam.index} · Trading Desk
                </span>
                <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold tracking-tight">
                  {divRam.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {divRam.tagline}
                </p>
              </div>
            </Link>

            {/* Card 04: Used Computers (Dark Studio Photo Overlay matching surrounding cards) */}
            <Link
              to={divUsed.path}
              className="group relative min-w-0 min-h-[310px] overflow-hidden rounded-3xl bg-[#050E1D] surface-card flex flex-col justify-end"
            >
              <ImageFrame
                imageKey="bentoUsedComputers"
                alt="Curated lineup of pre-owned business laptop, small form factor desktop, MacBook Pro, and monitor"
                className="absolute inset-0 h-full w-full"
                imgClassName="group-hover:scale-[1.05] transition-transform duration-500"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#050E1D]/92 via-[#050E1D]/45 to-transparent"
                aria-hidden="true"
              />
              <div className="relative p-6 sm:p-7 text-white">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-[#7DD3FC] tabular-nums">
                    {divUsed.index} · Pre-Owned
                  </span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 border border-white/25 text-white transition-colors group-hover:bg-[#0EA5E9] group-hover:border-[#0EA5E9]">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold tracking-tight">
                  {divUsed.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {divUsed.tagline}
                </p>
              </div>
            </Link>

            {/* Card 05: Repairs (Editorial Photo Overlay) */}
            <Link
              to={divRepairs.path}
              className="group relative min-w-0 min-h-[310px] overflow-hidden rounded-3xl bg-[#050E1D] surface-card flex flex-col justify-end"
            >
              <ImageFrame
                imageKey="bentoMacbookRepair"
                alt="Precision MacBook logic board diagnostics in clean repair studio"
                className="absolute inset-0 h-full w-full"
                imgClassName="group-hover:scale-[1.05] transition-transform duration-500"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#050E1D]/92 via-[#050E1D]/45 to-transparent"
                aria-hidden="true"
              />
              <div className="relative p-6 sm:p-7 text-white">
                <span className="font-mono text-xs font-medium text-[#7DD3FC] tabular-nums">
                  {divRepairs.index} · Repair Lab
                </span>
                <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold tracking-tight">
                  {divRepairs.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {divRepairs.tagline}
                </p>
              </div>
            </Link>

            {/* Card 06: Networking (Full-width Architectural Feature Strip) */}
            <Link
              to={divNetwork.path}
              className="group md:col-span-2 lg:col-span-3 min-w-0 overflow-hidden rounded-3xl bg-[#F4F8FC] border border-slate-200/75 grid grid-cols-1 lg:grid-cols-12 items-stretch surface-card hover:border-[#38BDF8]"
            >
              <div className="lg:col-span-7 p-6 sm:p-9 lg:p-10 flex flex-col justify-between min-w-0">
                <div>
                  <span className="font-mono text-xs font-medium text-[#0284C7] tabular-nums">
                    {divNetwork.index} · Infrastructure &amp; AMC
                  </span>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#050E1D]">
                    {divNetwork.name}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#52647D] max-w-xl">
                    {divNetwork.summary}
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#050E1D] group-hover:text-[#0284C7] transition-colors">
                    Explore networking &amp; AMC services
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="text-xs text-[#52647D]">
                    LAN Cabling · Server Racks · CCTV · Office AMC
                  </span>
                </div>
              </div>
              <div className="lg:col-span-5 min-w-0 h-56 sm:h-64 lg:h-auto relative overflow-hidden">
                <ImageFrame
                  imageKey="bentoServerRack"
                  alt="Structured enterprise network rack with combed sky-blue cabling"
                  className="h-full w-full"
                  imgClassName="group-hover:scale-[1.04] transition-transform duration-500"
                />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. OUR CORE SOLUTIONS (12 EDITORIAL CARDS) */}
      <section className="sky-soft-surface cv-section w-full max-w-full overflow-x-clip py-20 sm:py-24 lg:py-28 border-y border-slate-200/60">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-2xl min-w-0">
              <p className="text-xs font-semibold tracking-wide text-[#0284C7] mb-3">
                Core Services
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#050E1D]">
                Our Core Solutions
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#52647D]">
                Explore our twelve primary hardware, trading, rental, repair, and networking
                offerings across Chennai.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full btn-midnight px-6 py-2.5 text-sm font-semibold text-white sm:whitespace-nowrap shrink-0 text-center"
            >
              Browse Product Catalogue
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {coreSolutions.map((svc) => (
              <article
                key={svc.slug}
                className="group flex flex-col min-w-0 rounded-2xl bg-white border border-slate-200/75 p-6 surface-card hover:border-[#38BDF8]"
              >
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0F9FF] text-[#0284C7] border border-[#BAE6FD]/70 transition-colors group-hover:bg-[#050E1D] group-hover:text-[#38BDF8] group-hover:border-[#050E1D]">
                    <ServiceIconGlyph divisionId={svc.divisionId} slug={svc.slug} className="w-5 h-5" />
                  </span>
                  <span className="font-mono text-[11px] font-medium text-[#64748B] tabular-nums">
                    {String(svc.featuredCoreCard?.order ?? 1).padStart(2, '0')}
                  </span>
                </div>

                <span className="text-[11px] font-semibold tracking-wide text-[#0284C7] capitalize">
                  {svc.divisionId.replace('-', ' ')}
                </span>
                <h3 className="mt-1.5 font-display text-[17px] font-bold text-[#050E1D] leading-snug group-hover:text-[#0284C7] transition-colors">
                  {svc.shortTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52647D] flex-1">
                  {svc.featuredCoreCard?.summary}
                </p>

                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <Link
                    to={`/services/${svc.slug}`}
                    className="text-xs font-semibold text-[#050E1D] hover:text-[#0284C7] inline-flex items-center gap-1 whitespace-nowrap"
                  >
                    Explore More
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      formatQuickWhatsAppMessage(svc.title, svc.whatsappPrompt, [
                        { label: 'Division', value: svc.divisionId.replace('-', ' ') },
                      ])
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#059669] hover:text-[#047857] inline-flex items-center gap-1 whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    Enquire
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LAPTOP & DESKTOP RENTALS + ENQUIRY STUDIO */}
      <section className="bg-white cv-section w-full max-w-full overflow-x-clip py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-5 min-w-0 space-y-7">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#0284C7] mb-3">
                  Laptop &amp; Desktop Rentals
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.12] text-[#050E1D]">
                  Flexible Systems Ready for Every Business Timeline
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#52647D]">
                  Deploy business laptops, high-performance systems, desktop computers, MacBooks,
                  compact Tiny PCs, workstations, and servers—sized to your exact duration.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F4F8FC] border border-slate-200/75 p-6 divide-y divide-slate-200/70">
                <div className="pb-4 flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold tracking-wide text-[#52647D]">
                    Devices Covered
                  </span>
                  <span className="text-xs font-semibold text-[#050E1D] text-right">
                    Laptops · Desktops · MacBooks · Tiny PCs
                  </span>
                </div>
                <div className="py-4 flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold tracking-wide text-[#52647D]">
                    Deployment Scale
                  </span>
                  <span className="text-xs font-semibold text-[#050E1D] text-right">
                    Single Units to Bulk Corporate Lots
                  </span>
                </div>
                <div className="pt-4 flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold tracking-wide text-[#52647D]">
                    Rental Terms
                  </span>
                  <span className="text-xs font-semibold text-[#0284C7] text-right">
                    Short-Term Projects &amp; Monthly Plans
                  </span>
                </div>
              </div>

              <div>
                <h3 className="font-display text-xs font-semibold tracking-wide text-[#050E1D] mb-4">
                  Common Rental Use Cases
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3 text-sm text-[#3B4C63]">
                  {RENTAL_USE_CASES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 min-w-0">
                      <Check className="w-4 h-4 text-[#0EA5E9] shrink-0 mt-0.5" strokeWidth={2.5} />
                      <span className="min-w-0">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/rentals"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#050E1D] transition-colors"
              >
                Explore all 7 rental service pages
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>

            <div className="lg:col-span-7 min-w-0">
              <div className="rounded-3xl bg-[#F4F8FC] border border-slate-200/75 p-6 sm:p-9 lg:p-10 min-w-0">
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#050E1D]">
                  Quick Rental Enquiry
                </h3>
                <p className="mt-1.5 mb-7 text-sm text-[#52647D]">
                  Enter your required specs below to build a pre-formatted WhatsApp message for our
                  Chennai rental desk.
                </p>
                <RentalEnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CORPORATE IT BUYBACK — DEEP OBSIDIAN CINEMA BAND */}
      <section className="ocean-contrast-surface cv-section text-white w-full max-w-full overflow-x-clip py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 min-w-0 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wide text-[#7DD3FC] mb-3">
                Corporate IT Buyback
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.03em] leading-[1.1] text-white">
                Turn Your Unused IT Assets{' '}
                <span className="text-[#38BDF8]">Into Value.</span>
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-slate-300 max-w-xl">
                We partner with companies, IT departments, startups, and institutions in Chennai for
                bulk purchasing of retired laptops, desktops, MacBooks, workstations, and servers.
              </p>

              <ul className="mt-8 divide-y divide-white/10 text-sm text-slate-200">
                {BUYBACK_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                    <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span className="min-w-0">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <Link
                  to="/corporate-buyback"
                  className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full btn-sky-primary px-7 py-3.5 text-sm font-semibold text-white text-center sm:whitespace-nowrap"
                >
                  Sell Your Corporate IT Assets
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.buybackGeneral)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full btn-glass px-6 py-3.5 text-sm font-semibold text-white text-center"
                >
                  <MessageCircle className="w-4 h-4 text-[#34D399] shrink-0" />
                  Discuss on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0 flex items-center">
              <div className="w-full rounded-3xl border border-white/15 bg-white/[0.05] p-6 sm:p-9 space-y-6">
                <p className="font-mono text-xs font-medium tracking-wide text-[#7DD3FC]">
                  How Corporate Buyback Works
                </p>
                <div className="divide-y divide-white/10">
                  {[
                    {
                      step: '01',
                      title: 'Share Your Asset List',
                      detail:
                        'Send device types, approximate counts, configurations, and condition notes directly over WhatsApp.',
                    },
                    {
                      step: '02',
                      title: 'Transparent Assessment',
                      detail:
                        'Our team reviews the inventory and arranges inspection for bulk corporate lots inside Chennai.',
                    },
                    {
                      step: '03',
                      title: 'Quotation & Scheduled Pickup',
                      detail:
                        'Receive a clear buyback quotation and coordinate floor clearance and collection at your convenience.',
                    },
                  ].map((row) => (
                    <div key={row.step} className="py-5 first:pt-0 last:pb-0 flex gap-4 min-w-0">
                      <span className="font-mono text-sm font-semibold text-[#38BDF8] tabular-nums shrink-0 mt-0.5">
                        {row.step}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-bold text-white">{row.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{row.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. RAM & STORAGE TRADING */}
      <section className="bg-white cv-section w-full max-w-full overflow-x-clip py-20 sm:py-24 lg:py-28 border-b border-slate-200/60">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-5 min-w-0 space-y-7">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#0284C7] mb-3">
                  Component Trading Desk
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.12] text-[#050E1D]">
                  RAM &amp; Storage Buying and Selling
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#52647D]">
                  Single upgrades or bulk corporate lots—we actively trade DDR4, DDR5, ECC server
                  memory, NVMe SSDs, SATA SSDs, and enterprise hard drives in Chennai.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {[
                  { spec: 'DDR4', desc: 'Desktop · Laptop · Server' },
                  { spec: 'DDR5', desc: 'UDIMM · SO-DIMM · ECC' },
                  { spec: 'NVMe M.2', desc: 'PCIe Gen3 & Gen4 SSDs' },
                  { spec: 'SATA / HDD', desc: '2.5" SSD & Enterprise Drives' },
                ].map((tile) => (
                  <div
                    key={tile.spec}
                    className="rounded-2xl bg-[#F4F8FC] border border-slate-200/75 p-4 sm:p-5 min-w-0"
                  >
                    <div className="font-mono text-base sm:text-lg font-semibold text-[#050E1D] tracking-tight">
                      {tile.spec}
                    </div>
                    <div className="mt-1 text-xs text-[#52647D] leading-snug">{tile.desc}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.ramBuy)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 sm:flex-initial justify-center items-center gap-2 rounded-full btn-sky-primary px-6 py-3 text-sm font-semibold text-white whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  Buy RAM
                </a>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.ramSell)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 sm:flex-initial justify-center items-center gap-2 rounded-full btn-midnight px-6 py-3 text-sm font-semibold text-white whitespace-nowrap"
                >
                  Sell RAM
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="min-w-0 rounded-3xl bg-[#F4F8FC] border border-slate-200/70 p-6 sm:p-7">
                <h3 className="font-display text-sm font-bold text-[#050E1D] pb-3.5 border-b border-slate-200/80">
                  RAM Categories
                </h3>
                <ul className="divide-y divide-slate-200/60">
                  {RAM_CATEGORIES.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={`/services/${item.slug}`}
                        className="group flex items-center justify-between gap-2 py-3.5 hover:text-[#0284C7] transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#050E1D] group-hover:text-[#0284C7]">
                            {item.label}
                          </div>
                          <div className="text-xs text-[#52647D] mt-0.5">{item.note}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0284C7] shrink-0 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="min-w-0 rounded-3xl bg-[#F4F8FC] border border-slate-200/70 p-6 sm:p-7">
                <h3 className="font-display text-sm font-bold text-[#050E1D] pb-3.5 border-b border-slate-200/80">
                  Storage Categories
                </h3>
                <ul className="divide-y divide-slate-200/60">
                  {STORAGE_CATEGORIES.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={`/services/${item.slug}`}
                        className="group flex items-center justify-between gap-2 py-3.5 hover:text-[#0284C7] transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#050E1D] group-hover:text-[#0284C7]">
                            {item.label}
                          </div>
                          <div className="text-xs text-[#52647D] mt-0.5">{item.note}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0284C7] shrink-0 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/ram-storage"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:text-[#050E1D]"
                >
                  Open RAM &amp; Storage trading desk
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. REAL STOCK AT OUR WEST MAMBALAM OFFICE */}
      <section className="sky-soft-surface cv-section w-full max-w-full overflow-x-clip py-20 sm:py-24 lg:py-28 border-b border-slate-200/60">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-2xl min-w-0">
              <p className="text-xs font-semibold tracking-wide text-[#0284C7] mb-3">
                Inside KrishNex Technologies
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#050E1D]">
                Real Hardware Stock at West Mambalam
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#52647D]">
                Actual photographs from our Chennai showroom and staging office showing Dell SFF
                desktops, HP desktop towers, Lenovo ThinkCentre units, monitors, and business
                laptops.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-[#050E1D] hover:border-[#0284C7] hover:text-[#0284C7] transition-colors sm:whitespace-nowrap shrink-0"
            >
              Visit Our Office
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FACILITY_GALLERY.map((photo) => (
              <figure
                key={photo.imageKey}
                className="group min-w-0 flex flex-col rounded-2xl bg-white border border-slate-200/75 overflow-hidden surface-card hover:border-[#38BDF8]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4F8FC]">
                  <ImageFrame
                    imageKey={photo.imageKey}
                    alt={photo.title}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <figcaption className="flex flex-1 flex-col p-5 sm:p-6 min-w-0">
                  <span className="text-[11px] font-semibold tracking-wide text-[#0284C7]">
                    {photo.tag}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#050E1D] leading-snug">
                    {photo.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52647D] flex-1">
                    {photo.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 8. USED COMPUTER SALES — DEEP OBSIDIAN SHOWCASE */}
      <section className="ocean-contrast-surface cv-section text-white w-full max-w-full overflow-x-clip py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-2xl min-w-0">
              <p className="text-xs font-semibold tracking-wide text-[#7DD3FC] mb-3">
                Used Computer Sales
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white">
                Inspected Pre-Owned Hardware
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                Enquire directly on WhatsApp for real-time Chennai availability, exact
                specifications, warranty terms, and pricing.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full btn-sky-primary px-6 py-2.5 text-sm font-semibold text-white sm:whitespace-nowrap shrink-0"
            >
              Open Full Catalogue
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {usedShowcase.map((item) => {
              const photoKey = USED_SHOWCASE_IMAGES[item.id];
              return (
                <div
                  key={item.id}
                  className="group min-w-0 flex flex-col rounded-2xl bg-white/[0.04] border border-white/12 overflow-hidden surface-card hover:bg-white/[0.07] hover:border-[#38BDF8]/70"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#050E1D] border-b border-white/10">
                    <ImageFrame
                      imageKey={photoKey}
                      alt={item.name}
                      className="h-full w-full"
                      imgClassName="group-hover:scale-[1.05] transition-transform duration-500"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-semibold text-[#7DD3FC]">{item.category}</p>
                      <span className="font-mono text-[10px] font-medium text-slate-400 tracking-wide">
                        {item.skuGroup}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-[15px] font-bold text-white leading-snug">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300 flex-1">
                      {item.shortSpec}
                    </p>
                    <a
                      href={buildWhatsAppUrl(
                        formatQuickWhatsAppMessage(item.name, item.whatsappPrompt, [
                          { label: 'Category', value: item.category },
                          { label: 'Code', value: item.skuGroup },
                        ])
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-full btn-glass px-3 py-2 text-xs font-semibold text-white text-center hover:bg-[#0EA5E9] hover:border-[#0EA5E9]"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#34D399] shrink-0" />
                      Check Availability
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. WHY CHOOSE US — SWISS HAIRLINE GRID */}
      <section className="bg-white cv-section w-full max-w-full overflow-x-clip py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 sm:mb-14">
            <p className="text-xs font-semibold tracking-wide text-[#0284C7] mb-3">
              Why KrishNex Technologies
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#050E1D]">
              Practical IT Support Built Around Real Businesses
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-slate-200/80">
            {WHY_CHOOSE_US.map((item, idx) => (
              <div
                key={item.title}
                className="min-w-0 py-8 sm:py-10 md:px-7 first:md:pl-0 border-b border-slate-200/80 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(3n)]:pr-0 lg:[&:not(:nth-child(3n))]:border-r"
              >
                <span className="font-mono text-xs font-medium text-[#0EA5E9] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-[#050E1D]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52647D]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. SERVICE LOCATIONS ACROSS CHENNAI */}
      <section className="sky-band-surface cv-section text-white w-full max-w-full overflow-x-clip py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 min-w-0">
              <p className="text-xs font-semibold tracking-wide text-[#7DD3FC] mb-2.5">
                Service Coverage Across Chennai
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-white">
                Serving Businesses &amp; Customers Across Chennai
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Headquartered at West Mambalam, supporting rental deliveries, corporate buyback
                pickups, hardware enquiries, and networking visits across Chennai.
              </p>
            </div>

            <div className="lg:col-span-7 min-w-0 text-[14.5px] sm:text-[15.5px] leading-8 sm:leading-9 text-slate-200 font-medium break-words">
              {COMPANY.serviceLocations.map((loc, idx) => (
                <span key={loc}>
                  <span className={loc === 'West Mambalam' ? 'font-bold text-[#7DD3FC]' : ''}>
                    {loc}
                  </span>
                  {idx < COMPANY.serviceLocations.length - 1 && (
                    <span aria-hidden="true" className="mx-2 text-[#38BDF8]/50">
                      ·
                    </span>
                  )}
                </span>
              ))}
              <span aria-hidden="true" className="mx-2 text-[#38BDF8]/50">
                ·
              </span>
              <span className="text-slate-400">and other Chennai locations</span>
            </div>
          </div>
        </div>
      </section>

      {/* 10. CUSTOMER ENQUIRY & LOCATION */}
      <section className="bg-white cv-section w-full max-w-full overflow-x-clip py-20 sm:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-6 min-w-0 space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#0284C7] mb-3">
                  Contact &amp; Enquiry
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#050E1D]">
                  Send Your Requirement Today
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#52647D]">
                  Whether you need a single laptop upgrade, 50 rental systems, corporate asset
                  buyback, or office LAN cabling—start a direct conversation with our Chennai team.
                </p>
              </div>

              <div className="rounded-3xl bg-[#F4F8FC] border border-slate-200/75 p-6 sm:p-8">
                <GeneralContactForm />
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0 space-y-5">
              <MapEmbedCard
                title="KrishNex Technologies Location in West Mambalam, Chennai"
                heightClass="h-72 sm:h-[360px]"
              />

              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pt-2">
                <div className="flex items-start gap-2.5 text-sm text-[#52647D] min-w-0">
                  <MapPin className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                  <address className="not-italic leading-relaxed min-w-0 break-words">
                    <strong className="text-[#050E1D] block">{COMPANY.name}</strong>
                    {COMPANY.addressSingleLine}
                  </address>
                </div>

                <div className="flex flex-wrap gap-2.5 sm:shrink-0">
                  <a
                    href={COMPANY.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#050E1D] hover:border-[#0284C7] hover:text-[#0284C7] transition-colors whitespace-nowrap"
                  >
                    Get Directions
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={`tel:${COMPANY.phoneTel}`}
                    className="inline-flex items-center gap-1.5 rounded-full btn-midnight px-4 py-2 text-xs font-semibold text-white whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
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
