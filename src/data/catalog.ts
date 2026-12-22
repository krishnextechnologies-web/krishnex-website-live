import { SiteImageKey } from '../config/company';
import { DivisionId } from './divisions';

export type CatalogCategory =
  | 'Used Laptops'
  | 'Used Desktops'
  | 'Used MacBooks'
  | 'Used Servers'
  | 'Workstations'
  | 'RAM Modules'
  | 'SSD & Storage'
  | 'Accessories';

export interface CatalogItem {
  id: string;
  slug: string;
  name: string;
  category: CatalogCategory;
  divisionId: DivisionId;
  shortSpec: string;
  description: string;
  enquiryType: 'Buy' | 'Buy / Sell' | 'Enquire';
  conditionNote: string;
  imageKey: SiteImageKey;
  whatsappPrompt: string;
  /** Structured metadata prepared for future inventory/cart/checkout expansion */
  skuGroup: string;
}

export const CATALOG_CATEGORIES: Array<'All' | CatalogCategory> = [
  'All',
  'Used Laptops',
  'Used Desktops',
  'Used MacBooks',
  'Used Servers',
  'Workstations',
  'RAM Modules',
  'SSD & Storage',
  'Accessories',
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'cat-used-business-laptop',
    slug: 'business-series-used-laptops',
    name: 'Business-Series Used Laptops',
    category: 'Used Laptops',
    divisionId: 'used-computers',
    shortSpec: 'Intel Core i5 / i7 · Multiple Generations · 8GB–32GB RAM Options',
    description:
      'Enterprise-grade notebooks designed for daily office workloads, coding, spreadsheets, and remote work. Enquire for exact models, battery health checks, and current pricing.',
    enquiryType: 'Enquire',
    conditionNote: 'Inspected pre-owned · Confirm availability & warranty on WhatsApp',
    imageKey: 'rentalFleet',
    skuGroup: 'UL-BIZ',
    whatsappPrompt:
      'Hello, I would like to check availability, configurations, warranty, and pricing for Business-Series Used Laptops in Chennai.',
  },
  {
    id: 'cat-used-ultrabook',
    slug: 'slim-portable-used-laptops',
    name: 'Compact & Portable Laptops',
    category: 'Used Laptops',
    divisionId: 'used-computers',
    shortSpec: '13" & 14" FHD Displays · SSD-Equipped · Lightweight Chassis',
    description:
      'Easy-to-carry laptops suited for consultants, students, and travelling professionals who value responsive boot times and reliable keyboards.',
    enquiryType: 'Enquire',
    conditionNote: 'Inspected pre-owned · Live stock shared on enquiry',
    imageKey: 'heroSuite',
    skuGroup: 'UL-PORT',
    whatsappPrompt:
      'Hello, I am looking for compact/lightweight used laptops in Chennai. Please share available models and quotes.',
  },
  {
    id: 'cat-used-desktop-tower',
    slug: 'used-office-desktops',
    name: 'Pre-Owned Office Desktops',
    category: 'Used Desktops',
    divisionId: 'used-computers',
    shortSpec: 'SFF & Tower Chassis · Core i3 / i5 / i7 · Optional Monitor Pairing',
    description:
      'Dependable business desktops suited for billing counters, reception desks, accounting teams, and corporate back offices. Bulk lots available subject to stock.',
    enquiryType: 'Enquire',
    conditionNote: 'Tested pre-owned · Bulk & single unit enquiries welcome',
    imageKey: 'corporateBuyback',
    skuGroup: 'UD-OFF',
    whatsappPrompt:
      'Hello, please share current availability and pricing for Pre-Owned Office Desktops in Chennai.',
  },
  {
    id: 'cat-used-tiny-pc',
    slug: 'used-tiny-mini-pcs',
    name: 'Compact Tiny PCs / Mini Desktops',
    category: 'Used Desktops',
    divisionId: 'used-computers',
    shortSpec: 'Ultra-Small Form Factor · Low Power Footprint · Dual Display Ready',
    description:
      'Space-saving desktop units that mount cleanly behind monitors or sit unobtrusively on crowded workstations, reception desks, and training labs.',
    enquiryType: 'Enquire',
    conditionNote: 'Inspected pre-owned · Ask for processor & RAM configurations',
    imageKey: 'heroSuite',
    skuGroup: 'UD-TINY',
    whatsappPrompt:
      'Hello, I am interested in compact Tiny PCs / Mini Desktops. Please share available configurations and quotation.',
  },
  {
    id: 'cat-used-macbook-pro',
    slug: 'used-apple-macbook-pro',
    name: 'Used Apple MacBook Pro',
    category: 'Used MacBooks',
    divisionId: 'used-computers',
    shortSpec: 'Retina Display · Developer & Creative Workflows · Various Models',
    description:
      'Pre-owned MacBook Pro systems checked for display clarity, keyboard response, and charging health. Reach out to confirm exact model year and specifications.',
    enquiryType: 'Enquire',
    conditionNote: 'Inspected pre-owned · Confirm warranty & cycle details',
    imageKey: 'rentalFleet',
    skuGroup: 'UM-PRO',
    whatsappPrompt:
      'Hello, please share currently available Used MacBook Pro models, specs, condition, and pricing in Chennai.',
  },
  {
    id: 'cat-used-macbook-air',
    slug: 'used-apple-macbook-air',
    name: 'Used Apple MacBook Air',
    category: 'Used MacBooks',
    divisionId: 'used-computers',
    shortSpec: 'Thin Unibody Design · All-Day Productivity · macOS Ready',
    description:
      'Lightweight Apple laptops ideal for executives, writers, designers, and university learners seeking reliable everyday macOS performance.',
    enquiryType: 'Enquire',
    conditionNote: 'Inspected pre-owned · Enquire for exact stock',
    imageKey: 'heroSuite',
    skuGroup: 'UM-AIR',
    whatsappPrompt:
      'Hello, I want to enquire about Used MacBook Air availability and prices in Chennai.',
  },
  {
    id: 'cat-used-rack-server',
    slug: 'used-enterprise-servers',
    name: 'Used Rack & Tower Servers',
    category: 'Used Servers',
    divisionId: 'used-computers',
    shortSpec: '1U / 2U Rack & Tower · Xeon Configurations · ECC Memory Support',
    description:
      'Enterprise servers suited for internal file sharing, virtualization labs, ERP hosting, and backup environments. Custom memory and drive pairing available on request.',
    enquiryType: 'Enquire',
    conditionNote: 'Tested enterprise hardware · Configuration quote on WhatsApp',
    imageKey: 'officeNetworking',
    skuGroup: 'US-SRV',
    whatsappPrompt:
      'Hello, I am enquiring about Used Rack/Tower Servers in Chennai. Please share available configurations and quotation.',
  },
  {
    id: 'cat-refurb-workstation',
    slug: 'refurbished-workstations',
    name: 'Refurbished Workstations',
    category: 'Workstations',
    divisionId: 'used-computers',
    shortSpec: 'Multi-Core Xeon / i7 / i9 · High RAM Capacity · CAD & Render Ready',
    description:
      'Heavy-duty desktop workstations built for engineering CAD, video editing, 3D modelling, analytics, and multi-VM software development.',
    enquiryType: 'Enquire',
    conditionNote: 'Inspected pre-owned · Custom RAM/SSD pairing available',
    imageKey: 'corporateBuyback',
    skuGroup: 'UW-PRO',
    whatsappPrompt:
      'Hello, I am interested in Refurbished Workstations for engineering/creative workloads. Please share availability.',
  },
  {
    id: 'cat-ddr4-desktop-ram',
    slug: 'ddr4-desktop-ram',
    name: 'DDR4 Desktop RAM (UDIMM)',
    category: 'RAM Modules',
    divisionId: 'ram-storage',
    shortSpec: '8GB / 16GB / 32GB · 2400–3200MHz · Single & Bulk Lots',
    description:
      'Desktop DDR4 memory modules for upgrades, replacements, and fleet standardization. We actively buy and sell individual sticks and bulk corporate pulls.',
    enquiryType: 'Buy / Sell',
    conditionNote: 'Buy or sell enquiry · Quote shared per current market',
    imageKey: 'ramStorage',
    skuGroup: 'RAM-D4-DT',
    whatsappPrompt:
      'Hello, I would like to buy/sell DDR4 Desktop RAM in Chennai. Please share current pricing and process.',
  },
  {
    id: 'cat-ddr4-laptop-ram',
    slug: 'ddr4-laptop-ram',
    name: 'DDR4 Laptop RAM (SO-DIMM)',
    category: 'RAM Modules',
    divisionId: 'ram-storage',
    shortSpec: '8GB / 16GB / 32GB · 2666 / 3200MHz · Compact SO-DIMM',
    description:
      'Upgrade sluggish business notebooks or sell surplus DDR4 laptop RAM modules removed during corporate hardware refreshes.',
    enquiryType: 'Buy / Sell',
    conditionNote: 'Buy or sell enquiry · Compatibility check on WhatsApp',
    imageKey: 'ramStorage',
    skuGroup: 'RAM-D4-LT',
    whatsappPrompt:
      'Hello, I am interested in buying/selling DDR4 Laptop RAM (SO-DIMM). Please share details.',
  },
  {
    id: 'cat-ddr5-ram',
    slug: 'ddr5-desktop-laptop-ram',
    name: 'DDR5 Desktop & Laptop RAM',
    category: 'RAM Modules',
    divisionId: 'ram-storage',
    shortSpec: '8GB / 16GB / 32GB / 64GB · 4800–5600MHz+ · Next-Gen Memory',
    description:
      'High-bandwidth DDR5 memory for newer Intel and AMD workstations, laptops, and desktop systems. Individual and corporate volume enquiries accepted.',
    enquiryType: 'Buy / Sell',
    conditionNote: 'Buy or sell enquiry · Exact speeds confirmed on request',
    imageKey: 'ramStorage',
    skuGroup: 'RAM-D5-ALL',
    whatsappPrompt:
      'Hello, I am interested in DDR5 Desktop/Laptop RAM in Chennai. Please contact me with pricing and availability.',
  },
  {
    id: 'cat-server-ram',
    slug: 'ddr4-ddr5-server-ram',
    name: 'DDR4 & DDR5 Server RAM (ECC / RDIMM)',
    category: 'RAM Modules',
    divisionId: 'ram-storage',
    shortSpec: '16GB / 32GB / 64GB / 128GB · ECC Registered · Enterprise Grade',
    description:
      'Error-correcting server memory modules for rack servers and high-reliability workstations. Sell decommissioned datacentre pulls or source matching kits.',
    enquiryType: 'Buy / Sell',
    conditionNote: 'Buy or sell enquiry · Bulk lots welcome',
    imageKey: 'ramStorage',
    skuGroup: 'RAM-ECC-SRV',
    whatsappPrompt:
      'Hello, I want to buy or sell ECC Server RAM (DDR4/DDR5) in Chennai. Please share evaluation or stock details.',
  },
  {
    id: 'cat-nvme-ssd',
    slug: 'nvme-m2-ssd',
    name: 'NVMe M.2 Solid-State Drives',
    category: 'SSD & Storage',
    divisionId: 'ram-storage',
    shortSpec: '256GB / 512GB / 1TB / 2TB · PCIe Gen3 & Gen4 · M.2 2280',
    description:
      'Fast NVMe SSDs for rapid OS boot, heavy compilation, and responsive multitasking. Available for individual laptop upgrades and bulk corporate supply.',
    enquiryType: 'Buy / Sell',
    conditionNote: 'Buy or sell enquiry · Ask for exact models available',
    imageKey: 'ramStorage',
    skuGroup: 'STR-NVME',
    whatsappPrompt:
      'Hello, I am enquiring about NVMe M.2 SSD availability and pricing (or selling surplus drives) in Chennai.',
  },
  {
    id: 'cat-sata-ssd',
    slug: 'sata-ssd-drives',
    name: '2.5" SATA SSD Drives',
    category: 'SSD & Storage',
    divisionId: 'ram-storage',
    shortSpec: '240GB / 480GB / 512GB / 1TB · 2.5-inch Form Factor',
    description:
      'Cost-effective upgrade path to breathe fresh responsiveness into older office desktops and laptops still running mechanical hard drives.',
    enquiryType: 'Buy / Sell',
    conditionNote: 'Buy or sell enquiry · Installation service available in West Mambalam',
    imageKey: 'ramStorage',
    skuGroup: 'STR-SATA',
    whatsappPrompt:
      'Hello, I am interested in 2.5" SATA SSD drives in Chennai. Please share details.',
  },
  {
    id: 'cat-enterprise-hdd',
    slug: 'internal-external-enterprise-hdd',
    name: 'Internal, External & Enterprise HDDs',
    category: 'SSD & Storage',
    divisionId: 'ram-storage',
    shortSpec: '3.5" Desktop, 2.5" Laptop, Portable External & Enterprise SAS/SATA',
    description:
      'High-capacity hard disk drives for backups, CCTV archives, NAS arrays, and server storage bays. Enquire for buying or selling surplus drive inventories.',
    enquiryType: 'Buy / Sell',
    conditionNote: 'Buy or sell enquiry · Capacity & health verified on enquiry',
    imageKey: 'ramStorage',
    skuGroup: 'STR-HDD',
    whatsappPrompt:
      'Hello, I would like to enquire about internal/external/enterprise hard disks in Chennai.',
  },
  {
    id: 'cat-accessories',
    slug: 'computer-accessories-peripherals',
    name: 'Computer Accessories & Peripherals',
    category: 'Accessories',
    divisionId: 'used-computers',
    shortSpec: 'Adapters · Docking Stations · Keyboards & Mice · Displays & Cables',
    description:
      'Essential workplace peripherals including laptop chargers, Type-C hubs, wired/wireless keyboards, monitors, patch cables, and display adapters.',
    enquiryType: 'Enquire',
    conditionNote: 'Compatibility verified against your device model',
    imageKey: 'officeNetworking',
    skuGroup: 'ACC-GEN',
    whatsappPrompt:
      'Hello, I am looking for computer accessories / laptop chargers / peripherals in Chennai. Please assist me.',
  },
];
