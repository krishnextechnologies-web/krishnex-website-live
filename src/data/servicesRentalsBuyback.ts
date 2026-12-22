import { SiteImageKey } from '../config/company';
import { DivisionId } from './divisions';

export interface ServicePageData {
  slug: string;
  title: string;
  shortTitle: string;
  divisionId: DivisionId;
  imageKey: SiteImageKey;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  heroSubtitle: string;
  overview: string[];
  benefits: string[];
  customerTypes: string[];
  serviceNotes: Array<{ label: string; detail: string }>;
  localityNote: string;
  faqs: Array<{ question: string; answer: string }>;
  relatedSlugs: string[];
  whatsappPrompt: string;
  featuredCoreCard?: {
    order: number;
    summary: string;
  };
  formKind: 'rental' | 'buyback' | 'component' | 'repair' | 'contact';
}

export const RENTAL_AND_BUYBACK_SERVICES: ServicePageData[] = [
  // ---- RENTALS (7) ----
  {
    slug: 'laptop-rental-chennai',
    title: 'Laptop Rental in Chennai',
    shortTitle: 'Laptop Rental',
    divisionId: 'rentals',
    imageKey: 'rentalFleet',
    seoTitle: 'Laptop Rental in Chennai – Business & Project Laptops | KrishNex',
    seoDescription:
      'Flexible laptop rental in Chennai for IT teams, startups, onboarding, training, and events. Enquire on WhatsApp for configurations and quotes.',
    h1: 'Laptop Rental in Chennai',
    heroSubtitle:
      'Dependable business and performance laptops ready for short-term projects, new hires, training batches, and temporary teams across Chennai.',
    overview: [
      'Buying new notebooks for every temporary project or onboarding wave locks up working capital and creates idle hardware once engagements wrap up. Our Chennai laptop rental service gives businesses and individuals immediate access to tested machines sized to the actual workload.',
      'Share your preferred processor tier, RAM, SSD capacity, screen size, and rental period over WhatsApp. Based on live fleet readiness, we match practical configurations and confirm pickup from West Mambalam or Chennai delivery coordination.',
    ],
    benefits: [
      'Flexible rental terms aligned with project duration',
      'Business-grade chassis suited for daily multitasking',
      'Avoid upfront capital purchase and depreciation overhead',
      'Single-unit and multi-system enquiries handled directly',
      'Pre-dispatch hardware check before handover',
    ],
    customerTypes: [
      'Software and IT consulting teams',
      'Startups scaling headcount rapidly',
      'Corporate training institutes',
      'Audit, exam, and event coordinators',
      'Independent consultants on short assignments',
    ],
    serviceNotes: [
      { label: 'Configurations', detail: 'Everyday office laptops through high-RAM developer notebooks (subject to stock)' },
      { label: 'Booking Method', detail: 'Direct WhatsApp quote with quantity, specs, duration, and locality' },
      { label: 'Coverage', detail: 'West Mambalam hub with delivery across Chennai based on order scope' },
    ],
    localityNote:
      'Frequently requested by teams operating around West Mambalam, T. Nagar, Guindy, Nungambakkam, Velachery, Perungudi, OMR, Sholinganallur, and Porur. Availability depends on live fleet scheduling.',
    faqs: [
      {
        question: 'Can I rent just one laptop or do you only supply companies?',
        answer:
          'Both individual short-term requests and corporate fleet orders are welcome. Reach out on WhatsApp with your requirement so we can confirm availability and documentation requirements.',
      },
      {
        question: 'How quickly can laptops be quoted?',
        answer:
          'Once you send your configuration, quantity, duration, and delivery locality on WhatsApp, our team responds directly with available options and terms.',
      },
    ],
    relatedSlugs: ['corporate-laptop-rental', 'bulk-laptop-rental', 'macbook-rental-chennai', 'desktop-rental-chennai'],
    whatsappPrompt: 'Hello, I am interested in laptop rental in Chennai. Please share available configurations and rental pricing.',
    featuredCoreCard: {
      order: 1,
      summary: 'Business and high-performance notebooks for projects, onboarding, training, and events.',
    },
    formKind: 'rental',
  },
  {
    slug: 'desktop-rental-chennai',
    title: 'Desktop Rental in Chennai',
    shortTitle: 'Desktop Rental',
    divisionId: 'rentals',
    imageKey: 'rentalFleet',
    seoTitle: 'Desktop Rental in Chennai – Office PCs & Monitors | KrishNex',
    seoDescription:
      'Rent reliable desktop computers with monitors for offices, BPOs, exam labs, and temporary setups across Chennai. Fast WhatsApp quotations.',
    h1: 'Desktop Rental in Chennai',
    heroSubtitle:
      'Stable desktop computers and monitor pairings engineered for continuous shift work, computer labs, back-office operations, and seasonal staffing.',
    overview: [
      'When desks stay fixed and sustained thermal performance matters, desktop computers remain the most economical and serviceable choice for Chennai workplaces. Renting desktops removes long lead times when standing up a new operations bay or temporary project room.',
      'We supply standard tower and small-form-factor desktop configurations alongside optional monitors, keyboards, and mice—matched to your workload and floor layout.',
    ],
    benefits: [
      'Sustained cooling and desktop ergonomics for long shifts',
      'Easy RAM, storage, and display pairing',
      'Cost-effective option for labs and BPO floors',
      'Quick scaling up or down as seat counts change',
    ],
    customerTypes: [
      'BPO and customer-support operations',
      'Accounting and GST filing teams',
      'Educational institutions and testing labs',
      'Co-working spaces expanding fixed desks',
    ],
    serviceNotes: [
      { label: 'Form Factors', detail: 'Tower desktops, SFF systems, and paired display sets' },
      { label: 'Typical Use', detail: 'Multi-shift desks, training centres, seasonal back-office drives' },
      { label: 'Delivery', detail: 'Coordinated across Chennai subject to quantity and site readiness' },
    ],
    localityNote:
      'Serving desktop rental requirements in Ambattur, Guindy, Saidapet, Ashok Nagar, Kodambakkam, Tambaram, Chromepet, and across Chennai.',
    faqs: [
      {
        question: 'Are monitors, keyboards, and mice included with desktop rentals?',
        answer:
          'You can request complete workstation bundles (CPU, monitor, keyboard, and mouse) or CPU-only units if your office already has displays in place.',
      },
      {
        question: 'Can desktops be upgraded with extra RAM before deployment?',
        answer:
          'Yes, let us know your memory and SSD requirements when sending your WhatsApp enquiry so we can quote an appropriately configured unit.',
      },
    ],
    relatedSlugs: ['tiny-pc-rental-chennai', 'computer-rental-for-offices', 'laptop-rental-chennai', 'lan-network-setup-chennai'],
    whatsappPrompt: 'Hello, I am interested in desktop rental in Chennai. Please share available configurations and rental terms.',
    featuredCoreCard: {
      order: 2,
      summary: 'Tower and SFF desktops with optional monitors for offices, BPOs, and computer labs.',
    },
    formKind: 'rental',
  },
  {
    slug: 'macbook-rental-chennai',
    title: 'MacBook Rental in Chennai',
    shortTitle: 'MacBook Rental',
    divisionId: 'rentals',
    imageKey: 'heroSuite',
    seoTitle: 'MacBook Rental in Chennai – MacBook Air & Pro | KrishNex',
    seoDescription:
      'Rent Apple MacBook Air and MacBook Pro units in Chennai for iOS development, design sprints, media production, and executive events.',
    h1: 'MacBook Rental in Chennai',
    heroSubtitle:
      'Access Apple MacBook Air and MacBook Pro systems for iOS builds, creative editing, UI/UX teams, and executive presentations without upfront ownership.',
    overview: [
      'Creative agencies, mobile app developers, and keynote presenters frequently need macOS hardware for defined project windows rather than permanent capex. Our MacBook rental service supplies inspected Apple notebooks suited for demanding creative and engineering tasks.',
      'Confirm your preferred screen size, memory tier, and exact rental schedule on WhatsApp so we can match available MacBook Air or MacBook Pro stock.',
    ],
    benefits: [
      'Ideal for Xcode / iOS development sprints and app builds',
      'Sharp colour-accurate displays for design and editing review',
      'Avoid high upfront MacBook acquisition cost for temporary seats',
      'Clean handover with charging adapter checked prior to dispatch',
    ],
    customerTypes: [
      'Mobile app development agencies',
      'Video editors and motion designers',
      'UI/UX consultancies and creative studios',
      'Corporate event organisers and leadership teams',
    ],
    serviceNotes: [
      { label: 'Models', detail: 'MacBook Air and MacBook Pro lines subject to live fleet stock' },
      { label: 'Accessories', detail: 'Power adapter included; enquire separately for hubs/adapters' },
      { label: 'Enquiry', detail: 'Share macOS requirement, RAM/SSD preference, and dates on WhatsApp' },
    ],
    localityNote:
      'Popular with studios, agencies, and product teams in Nungambakkam, T. Nagar, Adyar, Anna Nagar, Guindy, Perungudi, and OMR.',
    faqs: [
      {
        question: 'Can we rent MacBooks for a short conference or product demo?',
        answer:
          'Yes, let us know the event dates, venue locality in Chennai, and number of MacBooks needed so we can confirm availability and booking terms.',
      },
      {
        question: 'Are Apple Silicon or Intel MacBooks available?',
        answer:
          'Availability varies by booking calendar. Message us your required chip architecture and memory size on WhatsApp for live availability.',
      },
    ],
    relatedSlugs: ['laptop-rental-chennai', 'corporate-laptop-rental', 'used-macbook-sales-chennai', 'macbook-repair-chennai'],
    whatsappPrompt: 'Hello, I am interested in MacBook rental in Chennai. Please share available Air/Pro models and rental pricing.',
    featuredCoreCard: {
      order: 3,
      summary: 'MacBook Air and Pro systems for iOS development, design teams, and executive events.',
    },
    formKind: 'rental',
  },
  {
    slug: 'tiny-pc-rental-chennai',
    title: 'Tiny PC Rental in Chennai',
    shortTitle: 'Tiny PC Rental',
    divisionId: 'rentals',
    imageKey: 'heroSuite',
    seoTitle: 'Tiny PC & Mini Desktop Rental in Chennai | KrishNex Technologies',
    seoDescription:
      'Compact Tiny PC and mini desktop rentals in Chennai for tight office desks, kiosks, billing counters, and exhibition booths.',
    h1: 'Tiny PC Rental in Chennai',
    heroSubtitle:
      'Ultra-compact mini desktops that deliver full business computing performance while freeing valuable desk and floor space.',
    overview: [
      'Traditional desktop towers take up legroom, collect dust, and complicate cable routing in compact Chennai offices and exhibition stalls. Tiny PCs solve that footprint challenge while maintaining desktop-class reliability, wired Ethernet, and dual-monitor support.',
      'They mount effortlessly behind displays or sit flush on reception counters, making them ideal for high-density seating layouts, training pods, and event kiosks.',
    ],
    benefits: [
      'Minimal desk footprint and neat cable routing',
      'Lower acoustic noise and power draw than bulky towers',
      'Quick to transport and set up for multi-day exhibitions',
      'Compatible with standard monitors, keyboards, and LAN drops',
    ],
    customerTypes: [
      'Exhibition stalls and trade-show organisers',
      'High-density sales and support floors',
      'Retail POS and billing counters',
      'Boutique offices with minimal desk space',
    ],
    serviceNotes: [
      { label: 'Chassis', detail: 'Ultra-small form factor (USFF) enterprise mini PCs' },
      { label: 'Mounting', detail: 'Desk-top placement or monitor-adjacent setups' },
      { label: 'Pairing', detail: 'Available standalone or paired with monitors and peripherals' },
    ],
    localityNote:
      'Delivered to business hubs including West Mambalam, Vadapalani, Guindy, Adyar, OMR, Tambaram, and exhibition venues around Chennai.',
    faqs: [
      {
        question: 'Can a Tiny PC run dual monitors for office work?',
        answer:
          'Many enterprise Tiny PCs support dual displays. Mention your monitor port types (HDMI/DisplayPort) in your WhatsApp message so we supply matching units or cables.',
      },
      {
        question: 'Is Tiny PC rental suitable for a 3-day Chennai trade show?',
        answer:
          'Yes, Tiny PCs are compact and quick to deploy inside exhibition kiosks and registration counters.',
      },
    ],
    relatedSlugs: ['desktop-rental-chennai', 'computer-rental-for-offices', 'bulk-laptop-rental', 'used-desktop-sales-chennai'],
    whatsappPrompt: 'Hello, I am interested in Tiny PC rental in Chennai. Please share configurations and availability.',
    featuredCoreCard: {
      order: 4,
      summary: 'Space-saving mini desktops for dense desks, kiosks, billing counters, and exhibitions.',
    },
    formKind: 'rental',
  },
  {
    slug: 'corporate-laptop-rental',
    title: 'Corporate Laptop Rental',
    shortTitle: 'Corporate Rental',
    divisionId: 'rentals',
    imageKey: 'rentalFleet',
    seoTitle: 'Corporate Laptop Rental Chennai – Onboarding & Enterprise Teams | KrishNex',
    seoDescription:
      'Dedicated corporate laptop rental in Chennai for employee onboarding, contract teams, and project expansions. Tailored quotations via WhatsApp.',
    h1: 'Corporate Laptop Rental in Chennai',
    heroSubtitle:
      'Predictable, business-ready notebook fleets tailored for HR onboarding, contract staffing, IT delivery centres, and expanding enterprise teams.',
    overview: [
      'Growing organizations cannot wait weeks on purchase-order approvals when new engineers, analysts, or contractors start on Monday. Our corporate laptop rental workflow streamlines hardware provisioning so teams can ramp up on schedule.',
      'We work with IT admins, founders, and procurement managers to match uniform processor and memory tiers across teams, making imaging and endpoint management far simpler.',
    ],
    benefits: [
      'Consistent specifications across multi-seat cohorts',
      'Aligned to contract hiring cycles and client project timelines',
      'Preserve cash flow compared to outright bulk purchases',
      'Direct coordination with one Chennai hardware point of contact',
    ],
    customerTypes: [
      'Enterprise IT delivery teams',
      'Staffing and contract-placement firms',
      'Funded startups in rapid hiring phases',
      'Audit and consulting project teams',
    ],
    serviceNotes: [
      { label: 'Procurement', detail: 'Structured quotes for HR, admin, and IT purchase teams' },
      { label: 'Standardization', detail: 'Matched RAM/SSD tiers subject to live fleet quantities' },
      { label: 'Timeline', detail: 'Share onboarding date early for smooth scheduling' },
    ],
    localityNote:
      'Supporting corporate corridors including Guindy Industrial Estate, Perungudi, Sholinganallur, OMR, T. Nagar, Nungambakkam, and Ambattur.',
    faqs: [
      {
        question: 'Can we start with a small batch and add more laptops as hiring grows?',
        answer:
          'Yes, corporate accounts frequently scale quantities in phases. Share your expected ramp-up schedule on WhatsApp so we can plan availability accordingly.',
      },
      {
        question: 'What documents are typically required for corporate rentals?',
        answer:
          'Standard company identification and agreement terms are shared during the quotation step based on order size and duration.',
      },
    ],
    relatedSlugs: ['bulk-laptop-rental', 'computer-rental-for-offices', 'laptop-rental-chennai', 'corporate-laptop-buyback-chennai'],
    whatsappPrompt: 'Hello, we need corporate laptop rentals for our team in Chennai. Please share enterprise rental options and pricing.',
    formKind: 'rental',
  },
  {
    slug: 'bulk-laptop-rental',
    title: 'Bulk Laptop Rental',
    shortTitle: 'Bulk Rental',
    divisionId: 'rentals',
    imageKey: 'corporateBuyback',
    seoTitle: 'Bulk Laptop Rental Chennai – Training, Exams & Large Events | KrishNex',
    seoDescription:
      'Bulk laptop rentals in Chennai for corporate training sessions, workshops, campus placements, assessments, and hackathons.',
    h1: 'Bulk Laptop Rental in Chennai',
    heroSubtitle:
      'High-quantity laptop staging for workshops, certification exams, coding bootcamps, campus drives, and multi-day enterprise training programs.',
    overview: [
      'Coordinating dozens of identical laptops for a single-week training batch or recruitment drive requires careful preparation, battery checks, and reliable transport. Our bulk rental desk handles multi-system scheduling so organisers can focus on their curriculum or event.',
      'Provide your seat count, required operating system or RAM floor, venue address in Chennai, and lead date—we will confirm exact availability and logistics transparently.',
    ],
    benefits: [
      'Matched hardware classes for uniform classroom experience',
      'Pre-handover power adapter and screen verification',
      'Coordinated Chennai dispatch for scheduled training venues',
      'Single point of WhatsApp communication throughout the booking',
    ],
    customerTypes: [
      'Corporate L&D and onboarding trainers',
      'Colleges hosting hackathons and placement drives',
      'IT certification and bootcamp providers',
      'Conference and seminar management teams',
    ],
    serviceNotes: [
      { label: 'Lead Time', detail: 'Advance notice recommended for higher unit counts' },
      { label: 'Logistics', detail: 'Chennai venue drop and collection subject to scheduling' },
      { label: 'Power & LAN', detail: 'Confirm outlet and charger requirements during booking' },
    ],
    localityNote:
      'Available across Chennai educational and business zones including Anna Nagar, Vadapalani, Guindy, Velachery, Tambaram, and OMR.',
    faqs: [
      {
        question: 'How far in advance should we book a bulk laptop rental?',
        answer:
          'For larger batches, reaching out a week or two ahead gives the widest selection of matching configurations, though urgent requirements can always be checked on WhatsApp.',
      },
      {
        question: 'Can bulk units be delivered directly to our hotel or training venue?',
        answer:
          'Yes, direct venue delivery and pickup in Chennai can be arranged as part of the rental quote subject to access permissions and schedule.',
      },
    ],
    relatedSlugs: ['corporate-laptop-rental', 'laptop-rental-chennai', 'computer-rental-for-offices', 'tiny-pc-rental-chennai'],
    whatsappPrompt: 'Hello, we require bulk laptops on rent in Chennai for a training/event. Please share availability and quote.',
    formKind: 'rental',
  },
  {
    slug: 'computer-rental-for-offices',
    title: 'Computer Rental for Offices',
    shortTitle: 'Office Rentals',
    divisionId: 'rentals',
    imageKey: 'rentalFleet',
    seoTitle: 'Computer Rental for Offices in Chennai – Complete Seat Setup | KrishNex',
    seoDescription:
      'Equip Chennai offices with rented laptops, desktops, tiny PCs, monitors, and networking hardware under flexible business terms.',
    h1: 'Computer Rental for Offices in Chennai',
    heroSubtitle:
      'Outfit an entire office floor—or expand an existing bay—with matched laptops, desktops, tiny PCs, monitors, and essential network setup.',
    overview: [
      'Setting up a branch office or project war room in Chennai often requires balancing tight move-in dates with hardware procurement lead times. Combining desktop, laptop, and tiny PC rentals with our office networking services lets you stand up productive desks faster.',
      'We help small businesses and mid-sized companies pick practical hardware tiers aligned to each department—lightweight notebooks for sales, dual-display desktops for finance, and compact tiny PCs for reception and ops.',
    ],
    benefits: [
      'Mixed fleet capability across laptops, desktops, MacBooks & tiny PCs',
      'Optional pairing with structured LAN and Wi-Fi office setup',
      'Simplified hardware management under one local Chennai vendor',
      'Clear scaling options when headcount shifts',
    ],
    customerTypes: [
      'New Chennai branch offices',
      'Project-based engineering and EPC firms',
      'Growing SMEs and co-working occupants',
      'Seasonal sales and operations teams',
    ],
    serviceNotes: [
      { label: 'Scope', detail: 'From compact 5-seat rooms to multi-bay office setups' },
      { label: 'Add-ons', detail: 'LAN cabling, switch setup, and AMC available separately' },
      { label: 'Consultation', detail: 'Share your seating chart or headcount on WhatsApp' },
    ],
    localityNote:
      'Supporting office setups across West Mambalam, T. Nagar, Ashok Nagar, Guindy, Nungambakkam, Mogappair, Ambattur, Perungudi, and Sholinganallur.',
    faqs: [
      {
        question: 'Can you handle both office computer rentals and LAN networking together?',
        answer:
          'Yes. Our networking division can coordinate structured LAN cabling and Wi-Fi setup alongside your hardware rental deployment.',
      },
      {
        question: 'Can different teams receive different system specifications?',
        answer:
          'Absolutely. Share each role requirement (e.g., admin, dev, design) and we will prepare a grouped quotation.',
      },
    ],
    relatedSlugs: ['corporate-laptop-rental', 'desktop-rental-chennai', 'office-networking-solutions-chennai', 'computer-amc-chennai'],
    whatsappPrompt: 'Hello, we want to rent computers for our office in Chennai. Please guide us with options and a quote.',
    formKind: 'rental',
  },

  // ---- CORPORATE BUYBACK (5) ----
  {
    slug: 'corporate-laptop-buyback-chennai',
    title: 'Corporate Laptop Buyback in Chennai',
    shortTitle: 'Laptop Buyback',
    divisionId: 'corporate-buyback',
    imageKey: 'corporateBuyback',
    seoTitle: 'Corporate Laptop Buyback Chennai – Bulk Used Laptop Buyers | KrishNex',
    seoDescription:
      'Sell corporate laptops in bulk in Chennai. Transparent evaluation, competitive buyback quotations, and scheduled office collection subject to assessment.',
    h1: 'Corporate Laptop Buyback in Chennai',
    heroSubtitle:
      'Convert decommissioned, surplus, or refresh-cycle corporate laptops into timely residual value with direct Chennai-based evaluation.',
    overview: [
      'When enterprises complete a 3-to-4-year laptop refresh, retired notebooks quickly pile up in storage rooms—losing value every month. We work directly with IT managers, admin teams, and procurement heads in Chennai to purchase corporate laptop lots transparently.',
      'Share a simple spreadsheet summary or WhatsApp message listing brands, processor generations, RAM/SSD specs, approximate quantities, and working condition to initiate your evaluation.',
    ],
    benefits: [
      'Direct bulk buyer—no multi-layer broker delays',
      'Clear per-lot evaluation based on real configuration and condition',
      'Frees office storage space after fleet refreshes',
      'Scheduled pickup inside Chennai subject to lot assessment',
    ],
    customerTypes: [
      'IT services and SaaS companies',
      'Corporate admin and facility managers',
      'Startups pivoting or relocating offices',
      'Organizations running employee laptop replacement drives',
    ],
    serviceNotes: [
      { label: 'Inventory Details', detail: 'Brand, model/generation, RAM, storage, charger status, quantity' },
      { label: 'Inspection', detail: 'Physical evaluation arranged prior to final settlement' },
      { label: 'Collection', detail: 'Chennai-wide pickup available subject to assessment and volume' },
    ],
    localityNote:
      'Active corporate laptop buyback evaluations across Guindy, T. Nagar, OMR, Perungudi, Sholinganallur, Ambattur, Anna Nagar, and West Mambalam.',
    faqs: [
      {
        question: 'Do you buy mixed-brand corporate laptop lots?',
        answer:
          'Yes, lots containing a mix of business models (such as Dell, HP, Lenovo, or Apple) can be evaluated together once you share the breakdown.',
      },
      {
        question: 'What if some laptops have battery wear or minor cosmetic marks?',
        answer:
          'Simply note the approximate condition in your enquiry. Our quote transparently accounts for working units, minor defects, and missing chargers.',
      },
    ],
    relatedSlugs: ['bulk-desktop-purchase', 'used-macbook-bulk-purchase', 'corporate-it-asset-disposal', 'used-server-buyback'],
    whatsappPrompt: 'Hello, we have corporate laptops available for bulk buyback in Chennai. Please share your evaluation process.',
    featuredCoreCard: {
      order: 5,
      summary: 'Bulk purchasing and transparent evaluation for corporate laptops, desktops, MacBooks, and servers.',
    },
    formKind: 'buyback',
  },
  {
    slug: 'bulk-desktop-purchase',
    title: 'Bulk Desktop Purchase',
    shortTitle: 'Bulk Desktops',
    divisionId: 'corporate-buyback',
    imageKey: 'corporateBuyback',
    seoTitle: 'Bulk Desktop Computer Buyers in Chennai | KrishNex Technologies',
    seoDescription:
      'Sell used office desktops, workstations, and monitors in bulk across Chennai. Transparent inspection and scheduled clearance.',
    h1: 'Bulk Desktop Purchase in Chennai',
    heroSubtitle:
      'Hassle-free bulk buying for retired office desktops, tower systems, mini PCs, workstations, and paired monitors.',
    overview: [
      'Clearing out dozens of bulky desktop towers and monitors during an office move or floor redesign takes coordination and transport. We purchase corporate desktop lots across Chennai after a clear technical review of specs and quantities.',
      'Whether you are transitioning employees to laptops or decommissioning a training lab, send us your inventory summary on WhatsApp for a direct discussion.',
    ],
    benefits: [
      'Single-lot purchase covering CPUs, monitors, and peripherals where eligible',
      'Coordinated Chennai pickup reducing logistical friction',
      'Clear communication with finance and admin teams',
      'Evaluations based on hardware specs and physical condition',
    ],
    customerTypes: [
      'BPO and call-centre operators',
      'Colleges and computer training centres',
      'Mid-sized firms migrating to laptops',
      'Facilities closing or merging branch offices',
    ],
    serviceNotes: [
      { label: 'Accepted Lots', detail: 'Tower PCs, SFF desktops, Tiny PCs, workstations & matching monitors' },
      { label: 'Quote Basis', detail: 'Processor generation, RAM, SSD/HDD presence, working status' },
      { label: 'Data Note', detail: 'Advise us if drives are being retained or wiped prior to handover' },
    ],
    localityNote:
      'Covering industrial and corporate zones across Ambattur, Guindy, Porur, Velachery, Tambaram, Chromepet, Medavakkam, and central Chennai.',
    faqs: [
      {
        question: 'Can we remove and retain our hard drives before selling the desktops?',
        answer:
          'Yes, many corporate clients prefer retaining drives for internal data-policy compliance. Simply mention that in your list so we value the bare systems accurately.',
      },
      {
        question: 'Do you also purchase used office monitors alongside desktops?',
        answer:
          'Yes, matching monitors in working condition can be included in your bulk evaluation.',
      },
    ],
    relatedSlugs: ['corporate-laptop-buyback-chennai', 'corporate-it-asset-disposal', 'used-server-buyback', 'used-desktop-sales-chennai'],
    whatsappPrompt: 'Hello, we have bulk office desktops available for sale in Chennai. We would like a buyback evaluation.',
    formKind: 'buyback',
  },
  {
    slug: 'used-macbook-bulk-purchase',
    title: 'Used MacBook Bulk Purchase',
    shortTitle: 'MacBook Buyback',
    divisionId: 'corporate-buyback',
    imageKey: 'heroSuite',
    seoTitle: 'Used MacBook Bulk Buyers in Chennai | KrishNex Technologies',
    seoDescription:
      'Bulk buyback of corporate MacBook Air and MacBook Pro fleets in Chennai. Fair model-based assessment and direct WhatsApp quotes.',
    h1: 'Used MacBook Bulk Purchase in Chennai',
    heroSubtitle:
      'Structured buyouts for creative agencies, startups, and enterprises upgrading Apple MacBook Air and MacBook Pro fleets.',
    overview: [
      'Apple laptops retain meaningful resale value when managed properly during a hardware refresh. Our buyback desk evaluates bulk corporate MacBook lots carefully—taking into account model year, chip generation, RAM, SSD capacity, screen condition, and MDM lock status.',
      'Send your MacBook fleet list via WhatsApp so we can review eligibility and provide a clear next step for inspection in Chennai.',
    ],
    benefits: [
      'Dedicated evaluation for MacBook Air and MacBook Pro lots',
      'Model-year and configuration-aware valuation',
      'Ideal for design studios and engineering teams on Apple refresh cycles',
      'Clear checklist for MDM release prior to handover',
    ],
    customerTypes: [
      'Product startups and app studios',
      'Creative, media, and design agencies',
      'Enterprises rotating executive MacBooks',
      'Apple-standardised engineering departments',
    ],
    serviceNotes: [
      { label: 'Important', detail: 'Ensure corporate MDM / iCloud Activation Lock is released before handover' },
      { label: 'Details Needed', detail: 'Model identifier, year/chip, RAM, SSD, charger availability, quantity' },
      { label: 'Inspection', detail: 'Screen, keyboard, battery, and port checks completed on site or at hub' },
    ],
    localityNote:
      'Working with tech and creative organizations across Nungambakkam, T. Nagar, Adyar, Anna Nagar, Guindy, Perungudi, and OMR.',
    faqs: [
      {
        question: 'Can you buy MacBooks that are still tied to company MDM?',
        answer:
          'Units should be properly released from corporate MDM and Activation Lock before final sale so they can be legally reassigned and verified.',
      },
      {
        question: 'What is the minimum quantity for bulk MacBook purchase?',
        answer:
          'Even small team refreshes (3–5+ units) can be discussed directly over WhatsApp alongside larger corporate fleets.',
      },
    ],
    relatedSlugs: ['corporate-laptop-buyback-chennai', 'used-macbook-sales-chennai', 'macbook-rental-chennai', 'corporate-it-asset-disposal'],
    whatsappPrompt: 'Hello, we have used MacBooks available for bulk sale in Chennai. Please share your buyback assessment details.',
    formKind: 'buyback',
  },
  {
    slug: 'used-server-buyback',
    title: 'Used Server Buyback',
    shortTitle: 'Server Buyback',
    divisionId: 'corporate-buyback',
    imageKey: 'officeNetworking',
    seoTitle: 'Used Server Buyback & Decommission Buyers Chennai | KrishNex',
    seoDescription:
      'Sell used rack servers, tower servers, ECC server RAM, and enterprise storage drives in Chennai. Direct technical evaluation.',
    h1: 'Used Server Buyback in Chennai',
    heroSubtitle:
      'Recover value from retired rack servers, tower servers, enterprise memory modules, and server storage arrays during cloud migrations or upgrades.',
    overview: [
      'Moving workloads to the cloud or consolidating server rooms often leaves high-spec enterprise hardware sitting idle. We evaluate used rackmount and tower servers—as well as bulk ECC RAM and enterprise drives—for residual resale value.',
      'Share model numbers, CPU count, RAM total, RAID/drive specs, and location details on WhatsApp for a technically informed review.',
    ],
    benefits: [
      'Evaluation covering chassis, CPUs, ECC RAM, and drive caddies',
      'Helps offset costs during cloud migration or rack refresh projects',
      'Accepts standalone server RAM and enterprise drive lots too',
      'Coordinated site inspection for Chennai server rooms',
    ],
    customerTypes: [
      'Companies migrating workloads to cloud infrastructure',
      'IT infrastructure teams refreshing rack generations',
      'Colocation clients decommissioning legacy racks',
      'Enterprises clearing branch-office tower servers',
    ],
    serviceNotes: [
      { label: 'Hardware Types', detail: '1U/2U/4U rack servers, tower servers, ECC RAM, enterprise drives' },
      { label: 'Spec Sheet', detail: 'Service tags or configuration exports speed up quotation' },
      { label: 'Pickup', detail: 'Scheduled subject to weight, site access, and evaluation' },
    ],
    localityNote:
      'Available for server room clearances across Guindy, Perungudi, Sholinganallur, OMR, Ambattur, and central Chennai business districts.',
    faqs: [
      {
        question: 'Do you purchase server RAM and drives separately if we keep the chassis?',
        answer:
          'Yes, our RAM & Storage trading division actively buys DDR4/DDR5 ECC server memory and enterprise drives independently.',
      },
      {
        question: 'How should we share server configurations for a quote?',
        answer:
          'Model numbers, CPU specs, memory stick count/capacity, and photos of the front/back bays shared via WhatsApp are enough for an initial review.',
      },
    ],
    relatedSlugs: ['server-ram-chennai', 'used-server-sales-chennai', 'corporate-it-asset-disposal', 'server-setup-support-chennai'],
    whatsappPrompt: 'Hello, we have used servers/server hardware available for buyback in Chennai. Please advise on evaluation.',
    formKind: 'buyback',
  },
  {
    slug: 'corporate-it-asset-disposal',
    title: 'Corporate IT Asset Disposal and Procurement',
    shortTitle: 'IT Asset Disposal',
    divisionId: 'corporate-buyback',
    imageKey: 'corporateBuyback',
    seoTitle: 'Corporate IT Asset Disposal & Procurement Chennai | KrishNex',
    seoDescription:
      'Structured office IT asset clearance, buyback liquidation, and hardware procurement coordination in Chennai.',
    h1: 'Corporate IT Asset Disposal & Procurement',
    heroSubtitle:
      'End-to-end support for clearing retiring office IT equipment while helping your business source replacement hardware or rentals cleanly.',
    overview: [
      'Office relocations, mergers, and multi-year hardware refreshes involve two sides of the same workflow: retiring older assets responsibly and standing up newer systems without downtime. We assist Chennai organizations with both bulk asset clearance and practical hardware procurement.',
      'By coordinating buyback valuation alongside replacement sales or short-term rental units, IT teams avoid the clutter of dealing with multiple fragmented vendors.',
    ],
    benefits: [
      'Structured office IT asset clearance under one contact',
      'Option to coordinate replacement rentals or pre-owned supply',
      'Clear inventory review prior to scheduled pickup',
      'Transparent, written commercial quotations',
    ],
    customerTypes: [
      'Corporate admin & workplace teams',
      'Multi-branch enterprises relocating within Chennai',
      'Procurement officers managing fleet transitions',
      'Educational campuses retiring older labs',
    ],
    serviceNotes: [
      { label: 'Scope', detail: 'Laptops, desktops, MacBooks, servers, RAM, storage & peripherals' },
      { label: 'Planning', detail: 'Coordinate timeline ahead of office lease handovers' },
      { label: 'Communication', detail: 'Direct WhatsApp & phone coordination from West Mambalam hub' },
    ],
    localityNote:
      'Supporting corporate office clearances across West Mambalam, T. Nagar, Saidapet, Guindy, Adyar, Porur, Ambattur, and the OMR IT corridor.',
    faqs: [
      {
        question: 'Can you clear an entire floor of mixed IT assets at once?',
        answer:
          'Share an itemized summary of your floor inventory and preferred handover date. We will confirm which assets qualify for buyback and coordinate collection logistics.',
      },
      {
        question: 'Can we trade in old assets while renting or buying replacements?',
        answer:
          'Yes, let us know both your outgoing asset list and incoming hardware requirement so we can review both streams together.',
      },
    ],
    relatedSlugs: ['corporate-laptop-buyback-chennai', 'bulk-desktop-purchase', 'used-server-buyback', 'computer-rental-for-offices'],
    whatsappPrompt: 'Hello, we need corporate IT asset clearance and procurement support in Chennai. Please connect with us.',
    formKind: 'buyback',
  },
];
