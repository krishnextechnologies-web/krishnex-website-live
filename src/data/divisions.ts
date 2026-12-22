import { SiteImageKey } from '../config/company';

export type DivisionId =
  | 'rentals'
  | 'corporate-buyback'
  | 'ram-storage'
  | 'used-computers'
  | 'repairs'
  | 'networking';

export interface Division {
  id: DivisionId;
  index: string;
  name: string;
  shortName: string;
  path: string;
  tagline: string;
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  imageKey: SiteImageKey;
  summary: string;
  capabilities: string[];
  idealFor: string[];
  whatsappPrompt: string;
  faqs: Array<{ question: string; answer: string }>;
}

export const DIVISIONS: Division[] = [
  {
    id: 'rentals',
    index: '01',
    name: 'Laptop & Desktop Rental',
    shortName: 'Rentals',
    path: '/rentals',
    tagline: 'Flexible business computing on demand across Chennai.',
    seoTitle: 'Laptop, Desktop & MacBook Rental in Chennai | KrishNex Technologies',
    seoDescription:
      'Rent business laptops, desktops, MacBooks, tiny PCs, workstations, and servers in Chennai for corporate onboarding, startups, training centres, and events.',
    heroTitle: 'Laptop, Desktop & MacBook Rentals in Chennai',
    heroSubtitle:
      'Deploy dependable business laptops, MacBooks, desktops, and space-saving tiny PCs for short-term projects, new-hire onboarding, classrooms, and corporate events.',
    imageKey: 'corporateRentalDesk',
    summary:
      'Avoid heavy upfront capital expenditure while keeping your workforce equipped with inspected business hardware configured for daily productivity.',
    capabilities: [
      'Business & high-performance laptops',
      'MacBook Air & MacBook Pro units',
      'Desktop computers & monitors',
      'Compact Tiny PCs for dense desks',
      'Workstations & short-term servers',
      'Bulk deployments across Chennai offices',
    ],
    idealFor: [
      'Corporate employee onboarding',
      'IT companies and engineering teams',
      'Early-stage and scaling startups',
      'Educational institutions and exam labs',
      'Training centres and workshops',
      'Exhibitions, conferences, and temporary projects',
    ],
    whatsappPrompt:
      'Hello, I am interested in laptop/desktop rental in Chennai. Please share available configurations and rental pricing.',
    faqs: [
      {
        question: 'Can we rent systems for both short-term projects and extended corporate use?',
        answer:
          'Yes. Share your required duration, quantity, and preferred configuration through our WhatsApp enquiry form so we can confirm unit availability and rental terms.',
      },
      {
        question: 'Do you support bulk laptop delivery for offices in Chennai?',
        answer:
          'Yes, bulk deliveries across Chennai localities such as West Mambalam, Guindy, T. Nagar, OMR, Sholinganallur, Ambattur, and Porur can be arranged based on fleet availability and schedule.',
      },
      {
        question: 'What information helps you prepare a rental quote faster?',
        answer:
          'Let us know the device type (laptop, desktop, MacBook, or tiny PC), approximate quantity, RAM/storage/processor requirements, rental duration, and delivery locality.',
      },
    ],
  },
  {
    id: 'corporate-buyback',
    index: '02',
    name: 'Corporate IT Buyback',
    shortName: 'Buyback',
    path: '/corporate-buyback',
    tagline: 'Turn unused corporate IT assets into fair residual value.',
    seoTitle: 'Corporate IT Asset Buyback & Bulk Computer Buyers Chennai | KrishNex',
    seoDescription:
      'Bulk IT asset buyback in Chennai for corporate laptops, desktops, MacBooks, workstations, and servers. Transparent evaluation and scheduled pickup.',
    heroTitle: 'Turn Your Unused IT Assets Into Value.',
    heroSubtitle:
      'Structured bulk purchasing for companies upgrading employee fleets, relocating offices, or retiring surplus laptops, desktops, MacBooks, workstations, and servers in Chennai.',
    imageKey: 'bentoBuybackVault',
    summary:
      'From ten machines to full-floor office clearances, we assess your inventory transparently and issue clear quotations without drawn-out broker chains.',
    capabilities: [
      'Bulk corporate laptop procurement',
      'Office desktop & monitor clearance',
      'MacBook & creative fleet buyback',
      'Server & rack hardware liquidation',
      'Employee hardware refresh buyouts',
      'Scheduled Chennai collection subject to assessment',
    ],
    idealFor: [
      'IT & software services firms upgrading laptops',
      'Enterprises downsizing or consolidating offices',
      'Startups transitioning teams to new hardware',
      'Institutions retiring legacy computer labs',
      'Admin, IT, and procurement managers',
    ],
    whatsappPrompt:
      'Hello, we have corporate IT assets available for bulk sale. We would like to discuss your buyback service.',
    faqs: [
      {
        question: 'What types of corporate hardware do you purchase in bulk?',
        answer:
          'We evaluate corporate laptops, desktops, Apple MacBooks, workstations, servers, RAM modules, SSDs, and related IT hardware depending on model, age, and working condition.',
      },
      {
        question: 'How does the evaluation and quotation process work?',
        answer:
          'Send your asset list with approximate model specifications, quantities, and condition notes via WhatsApp. We review the list, schedule physical inspection if needed, and share a transparent offer.',
      },
      {
        question: 'Do you handle pickup inside Chennai?',
        answer:
          'Yes, Chennai-wide collection can be scheduled for approved corporate buyback lots subject to assessment, volume, and site access.',
      },
    ],
  },
  {
    id: 'ram-storage',
    index: '03',
    name: 'RAM & Storage Trading',
    shortName: 'RAM & Storage',
    path: '/ram-storage',
    tagline: 'Active buying and selling of DDR4, DDR5, NVMe, SATA SSD & enterprise drives.',
    seoTitle: 'DDR4 & DDR5 RAM, NVMe SSD & Hard Disk Buyers/Sellers Chennai | KrishNex',
    seoDescription:
      'Buy and sell DDR4/DDR5 laptop, desktop & server RAM, NVMe SSDs, SATA SSDs, and internal/external hard disks in Chennai. Individual and bulk enquiries.',
    heroTitle: 'RAM & Storage Trading Across Chennai',
    heroSubtitle:
      'Reliable sourcing and buying of DDR4 and DDR5 memory modules, NVMe M.2 drives, SATA SSDs, and enterprise hard disks for individual upgrades and bulk IT requirements.',
    imageKey: 'memoryStorageFlatlay',
    summary:
      'Whether you need matching server RAM for a datacentre rack or want to liquidate surplus desktop memory sticks and drives, we handle both buying and selling directly.',
    capabilities: [
      'DDR4 & DDR5 Desktop RAM',
      'DDR4 & DDR5 Laptop SO-DIMM RAM',
      'DDR4 & DDR5 ECC / Server RAM',
      'NVMe M.2 & SATA Solid-State Drives',
      'Internal & External Hard Disk Drives',
      'Enterprise storage drives & bulk lots',
    ],
    idealFor: [
      'IT procurement teams sourcing upgrades',
      'System integrators & PC builders',
      'Data centres and server administrators',
      'Businesses liquidating spare memory/storage stock',
      'Individual users upgrading laptops or desktops',
    ],
    whatsappPrompt:
      'Hello, I am interested in buying/selling DDR4/DDR5 RAM or storage drives in Chennai. Please share further details.',
    faqs: [
      {
        question: 'Do you handle both single-module purchases and bulk trading?',
        answer:
          'Yes. You can enquire for a single laptop RAM or SSD upgrade, or send a bulk requirement or surplus lot list over WhatsApp for a direct quotation.',
      },
      {
        question: 'Which RAM generations and form factors do you trade?',
        answer:
          'We actively deal in DDR4 and DDR5 desktop UDIMM, laptop SO-DIMM, and server ECC/RDIMM memory modules subject to current stock and verification.',
      },
      {
        question: 'How do I check current availability and pricing?',
        answer:
          'Because component pricing moves frequently with market supply, all quotes are shared directly on WhatsApp based on the exact capacity, speed, and quantity you specify.',
      },
    ],
  },
  {
    id: 'used-computers',
    index: '04',
    name: 'Used Computer Sales',
    shortName: 'Used Computers',
    path: '/used-computers',
    tagline: 'Professionally inspected pre-owned laptops, desktops, MacBooks & servers.',
    seoTitle: 'Used Laptops, Desktops, MacBooks & Servers for Sale Chennai | KrishNex',
    seoDescription:
      'Enquire for used and refurbished business laptops, desktops, MacBooks, workstations, and servers in Chennai. Direct availability checks via WhatsApp.',
    heroTitle: 'Inspected Pre-Owned IT Hardware for Business & Home',
    heroSubtitle:
      'Explore pre-owned business laptops, desktop systems, MacBooks, refurbished workstations, and enterprise servers. Enquire on WhatsApp for real-time availability and exact specifications.',
    imageKey: 'stagingWarehouse',
    summary:
      'Every pre-owned system inquiry is answered against actual current inventory—no outdated price tags or fabricated stock counters.',
    capabilities: [
      'Business-series used laptops',
      'Pre-owned office desktops & mini PCs',
      'Used Apple MacBook Air & Pro',
      'Refurbished engineering workstations',
      'Enterprise used rack & tower servers',
      'Essential computer accessories & peripherals',
    ],
    idealFor: [
      'Small and medium businesses managing budgets',
      'Students, freelancers, and remote professionals',
      'Accounting and back-office operations',
      'Developers needing dependable secondary machines',
      'Labs and training institutes',
    ],
    whatsappPrompt:
      'Hello, I am interested in used laptops, desktops, MacBooks, or servers. Please share current availability, specifications, and pricing.',
    faqs: [
      {
        question: 'Why are live prices and stock counts not listed online?',
        answer:
          'Pre-owned hardware configurations change daily as units are procured and sold. Sharing your budget and workload on WhatsApp ensures you receive accurate availability, exact condition notes, and applicable terms.',
      },
      {
        question: 'Can I confirm warranty terms before purchasing?',
        answer:
          'Yes. Warranty coverage varies by product category and condition. Please ask our team on WhatsApp for the exact warranty and testing details of the specific unit you enquire about.',
      },
      {
        question: 'Can businesses order matching configurations in quantity?',
        answer:
          'Yes, let us know the quantity and required specs so we can check matching lots or recommend closely matched alternatives.',
      },
    ],
  },
  {
    id: 'repairs',
    index: '05',
    name: 'Laptop & MacBook Repairs',
    shortName: 'Repairs',
    path: '/repairs',
    tagline: 'Component-level diagnostics, screen replacements & upgrades in Chennai.',
    seoTitle: 'MacBook & Laptop Repair Services in West Mambalam, Chennai | KrishNex',
    seoDescription:
      'Professional laptop repair, desktop repair, MacBook logic board & screen replacement, battery/keyboard replacement, RAM/SSD upgrades, and OS setup in Chennai.',
    heroTitle: 'Precision Laptop, Desktop & MacBook Repair Services',
    heroSubtitle:
      'Systematic troubleshooting, display and battery replacement, motherboard and MacBook logic board diagnostics, hardware upgrades, and software installation in West Mambalam, Chennai.',
    imageKey: 'repairLabBench',
    summary:
      'We diagnose the root hardware or software issue clearly before starting work, helping you choose between repair, component replacement, or a sensible upgrade.',
    capabilities: [
      'Laptop & desktop diagnostics',
      'MacBook & laptop screen replacement',
      'Motherboard & logic board repair',
      'Battery & keyboard replacement',
      'RAM & SSD performance upgrades',
      'OS installation & troubleshooting',
    ],
    idealFor: [
      'Working professionals relying on daily laptops',
      'MacBook users needing board or display service',
      'Offices experiencing system slowdowns or faults',
      'Students facing sudden hardware damage',
      'Teams standardising OS and software setups',
    ],
    whatsappPrompt:
      'Hello, I would like to book a MacBook/laptop repair service. Please guide me through the process.',
    faqs: [
      {
        question: 'Should I visit West Mambalam or message first on WhatsApp?',
        answer:
          'Messaging first on WhatsApp with your brand, model number, and symptom helps us confirm whether the model is supported and advise on expected diagnostic steps before you bring the device in.',
      },
      {
        question: 'Do you repair both Windows laptops and Apple MacBooks?',
        answer:
          'Yes, we handle common hardware faults, display replacements, battery/keyboard swaps, upgrades, and board-level diagnostics across major Windows laptop lines and MacBook models.',
      },
      {
        question: 'Will I receive confirmation before major parts are replaced?',
        answer:
          'Yes. After inspection, we share our diagnostic finding and quotation over WhatsApp or phone so you can approve the repair clearly.',
      },
    ],
  },
  {
    id: 'networking',
    index: '06',
    name: 'Hardware & Networking',
    shortName: 'Networking',
    path: '/networking',
    tagline: 'Structured LAN setups, server support, and ongoing office IT maintenance.',
    seoTitle: 'Office Networking, LAN Setup, Server Support & AMC Chennai | KrishNex',
    seoDescription:
      'Reliable office networking, structured LAN cabling, server setup, IT infrastructure support, hardware sales, and computer AMC services in Chennai.',
    heroTitle: 'Office Networking, Server Support & IT Infrastructure',
    heroSubtitle:
      'Dependable structured LAN deployment, network fault isolation, server installation, hardware procurement, and annual maintenance contracts (AMC) built for Chennai offices.',
    imageKey: 'networkRackBlue',
    summary:
      'Keep your office connected and maintainable with clean cabling, sensible switch/router layouts, hardware supply, and structured ongoing technical support.',
    capabilities: [
      'Structured LAN cabling & rack setup',
      'Office Wi-Fi & switch configuration',
      'Network troubleshooting & diagnostics',
      'Server setup & maintenance support',
      'Computer hardware sales & integration',
      'Annual Maintenance Contracts (AMC)',
    ],
    idealFor: [
      'Growing offices opening new floors in Chennai',
      'SMBs needing dependable network uptime',
      'Clinics, studios, CA firms, and retail offices',
      'Companies without a full-time internal IT team',
      'Businesses consolidating hardware support under one vendor',
    ],
    whatsappPrompt:
      'Hello, I am looking for office networking, LAN setup, or IT infrastructure AMC support in Chennai. Please connect with me.',
    faqs: [
      {
        question: 'Can you help set up networking for a new office space in Chennai?',
        answer:
          'Yes. Share your office floor area, approximate number of workstations/ports, and location on WhatsApp to arrange a site assessment and structured networking plan.',
      },
      {
        question: 'What does an Annual Maintenance Contract (AMC) cover?',
        answer:
          'AMC scope is tailored to the number of desktops, laptops, servers, and network devices you operate. Contact us to discuss a custom preventive and support agreement.',
      },
      {
        question: 'Do you troubleshoot slow or dropping office networks?',
        answer:
          'Yes, we isolate cabling faults, switch bottlenecks, router misconfigurations, IP conflicts, and endpoint hardware issues across Chennai offices subject to location scheduling.',
      },
    ],
  },
];

export const DIVISION_BY_ID: Record<DivisionId, Division> = DIVISIONS.reduce(
  (acc, div) => {
    acc[div.id] = div;
    return acc;
  },
  {} as Record<DivisionId, Division>
);
