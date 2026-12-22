import { ServicePageData } from './servicesRentalsBuyback';

export const REPAIR_AND_NETWORKING_SERVICES: ServicePageData[] = [
  // ---- REPAIR SERVICES (13) ----
  {
    slug: 'laptop-repair-chennai',
    title: 'Laptop Repair in Chennai',
    shortTitle: 'Laptop Repair',
    divisionId: 'repairs',
    imageKey: 'macbookRepair',
    seoTitle: 'Laptop Repair in West Mambalam, Chennai | KrishNex Technologies',
    seoDescription:
      'Reliable laptop repair in Chennai for power issues, broken screens, weak batteries, keyboard faults, overheating, and motherboard diagnostics.',
    h1: 'Laptop Repair in Chennai',
    heroSubtitle:
      'Thorough hardware diagnostics and component repair for Windows laptops—helping you resolve faults cleanly without unnecessary part swaps.',
    overview: [
      'When a work laptop fails to power on, overheats, shows screen lines, or slows to a crawl, clear diagnosis saves both time and money. At our West Mambalam workshop, every machine is checked systematically before repair work or pricing is confirmed.',
      'Message your laptop brand, model, and symptoms on WhatsApp first so we can advise on initial checks and convenient drop-off timing.',
    ],
    benefits: [
      'Clear fault finding before approving repair costs',
      'Support across business and consumer laptop lines',
      'Parts replacement, board diagnostics, and upgrades under one roof',
      'Transparent communication via WhatsApp at every step',
    ],
    customerTypes: [
      'Working professionals and students',
      'Small businesses maintaining office laptops',
      'Freelancers depending on daily machines',
    ],
    serviceNotes: [
      { label: 'Common Faults', detail: 'No power, charging port, screen, battery, keyboard, thermal & hinge issues' },
      { label: 'Approval Process', detail: 'Diagnostic quote shared before proceeding with repairs' },
      { label: 'Location', detail: '78, Brindavan Street, West Mambalam, Chennai – 600033' },
    ],
    localityNote:
      'Easily reachable from West Mambalam, T. Nagar, Ashok Nagar, Kodambakkam, Saidapet, Vadapalani, Guindy, and neighbouring Chennai localities.',
    faqs: [
      {
        question: 'Should I back up my data before submitting my laptop for repair?',
        answer:
          'Whenever the laptop still turns on, keeping a backup of important files is always recommended prior to any hardware or OS service.',
      },
      {
        question: 'Do you repair out-of-warranty laptops?',
        answer:
          'Yes, we service out-of-warranty laptops across major brands once our bench confirms part availability and repair feasibility.',
      },
    ],
    relatedSlugs: ['macbook-repair-chennai', 'laptop-screen-replacement-chennai', 'laptop-motherboard-repair-chennai', 'ram-ssd-upgrades-chennai'],
    whatsappPrompt: 'Hello, I would like to book a laptop repair in Chennai. Brand/Model & Issue:',
    featuredCoreCard: {
      order: 11,
      summary: 'Diagnostics, screen/battery swaps, motherboard & MacBook logic board repairs, and upgrades.',
    },
    formKind: 'repair',
  },
  {
    slug: 'desktop-repair-chennai',
    title: 'Desktop Repair in Chennai',
    shortTitle: 'Desktop Repair',
    divisionId: 'repairs',
    imageKey: 'macbookRepair',
    seoTitle: 'Desktop Repair in Chennai – Power, Board & Boot Issues | KrishNex',
    seoDescription:
      'Professional desktop PC repair in Chennai covering SMPS faults, no-display issues, motherboard repairs, RAM/SSD upgrades, and OS fixes.',
    h1: 'Desktop Repair in Chennai',
    heroSubtitle:
      'Fast, methodical troubleshooting for office and home desktop towers—from power-supply swaps to display issues and sluggish storage drives.',
    overview: [
      'A desktop that suddenly shuts down, refuses to show display output, or loops at startup interrupts the whole desk. We isolate individual components—SMPS, RAM, motherboard, GPU, cabling, and storage—so you only replace what actually failed.',
      'Reach out on WhatsApp with the symptom (beeps, no power, blank screen, overheating) to plan diagnosis at West Mambalam or discuss office visit availability.',
    ],
    benefits: [
      'Accurate component-by-component fault isolation',
      'Upgrade recommendations alongside repair when cost-effective',
      'Suitable for single home desktops and multi-PC offices',
      'Straightforward communication on repair viability',
    ],
    customerTypes: [
      'Home and work-from-home users',
      'Small offices and billing counters',
      'Labs and accounting departments',
    ],
    serviceNotes: [
      { label: 'Common Fixes', detail: 'SMPS replacement, motherboard fault checks, RAM/SSD upgrades, cooling service' },
      { label: 'Mode', detail: 'Workshop diagnosis or scheduled office visit subject to area' },
    ],
    localityNote:
      'Supporting desktop users in West Mambalam, Kodambakkam, Ashok Nagar, Saidapet, T. Nagar, Guindy, and nearby Chennai zones.',
    faqs: [
      {
        question: 'My desktop powers on with fans spinning, but the monitor says No Signal. Can you fix it?',
        answer:
          'Yes, that symptom commonly traces to RAM, display cabling, graphics output, SMPS, or motherboard faults—our diagnostics pinpoint the exact cause.',
      },
      {
        question: 'Can you help decide between repairing an old desktop or upgrading?',
        answer:
          'Yes, we give honest practical advice comparing repair cost against performance gains or a pre-owned replacement.',
      },
    ],
    relatedSlugs: ['computer-troubleshooting-chennai', 'ram-ssd-upgrades-chennai', 'os-installation-chennai', 'computer-amc-chennai'],
    whatsappPrompt: 'Hello, I need desktop repair service in Chennai. My issue details:',
    formKind: 'repair',
  },
  {
    slug: 'macbook-repair-chennai',
    title: 'MacBook Repair in Chennai',
    shortTitle: 'MacBook Repair',
    divisionId: 'repairs',
    imageKey: 'macbookRepair',
    seoTitle: 'MacBook Repair in Chennai – Air & Pro Specialists | KrishNex',
    seoDescription:
      'Expert MacBook Air and MacBook Pro repair in West Mambalam, Chennai. Screen replacement, logic board repair, battery swaps, and diagnostics.',
    h1: 'MacBook Repair in Chennai',
    heroSubtitle:
      'Careful, precision service for Apple MacBook Air and MacBook Pro—covering display damage, logic board faults, batteries, keyboards, and macOS issues.',
    overview: [
      'Apple notebooks demand careful ESD-safe handling, specialised tooling, and accurate model-level diagnostics. Whether your MacBook suffers from a cracked Retina screen, liquid exposure, sudden shutdown, or charging failure, we assess the exact fault clearly before proceeding.',
      'Share your MacBook model number (printed under the chassis, e.g., Axxxx) and symptom on WhatsApp for tailored guidance before drop-off.',
    ],
    benefits: [
      'Dedicated precision bench for MacBook Air & Pro models',
      'Clear distinction between screen, cable, battery, and logic board faults',
      'Cost-conscious component repair where viable vs. full replacement',
      'Transparent diagnostic update sent via WhatsApp',
    ],
    customerTypes: [
      'Software developers and product designers',
      'Creative agencies and video professionals',
      'Executives, founders, and MacBook students',
    ],
    serviceNotes: [
      { label: 'Model ID', detail: 'Include the A-number from the bottom cover when messaging' },
      { label: 'Capabilities', detail: 'Display, logic board, battery, keyboard, charging & macOS service' },
      { label: 'Location', detail: 'West Mambalam, Chennai – 600033' },
    ],
    localityNote:
      'Serving MacBook owners from T. Nagar, West Mambalam, Nungambakkam, Adyar, Anna Nagar, Guindy, Velachery, and OMR.',
    faqs: [
      {
        question: 'My MacBook will not turn on after liquid spill. What should I do first?',
        answer:
          'Power it off immediately, disconnect the charger, avoid trying to turn it back on, and contact us on WhatsApp promptly to arrange inspection.',
      },
      {
        question: 'Do you repair both older Intel and newer Apple Silicon MacBooks?',
        answer:
          'Service scope depends on the exact model and fault. Send your model number and issue over WhatsApp to confirm support.',
      },
    ],
    relatedSlugs: ['macbook-screen-replacement-chennai', 'macbook-logic-board-repair-chennai', 'laptop-battery-replacement-chennai', 'keyboard-replacement-chennai'],
    whatsappPrompt: 'Hello, I would like to book a MacBook repair in Chennai. Model (A-number) & Issue:',
    formKind: 'repair',
  },
  {
    slug: 'macbook-screen-replacement-chennai',
    title: 'MacBook Screen Replacement',
    shortTitle: 'MacBook Screen',
    divisionId: 'repairs',
    imageKey: 'macbookRepair',
    seoTitle: 'MacBook Screen Replacement in Chennai – Air & Pro Displays | KrishNex',
    seoDescription:
      'Cracked or flickering MacBook screen replacement in Chennai. Model-specific display verification and transparent quotes via WhatsApp.',
    h1: 'MacBook Screen Replacement in Chennai',
    heroSubtitle:
      'Replace cracked, lined, flickering, or blacked-out MacBook Air and MacBook Pro displays with carefully matched replacement assemblies.',
    overview: [
      'Even slight pressure on a thin MacBook lid can crack the Retina LCD panel or create vertical coloured lines and backlight failure. We inspect whether the issue lies in the panel assembly itself, the display flex cable, or the logic board backlight circuit before recommending replacement.',
      'Send your MacBook model number (Axxxx) and a quick photo of the screen symptom on WhatsApp for confirmation and quotation.',
    ],
    benefits: [
      'Confirms panel vs. flex/backlight fault prior to quoting',
      'Model-matched display assemblies for clean hinge fit',
      'Careful bezel, webcam, and brightness sensor checks',
      'Direct WhatsApp quote before parts are ordered',
    ],
    customerTypes: [
      'MacBook Air & Pro users with cracked glass or LCD bleed',
      'Agencies and offices managing employee devices',
      'Students facing accidental screen damage',
    ],
    serviceNotes: [
      { label: 'Photo Helpful', detail: 'Attach a screen photo plus bottom-lid model number on WhatsApp' },
      { label: 'Check Scope', detail: 'Also verifies external monitor output to rule out GPU issues' },
    ],
    localityNote:
      'Accessible from West Mambalam, T. Nagar, Ashok Nagar, Nungambakkam, Adyar, and across Chennai.',
    faqs: [
      {
        question: 'My MacBook screen is black, but I can hear startup sounds. Is it always the screen?',
        answer:
          'Not always—backlight circuits, display cables, or sensor issues can mimic a dead screen. We test carefully before quoting a full display assembly.',
      },
      {
        question: 'How do I check my MacBook model number if the screen is blank?',
        answer:
          'Flip the MacBook over and read the tiny "Model Axxxx" text engraved on the aluminum bottom cover.',
      },
    ],
    relatedSlugs: ['macbook-repair-chennai', 'macbook-logic-board-repair-chennai', 'laptop-screen-replacement-chennai', 'laptop-battery-replacement-chennai'],
    whatsappPrompt: 'Hello, I need MacBook screen replacement in Chennai. My model number and screen issue:',
    formKind: 'repair',
  },
  {
    slug: 'laptop-screen-replacement-chennai',
    title: 'Laptop Screen Replacement',
    shortTitle: 'Laptop Screen',
    divisionId: 'repairs',
    imageKey: 'macbookRepair',
    seoTitle: 'Laptop Screen Replacement in Chennai – FHD, IPS & Touch | KrishNex',
    seoDescription:
      'Fast laptop screen replacement in Chennai for cracked, flickering, dead-pixel, or dim LED/IPS/touch displays. Check compatibility on WhatsApp.',
    h1: 'Laptop Screen Replacement in Chennai',
    heroSubtitle:
      'Restore clear, flicker-free viewing on Windows laptops with properly matched LED, IPS, and slim-bezel replacement panels.',
    overview: [
      'Vertical lines, ink-like black spots, flickering brightness, and cracked panels make everyday work frustrating. We verify exact panel size, pin count, mounting style, and resolution so the replacement matches your laptop chassis properly.',
      'Message your laptop brand and exact model number on WhatsApp to confirm panel availability and expected turnaround.',
    ],
    benefits: [
      'Resolution, connector pin count, and bracket fit verified upfront',
      'Checks hinge alignment so the new screen is not stressed',
      'Testing for brightness adjustment and colour consistency',
      'Clear quote prior to replacement',
    ],
    customerTypes: [
      'Professionals and students with accidental LCD damage',
      'Offices servicing employee notebooks',
      'Users experiencing flickering or dim laptop displays',
    ],
    serviceNotes: [
      { label: 'Panel Types', detail: 'HD, Full HD, IPS, matte & select touch assemblies' },
      { label: 'Hinge Check', detail: 'Tight or broken hinges inspected to prevent repeat cracks' },
    ],
    localityNote:
      'Quick workshop access from West Mambalam, Kodambakkam, Ashok Nagar, Saidapet, Vadapalani, and T. Nagar.',
    faqs: [
      {
        question: 'Can a cracked laptop screen cause further damage if I keep using it?',
        answer:
          'Pressing near cracked glass or closing a misaligned hinge can worsen panel bleed or strain the bezel. It is best to inspect it promptly.',
      },
      {
        question: 'Should I also mention if my laptop has a touchscreen?',
        answer:
          'Yes—touch and non-touch assemblies differ in connectors and cost, so please specify that in your WhatsApp enquiry.',
      },
    ],
    relatedSlugs: ['laptop-repair-chennai', 'macbook-screen-replacement-chennai', 'keyboard-replacement-chennai', 'laptop-battery-replacement-chennai'],
    whatsappPrompt: 'Hello, I need laptop screen replacement in Chennai. Brand/Model & screen issue:',
    formKind: 'repair',
  },
  {
    slug: 'laptop-motherboard-repair-chennai',
    title: 'Laptop Motherboard Repair',
    shortTitle: 'Motherboard Repair',
    divisionId: 'repairs',
    imageKey: 'macbookRepair',
    seoTitle: 'Laptop Motherboard Repair in Chennai – Chip-Level Diagnostics | KrishNex',
    seoDescription:
      'Component-level laptop motherboard repair in Chennai for dead systems, short circuits, charging IC faults, and liquid damage.',
    h1: 'Laptop Motherboard Repair in Chennai',
    heroSubtitle:
      'Diagnose and repair dead, shorted, or non-charging laptop motherboards at the component level before resorting to costly full-board swaps.',
    overview: [
      'Many laptops declared completely dead suffer from localised power-rail shorts, faulty charging ICs, damaged DC jacks, or liquid corrosion rather than unrecoverable processor failure. Careful microscopic inspection helps identify viable chip-level repairs.',
      'We communicate honestly if a board is repairable or whether replacement makes stronger economic sense.',
    ],
    benefits: [
      'Focused fault tracing on power rails, charging circuits & BIOS',
      'Often more economical than full motherboard replacement',
      'Microscope-assisted inspection under ESD-safe conditions',
      'Honest repair-vs-replace recommendation after testing',
    ],
    customerTypes: [
      'Users with dead or non-charging laptops',
      'Businesses rescuing high-value workstations',
      'Devices recovering from power-surge or spill events',
    ],
    serviceNotes: [
      { label: 'Common Issues', detail: 'No power, adapter light goes off, BIOS corruption, charging IC failure' },
      { label: 'Turnaround', detail: 'Board-level tracing requires bench time; timelines shared after intake' },
    ],
    localityNote:
      'Serving laptop owners across West Mambalam, T. Nagar, Guindy, Adyar, Anna Nagar, Porur, and greater Chennai.',
    faqs: [
      {
        question: 'Is every liquid-damaged laptop motherboard repairable?',
        answer:
          'Recovery depends on how quickly power was disconnected and how far corrosion progressed. Physical inspection tells us accurately before quoting.',
      },
      {
        question: 'Do I lose my SSD data during motherboard repair?',
        answer:
          'Motherboard work generally leaves removable SSDs/HDDs untouched. We also advise confirming backup needs before repair.',
      },
    ],
    relatedSlugs: ['laptop-repair-chennai', 'macbook-logic-board-repair-chennai', 'computer-troubleshooting-chennai', 'desktop-repair-chennai'],
    whatsappPrompt: 'Hello, I need laptop motherboard diagnostics/repair in Chennai. Brand/Model & symptom:',
    formKind: 'repair',
  },
  {
    slug: 'macbook-logic-board-repair-chennai',
    title: 'MacBook Logic Board Repair',
    shortTitle: 'Logic Board Repair',
    divisionId: 'repairs',
    imageKey: 'macbookRepair',
    seoTitle: 'MacBook Logic Board Repair in Chennai – Chip-Level Service | KrishNex',
    seoDescription:
      'Precision MacBook logic board diagnostics and component-level repair in Chennai for no-power, charging, USB-C, and liquid-damage issues.',
    h1: 'MacBook Logic Board Repair in Chennai',
    heroSubtitle:
      'Microscopic fault diagnosis and component-level repair for MacBook Air and MacBook Pro logic boards experiencing power, charging, or spill issues.',
    overview: [
      'Replacing an entire Apple logic board is often prohibitively expensive, especially for older high-spec MacBooks. Our bench inspects power delivery rails, USB-C controllers, backlight drivers, and corrosion points carefully to evaluate targeted repair options.',
      'Reach out on WhatsApp with your MacBook model identifier and failure history (sudden shutdown, spill, dead ports, or adapter not lighting).',
    ],
    benefits: [
      'Targeted diagnostics rather than automatic full-board replacement',
      'Attention to USB-C power controller, backlight & charging rails',
      'ESD-safe precision workbench with optical microscope',
      'Clear viability report before proceeding',
    ],
    customerTypes: [
      'MacBook Pro & Air owners facing sudden dead-board symptoms',
      'Creative studios protecting high-investment Apple notebooks',
      'Users experiencing dead charging ports or liquid spills',
    ],
    serviceNotes: [
      { label: 'Scope', detail: 'No power, no charge, backlight failure, liquid corrosion cleaning' },
      { label: 'Model Note', detail: 'Share A-number and whether device was powered after spill' },
    ],
    localityNote:
      'Trusted drop-off point in West Mambalam accessible from Nungambakkam, T. Nagar, Adyar, Guindy, and OMR.',
    faqs: [
      {
        question: 'My MacBook stops charging on all USB-C ports. Could it be the logic board?',
        answer:
          'Yes, either the charger/cable, I/O board, or charging controller chip on the logic board may be at fault. Testing narrows down the exact cause.',
      },
      {
        question: 'Should I attempt to dry a wet MacBook with a hairdryer?',
        answer:
          'No—heat and airflow can push liquid deeper or warp components. Keep it powered off and bring it for proper cleaning and inspection.',
      },
    ],
    relatedSlugs: ['macbook-repair-chennai', 'macbook-screen-replacement-chennai', 'laptop-motherboard-repair-chennai', 'laptop-battery-replacement-chennai'],
    whatsappPrompt: 'Hello, I need MacBook logic board diagnostics in Chennai. Model A-number & symptom:',
    formKind: 'repair',
  },
  {
    slug: 'laptop-battery-replacement-chennai',
    title: 'Laptop Battery Replacement',
    shortTitle: 'Battery Replacement',
    divisionId: 'repairs',
    imageKey: 'macbookRepair',
    seoTitle: 'Laptop & MacBook Battery Replacement in Chennai | KrishNex',
    seoDescription:
      'Replace weak, draining, or swollen laptop and MacBook batteries in Chennai. Safe removal, model matching, and WhatsApp quotes.',
    h1: 'Laptop & MacBook Battery Replacement',
    heroSubtitle:
      'Restore unplugged mobility and protect your trackpad and chassis from swollen cells with properly matched replacement batteries.',
    overview: [
      'Batteries naturally lose capacity over charge cycles—leaving laptops tethered to wall sockets or causing trackpads to bulge when cells swell. Timely battery replacement keeps both safety and portability intact.',
      'Share your laptop or MacBook model number on WhatsApp so we can verify the exact battery part number and quote accurately.',
    ],
    benefits: [
      'Careful removal of aging or swollen internal battery packs',
      'Model-matched part selection for safe charging behaviour',
      'Trackpad and bottom-cover fit checked after installation',
      'Works for both Windows laptops and MacBook Air / Pro',
    ],
    customerTypes: [
      'Professionals working unplugged during commutes or meetings',
      'Students needing dependable classroom battery life',
      'Users noticing swollen chassis or "Service Recommended" alerts',
    ],
    serviceNotes: [
      { label: 'Safety Tip', detail: 'Stop using a laptop if the trackpad lifts or bottom case bulges' },
      { label: 'Part Check', detail: 'Send exact model number for accurate battery quote' },
    ],
    localityNote:
      'Quick service access from West Mambalam, Ashok Nagar, T. Nagar, Saidapet, Kodambakkam, and Vadapalani.',
    faqs: [
      {
        question: 'My laptop switches off immediately when unplugged. Is that definitely the battery?',
        answer:
          'In most cases yes, though occasionally charging circuit faults contribute. We test charging behaviour alongside the battery.',
      },
      {
        question: 'Are swollen laptop batteries dangerous?',
        answer:
          'Yes—swollen cells place pressure on keyboards, trackpads, and screens and should be replaced safely rather than punctured or compressed.',
      },
    ],
    relatedSlugs: ['laptop-repair-chennai', 'macbook-repair-chennai', 'keyboard-replacement-chennai', 'computer-accessories-chennai'],
    whatsappPrompt: 'Hello, I need laptop/MacBook battery replacement in Chennai. My model number:',
    formKind: 'repair',
  },
  {
    slug: 'keyboard-replacement-chennai',
    title: 'Keyboard Replacement',
    shortTitle: 'Keyboard Replacement',
    divisionId: 'repairs',
    imageKey: 'macbookRepair',
    seoTitle: 'Laptop & MacBook Keyboard Replacement in Chennai | KrishNex',
    seoDescription:
      'Fix unresponsive, sticky, double-typing, or liquid-damaged laptop and MacBook keyboards in Chennai. Check availability on WhatsApp.',
    h1: 'Laptop & MacBook Keyboard Replacement',
    heroSubtitle:
      'Replace faulty, unresponsive, ghost-typing, or spill-damaged laptop keyboards cleanly so typing feels dependable again.',
    overview: [
      'A single stuck key or failing row can completely disrupt emails, coding, and spreadsheets. We replace both drop-in laptop keyboards and palmrest-integrated keyboard assemblies across major Windows laptops and MacBooks.',
      'Message your laptop brand, exact model, and whether it uses a backlit layout to verify matching part availability.',
    ],
    benefits: [
      'Full key-by-key verification test after installation',
      'Matches backlit/non-backlit layout where available',
      'Resolves ghost-typing and stuck-key interruptions',
      'Clear pre-service quote over WhatsApp',
    ],
    customerTypes: [
      'Writers, coders, and finance professionals',
      'Users recovering from coffee or water keyboard spills',
      'Offices restoring damaged employee notebooks',
    ],
    serviceNotes: [
      { label: 'Details Needed', detail: 'Brand, model, backlit preference & affected keys' },
      { label: 'Check', detail: 'Inspects connector flex and trackpad cable during assembly' },
    ],
    localityNote:
      'Conveniently located in West Mambalam serving T. Nagar, Kodambakkam, Ashok Nagar, Guindy, and Chennai.',
    faqs: [
      {
        question: 'Can a single broken key be replaced instead of the whole keyboard?',
        answer:
          'If only a keycap popped off with the scissor mechanism intact, sometimes it can be refitted; electronic row failures generally require full keyboard replacement.',
      },
      {
        question: 'Why does my laptop keep typing one letter repeatedly?',
        answer:
          'Shorted membrane traces—often from dust or moisture—cause continuous key presses. Replacing the keyboard typically resolves it cleanly.',
      },
    ],
    relatedSlugs: ['laptop-repair-chennai', 'macbook-repair-chennai', 'laptop-battery-replacement-chennai', 'laptop-screen-replacement-chennai'],
    whatsappPrompt: 'Hello, I need laptop/MacBook keyboard replacement in Chennai. Brand/Model & issue:',
    formKind: 'repair',
  },
  {
    slug: 'ram-ssd-upgrades-chennai',
    title: 'RAM and SSD Upgrades',
    shortTitle: 'RAM & SSD Upgrades',
    divisionId: 'repairs',
    imageKey: 'ramStorage',
    seoTitle: 'Laptop & Desktop RAM and SSD Upgrade Service in Chennai | KrishNex',
    seoDescription:
      'Speed up slow laptops and desktops in Chennai with matched DDR4/DDR5 RAM and NVMe/SATA SSD upgrades. Compatibility checked via WhatsApp.',
    h1: 'RAM & SSD Upgrades in Chennai',
    heroSubtitle:
      'Turn sluggish, slow-booting computers into responsive daily workhorses with matched memory and solid-state storage upgrades.',
    overview: [
      'Before replacing an aging laptop or office desktop, check what a targeted RAM and SSD upgrade can unlock. Because we operate an active RAM & Storage trading division alongside our repair bench, you get compatible modules and clean fitting under one roof.',
      'Share your system model and current specs on WhatsApp—we will confirm slot availability, maximum supported capacity, and transparent upgrade options.',
    ],
    benefits: [
      'Combined hardware sourcing and fitting in West Mambalam',
      'Faster startup times, smoother multitasking & better longevity',
      'Avoids overspending on full new computer replacements',
      'Optional OS installation or migration coordination',
    ],
    customerTypes: [
      'Professionals fighting slow Windows boot times',
      'Businesses refreshing existing office PC fleets',
      'Students extending laptop usability for demanding courses',
    ],
    serviceNotes: [
      { label: 'Upgrades', detail: 'DDR4/DDR5 RAM, NVMe M.2 SSD, 2.5" SATA SSD' },
      { label: 'Trade-in Option', detail: 'Ask about buyback value for removed working RAM/drives' },
    ],
    localityNote:
      'Serving West Mambalam, T. Nagar, Ashok Nagar, Saidapet, Vadapalani, Guindy, and greater Chennai.',
    faqs: [
      {
        question: 'Which upgrade makes a slow computer feel faster immediately—RAM or SSD?',
        answer:
          'If your system still uses a mechanical hard drive (HDD), moving to an SSD produces the biggest jump in boot and app launch speed. Upgrading RAM then stops heavy multitasking slowdowns.',
      },
      {
        question: 'Will upgrading RAM or SSD affect my existing files?',
        answer:
          'Adding RAM never touches your files. When replacing the main storage drive, back up data first or ask us about migration/clean OS setup options.',
      },
    ],
    relatedSlugs: ['nvme-ssd-chennai', 'sata-ssd-chennai', 'laptop-ram-chennai', 'os-installation-chennai'],
    whatsappPrompt: 'Hello, I want to upgrade RAM / SSD in my laptop or desktop in Chennai. My model & current specs:',
    formKind: 'repair',
  },
  {
    slug: 'software-installation-chennai',
    title: 'Software Installation',
    shortTitle: 'Software Setup',
    divisionId: 'repairs',
    imageKey: 'macbookRepair',
    seoTitle: 'Computer Software Installation & Setup in Chennai | KrishNex',
    seoDescription:
      'Clean software installation, driver configuration, and office workstation setup support in Chennai for licensed business and productivity tools.',
    h1: 'Software Installation & Setup in Chennai',
    heroSubtitle:
      'Proper installation of essential productivity suites, hardware drivers, security utilities, and licensed workplace applications.',
    overview: [
      'Freshly repaired computers or new office desks need properly configured drivers, printers, VPN clients, and licensed software tools before employees can get productive. We assist individuals and Chennai businesses with clean, reliable software setups.',
      'Please have your official license keys or organization installer accounts ready where commercial software is involved.',
    ],
    benefits: [
      'Proper chipset, display, audio & Wi-Fi driver installation',
      'Clean setup avoiding unwanted bundled bloatware',
      'Supports licensed business, accounting, and office tools',
      'Ideal alongside new desk rollouts or SSD upgrades',
    ],
    customerTypes: [
      'Offices provisioning new employee systems',
      'Home users setting up newly formatted PCs',
      'Accounting and administrative desks',
    ],
    serviceNotes: [
      { label: 'Compliance', detail: 'Customer-supplied licensed software only; no pirated software' },
      { label: 'Pairing', detail: 'Often bundled with OS installation or troubleshooting visits' },
    ],
    localityNote:
      'Available at our West Mambalam hub and for scheduled office batches across Chennai.',
    faqs: [
      {
        question: 'Do you install cracked or unlicensed software?',
        answer:
          'No—we only configure legitimate, open-source, or customer-licensed software for security and legal compliance.',
      },
      {
        question: 'Can you help set up office printers and scanners too?',
        answer:
          'Yes, printer driver and LAN sharing setups can be coordinated alongside software configuration.',
      },
    ],
    relatedSlugs: ['os-installation-chennai', 'computer-troubleshooting-chennai', 'ram-ssd-upgrades-chennai', 'computer-amc-chennai'],
    whatsappPrompt: 'Hello, I need help with software/driver installation on my computer in Chennai. Details:',
    formKind: 'repair',
  },
  {
    slug: 'os-installation-chennai',
    title: 'Operating System Installation',
    shortTitle: 'OS Installation',
    divisionId: 'repairs',
    imageKey: 'macbookRepair',
    seoTitle: 'Operating System (Windows / macOS / Linux) Installation Chennai | KrishNex',
    seoDescription:
      'Clean Windows, macOS, and Linux installation with drivers and BIOS configuration in West Mambalam, Chennai.',
    h1: 'Operating System Installation in Chennai',
    heroSubtitle:
      'Fresh, stable OS installations for Windows, macOS, and Linux systems—complete with proper driver matching and startup optimization.',
    overview: [
      'Corrupted system files, failed updates, or a newly installed SSD often call for a clean operating system setup. We handle partitioned formatting, UEFI/BIOS settings, driver updates, and basic startup verification so your computer runs smoothly from day one.',
      'Remind us on WhatsApp if your current drive holds files you need backed up before formatting.',
    ],
    benefits: [
      'Clean driver-verified setup for reliable performance',
      'Support for Windows, macOS recovery, and common Linux distros',
      'Proper UEFI/GPT setup for fast NVMe/SATA SSD boot times',
      'Transparent backup reminder prior to drive wiping',
    ],
    customerTypes: [
      'Users upgrading to fresh SSD storage',
      'Systems stuck in boot loops or update errors',
      'Developers needing dual-boot or Linux setups',
      'Offices standardising fresh laptops',
    ],
    serviceNotes: [
      { label: 'Licensing', detail: 'Uses OEM device keys or customer-provided valid OS licenses' },
      { label: 'Data Safety', detail: 'Confirm backup requirement explicitly before any format' },
    ],
    localityNote:
      'West Mambalam workshop accessible from T. Nagar, Ashok Nagar, Kodambakkam, Saidapet, and Guindy.',
    faqs: [
      {
        question: 'Will installing Windows cleanly delete my personal files?',
        answer:
          'A full clean install on the OS partition erases data on that drive. Always back up important files or confirm backup instructions before starting.',
      },
      {
        question: 'Do you configure drivers after installing the OS?',
        answer:
          'Yes—Wi-Fi, audio, display, chipset, and touchpad drivers are installed and verified so the system is ready for immediate use.',
      },
    ],
    relatedSlugs: ['software-installation-chennai', 'ram-ssd-upgrades-chennai', 'computer-troubleshooting-chennai', 'laptop-repair-chennai'],
    whatsappPrompt: 'Hello, I need Operating System installation in Chennai. Device & OS required:',
    formKind: 'repair',
  },
  {
    slug: 'computer-troubleshooting-chennai',
    title: 'Computer Troubleshooting',
    shortTitle: 'Troubleshooting',
    divisionId: 'repairs',
    imageKey: 'macbookRepair',
    seoTitle: 'Computer Troubleshooting & Diagnostics in Chennai | KrishNex',
    seoDescription:
      'Resolve blue screens, random restarts, slowdowns, overheating, Wi-Fi drops, and boot failures in Chennai with methodical diagnostics.',
    h1: 'Computer Troubleshooting in Chennai',
    heroSubtitle:
      'Pinpoint stubborn crashes, blue screens, thermal throttling, intermittent Wi-Fi drops, and startup failures accurately.',
    overview: [
      'Not every fault announces itself as a cracked screen or dead battery. Random freezes, sudden reboots, loud fan noise, and disappearing drives require patient testing across hardware, thermals, power, and OS layers.',
      'Describe when the issue happens (e.g., during video calls, under load, right after boot) on WhatsApp so we can approach the diagnosis systematically.',
    ],
    benefits: [
      'Checks hardware health, thermals, memory stability & OS logs',
      'Solves root causes instead of applying temporary restarts',
      'Practical advice on prevention, cooling, and upgrades',
      'Available for both individual systems and office desks',
    ],
    customerTypes: [
      'Users experiencing BSOD crashes or sudden freezes',
      'Laptops running hot with loud cooling fans',
      'Offices with recurring workstation glitches',
    ],
    serviceNotes: [
      { label: 'Common Symptoms', detail: 'BSODs, overheating, boot failures, slow performance, peripheral drops' },
      { label: 'Next Steps', detail: 'Clear recommendation and cost estimate shared before fixes' },
    ],
    localityNote:
      'Available at our West Mambalam hub with select on-site office troubleshooting across Chennai.',
    faqs: [
      {
        question: 'My laptop gets very hot and turns off during meetings. Can that be fixed?',
        answer:
          'Overheating is commonly linked to clogged vents, dried thermal paste, or a failing fan. Cleaning and thermal servicing often resolves it effectively.',
      },
      {
        question: 'How should I report an intermittent problem?',
        answer:
          'Note what app was open, how long the PC had been running, and take a photo of any error code or blue-screen message if possible.',
      },
    ],
    relatedSlugs: ['laptop-repair-chennai', 'desktop-repair-chennai', 'ram-ssd-upgrades-chennai', 'network-troubleshooting-chennai'],
    whatsappPrompt: 'Hello, I need computer troubleshooting help in Chennai. Symptoms I am facing:',
    formKind: 'repair',
  },

  // ---- HARDWARE & NETWORKING (8) ----
  {
    slug: 'computer-hardware-sales-chennai',
    title: 'Computer Hardware Sales',
    shortTitle: 'Hardware Sales',
    divisionId: 'networking',
    imageKey: 'heroSuite',
    seoTitle: 'Computer Hardware Sales in Chennai – Business Systems & Parts | KrishNex',
    seoDescription:
      'Sourcing desktops, laptops, servers, RAM, SSDs, and networking gear in Chennai for offices, teams, and individual buyers.',
    h1: 'Computer Hardware Sales in Chennai',
    heroSubtitle:
      'Practical sourcing of business systems, enterprise components, storage drives, and networking equipment tailored to real office workloads.',
    overview: [
      'Buying mismatched components across multiple unverified vendors wastes IT team hours. We streamline hardware procurement across pre-owned business systems, RAM, SSDs, hard disks, accessories, and office networking gear in Chennai.',
      'Send your bill of materials or plain-language requirement on WhatsApp to confirm current stock, options, and commercial quotation.',
    ],
    benefits: [
      'Single Chennai partner for systems, memory, storage & peripherals',
      'Configuration guidance matched to workload and budget',
      'Bulk business sourcing and single-item enquiries supported',
      'Clear availability confirmation prior to ordering',
    ],
    customerTypes: [
      'SME owners and IT procurement managers',
      'Startups equipping new office teams',
      'Independent builders and technicians',
    ],
    serviceNotes: [
      { label: 'Range', detail: 'Laptops, desktops, servers, RAM, SSDs, HDDs, switches & accessories' },
      { label: 'Quotes', detail: 'Prepared on WhatsApp against live supply' },
    ],
    localityNote:
      'Supplying offices and buyers across West Mambalam, T. Nagar, Guindy, Ambattur, Velachery, Porur, and OMR.',
    faqs: [
      {
        question: 'Can I send a full list of hardware items for a single consolidated quote?',
        answer:
          'Yes! Share your item list or use our Product Catalogue enquiry list to send all items together on WhatsApp.',
      },
      {
        question: 'Do you advise on compatible parts before selling?',
        answer:
          'Yes, checking motherboard, laptop, or server compatibility before supply is standard practice.',
      },
    ],
    relatedSlugs: ['computer-hardware-services-chennai', 'ddr4-ram-buying-selling', 'used-laptop-sales-chennai', 'office-networking-solutions-chennai'],
    whatsappPrompt: 'Hello, I would like to enquire about Computer Hardware Sales in Chennai. My requirement:',
    formKind: 'contact',
  },
  {
    slug: 'computer-hardware-services-chennai',
    title: 'Computer Hardware Services',
    shortTitle: 'Hardware Services',
    divisionId: 'networking',
    imageKey: 'macbookRepair',
    seoTitle: 'Computer Hardware Services in Chennai – Maintenance & Upgrades | KrishNex',
    seoDescription:
      'Dependable computer hardware servicing, diagnostics, upgrades, preventive maintenance, and desk support in Chennai.',
    h1: 'Computer Hardware Services in Chennai',
    heroSubtitle:
      'Keep workplace computers stable and serviceable with structured diagnostics, component replacements, upgrades, and ongoing hardware care.',
    overview: [
      'Healthy IT hardware prevents silent productivity loss across teams. From preventive dust cleaning and thermal checks to rapid part replacements and desktop upgrades, we deliver practical hardware services without unnecessary jargon.',
      'Reach out for one-time support visits, workshop servicing at West Mambalam, or recurring business maintenance plans.',
    ],
    benefits: [
      'Reduces unplanned downtime across office desks',
      'Covers laptops, desktops, MacBooks, and basic server upkeep',
      'Paired easily with our component stock for faster part resolution',
      'Transparent WhatsApp coordination',
    ],
    customerTypes: [
      'Small and mid-sized Chennai businesses',
      'Clinics, studios, and CA practices',
      'Home-office professionals',
    ],
    serviceNotes: [
      { label: 'Service Types', detail: 'Diagnostics, upgrades, cleaning, part swaps & preventive checks' },
      { label: 'Support Model', detail: 'Per-visit workshop service or scheduled office AMC' },
    ],
    localityNote:
      'Serving Chennai locations with scheduling availability based on service type and distance from West Mambalam.',
    faqs: [
      {
        question: 'Can you handle hardware servicing for an entire small office?',
        answer:
          'Yes, share the number of desktops/laptops and your locality on WhatsApp so we can discuss either scheduled visits or an AMC plan.',
      },
      {
        question: 'Do you support both Windows machines and MacBooks?',
        answer:
          'Yes, our team covers standard Windows desktops/laptops as well as MacBook hardware services.',
      },
    ],
    relatedSlugs: ['computer-amc-chennai', 'laptop-repair-chennai', 'desktop-repair-chennai', 'it-infrastructure-support-chennai'],
    whatsappPrompt: 'Hello, I am looking for Computer Hardware Services in Chennai. Details:',
    formKind: 'contact',
  },
  {
    slug: 'lan-network-setup-chennai',
    title: 'LAN Network Setup',
    shortTitle: 'LAN Setup',
    divisionId: 'networking',
    imageKey: 'officeNetworking',
    seoTitle: 'LAN Network Setup in Chennai – Structured Cabling & Racks | KrishNex',
    seoDescription:
      'Structured Cat6 LAN cabling, network rack dressing, switch setup, and patch panel testing for offices, labs, and commercial spaces in Chennai.',
    h1: 'LAN Network Setup in Chennai',
    heroSubtitle:
      'Clean, labelled, and reliable wired Ethernet networks built for dependable office connectivity, VoIP phones, servers, and printer sharing.',
    overview: [
      'Tangled, unlabelled cables turn minor port changes into hours of guesswork. Our structured LAN setup approach focuses on clean Cat6 routing, organised patch panels, properly placed switches, and clear port labelling so future IT changes stay simple.',
      'Share your approximate desk count, floor layout, and office locality in Chennai on WhatsApp to discuss a site survey and cabling plan.',
    ],
    benefits: [
      'Stable Gigabit-capable wired connectivity for critical desks',
      'Neat, labelled patch panels simplifying future maintenance',
      'Proper switch placement and rack organisation',
      'End-to-end link verification after installation',
    ],
    customerTypes: [
      'New office interiors and fit-outs',
      'Computer training centres and exam labs',
      'BPOs, clinics, and multi-desk studios',
      'Warehouses and branch offices',
    ],
    serviceNotes: [
      { label: 'Scope', detail: 'I/O termination, Cat6 runs, patch panels, rack dressing & switch linking' },
      { label: 'Assessment', detail: 'Office floor plan or site visit recommended for accurate quote' },
    ],
    localityNote:
      'Available across Chennai commercial areas including Guindy, T. Nagar, Nungambakkam, Ambattur, Perungudi, Sholinganallur, and OMR.',
    faqs: [
      {
        question: 'Can you neaten and re-label an existing messy office server rack?',
        answer:
          'Yes, share photos of your current rack via WhatsApp so we can assess re-patching and cable management scope.',
      },
      {
        question: 'When is the best time during office interiors to run LAN cables?',
        answer:
          'Ideally before false ceilings or final workstation partitioning are sealed, allowing clean concealed conduit routing.',
      },
    ],
    relatedSlugs: ['office-networking-solutions-chennai', 'network-troubleshooting-chennai', 'server-setup-support-chennai', 'it-infrastructure-support-chennai'],
    whatsappPrompt: 'Hello, we need LAN Network Setup for our office in Chennai. Number of nodes & location:',
    featuredCoreCard: {
      order: 12,
      summary: 'Structured LAN setup, office networking, server support, hardware sales, and AMC contracts.',
    },
    formKind: 'contact',
  },
  {
    slug: 'office-networking-solutions-chennai',
    title: 'Office Networking Solutions',
    shortTitle: 'Office Networking',
    divisionId: 'networking',
    imageKey: 'officeNetworking',
    seoTitle: 'Office Networking Solutions in Chennai – Wi-Fi, LAN & Switching | KrishNex',
    seoDescription:
      'Complete office networking solutions in Chennai covering wired LAN, business Wi-Fi access points, router setups, and shared resource networks.',
    h1: 'Office Networking Solutions in Chennai',
    heroSubtitle:
      'Design and deploy dependable wired and wireless office networks that keep teams, printers, servers, and meetings connected without dead zones.',
    overview: [
      'A reliable office network balances stable wired drops for primary workstations and servers with cleanly placed Wi-Fi coverage for laptops, mobile devices, and conference rooms. We plan practical office topologies sized to your actual headcount and floor layout.',
      'Whether relocating into a fresh office shell or upgrading an overloaded consumer router setup, connect with us on WhatsApp to discuss your space.',
    ],
    benefits: [
      'Eliminates Wi-Fi dead spots in meeting rooms and cabins',
      'Separates guest wireless access from core office devices where supported',
      'Clean integration of printers, NAS, and local servers',
      'Scalable layouts ready for future team expansion',
    ],
    customerTypes: [
      'Growing startups moving into dedicated offices',
      'Consulting firms, agencies, and design studios',
      'Retail headquarters and clinics',
      'Branch offices standardising connectivity',
    ],
    serviceNotes: [
      { label: 'Components', detail: 'Switches, routers, Wi-Fi access points, racks & structured cabling' },
      { label: 'Planning', detail: 'Floor size, wall structure & seat count guide placement' },
    ],
    localityNote:
      'Supporting business offices across West Mambalam, T. Nagar, Saidapet, Guindy, Adyar, Porur, Velachery, and OMR.',
    faqs: [
      {
        question: 'Why does our office Wi-Fi drop when everyone joins video calls?',
        answer:
          'Home-grade routers struggle with high concurrent client counts and wall interference. Moving to business switches and properly spaced access points typically resolves congestion.',
      },
      {
        question: 'Can you integrate networking with rented or newly bought office computers?',
        answer:
          'Yes, our rentals and networking divisions coordinate seamlessly so desks are ready together.',
      },
    ],
    relatedSlugs: ['lan-network-setup-chennai', 'network-troubleshooting-chennai', 'server-setup-support-chennai', 'computer-rental-for-offices'],
    whatsappPrompt: 'Hello, we need Office Networking Solutions for our workspace in Chennai. Details:',
    formKind: 'contact',
  },
  {
    slug: 'network-troubleshooting-chennai',
    title: 'Network Troubleshooting',
    shortTitle: 'Network Fixes',
    divisionId: 'networking',
    imageKey: 'officeNetworking',
    seoTitle: 'Network Troubleshooting Services in Chennai – LAN & Wi-Fi Fixes | KrishNex',
    seoDescription:
      'Diagnose slow office LAN, Wi-Fi drops, IP conflicts, faulty cables, and switch issues in Chennai with structured network troubleshooting.',
    h1: 'Network Troubleshooting in Chennai',
    heroSubtitle:
      'Isolate intermittent disconnects, slow file transfers, printer dropouts, and cabling faults quickly so office teams stay productive.',
    overview: [
      'When half the floor loses shared-drive access or Zoom calls keep freezing, random router reboots only mask the underlying fault. We test step by step—from patch cords and wall jacks to switch ports, DHCP/IP settings, and Wi-Fi interference.',
      'Send a brief description of the symptom, number of affected desks, and office location on WhatsApp to arrange troubleshooting.',
    ],
    benefits: [
      'Methodical layer-by-layer isolation of cabling vs. config faults',
      'Resolves IP conflicts, slow links, and unreachable network printers',
      'Practical recommendations preventing repeat outages',
      'Clear reporting for internal admins or business owners',
    ],
    customerTypes: [
      'Offices experiencing random LAN or Wi-Fi drops',
      'Teams unable to reach shared servers or printers',
      'Businesses inheriting unlabelled legacy cabling',
    ],
    serviceNotes: [
      { label: 'Common Causes', detail: 'Damaged patch cords, bad crimps, DHCP conflicts, failing switches' },
      { label: 'Scheduling', detail: 'On-site visits arranged across Chennai based on location' },
    ],
    localityNote:
      'Available across central, south, and west Chennai commercial areas subject to scheduling.',
    faqs: [
      {
        question: 'One section of desks has slow internet while another is fine. Why?',
        answer:
          'Often a degraded cable run, half-duplex switch negotiation, or faulty I/O jack affects that branch. Cable testing confirms it rapidly.',
      },
      {
        question: 'Can you schedule network checks outside peak office hours?',
        answer:
          'Contact us on WhatsApp with your preferred window and we will confirm team availability.',
      },
    ],
    relatedSlugs: ['lan-network-setup-chennai', 'office-networking-solutions-chennai', 'computer-troubleshooting-chennai', 'computer-amc-chennai'],
    whatsappPrompt: 'Hello, we are facing office network issues in Chennai and need troubleshooting support. Issue:',
    formKind: 'contact',
  },
  {
    slug: 'server-setup-support-chennai',
    title: 'Server Setup and Support',
    shortTitle: 'Server Support',
    divisionId: 'networking',
    imageKey: 'officeNetworking',
    seoTitle: 'Server Setup & Support in Chennai – Tower & Rack Servers | KrishNex',
    seoDescription:
      'Practical server installation, rack mounting, RAID configuration, file sharing, and maintenance support for Chennai offices.',
    h1: 'Server Setup & Support in Chennai',
    heroSubtitle:
      'Deploy, configure, and maintain office tower and rackmount servers for shared storage, internal apps, virtualization, and backups.',
    overview: [
      'Whether standing up your first local file/ERP server or upgrading storage bays inside an existing rack, clean initial configuration avoids painful recovery situations later. We support hardware assembly, rack placement, RAID planning, OS installation, and ongoing upkeep.',
      'Pair this service with our Used Server Sales or Server RAM trading divisions for complete hardware readiness.',
    ],
    benefits: [
      'Clean physical rack mounting and cable management',
      'Storage bay, RAID, and ECC RAM configuration support',
      'Structured file-share permissions and backup planning guidance',
      'Reliable Chennai-based hardware point of contact',
    ],
    customerTypes: [
      'SMBs deploying local Tally, ERP, or file servers',
      'Accounting and engineering firms needing central backups',
      'Startups building local development or lab servers',
    ],
    serviceNotes: [
      { label: 'Hardware', detail: 'Tower and 1U/2U rackmount servers' },
      { label: 'Upgrades', detail: 'ECC RAM expansion, SAS/SATA drive swaps & chassis cleaning' },
    ],
    localityNote:
      'Serving office server rooms across Guindy, Perungudi, Sholinganallur, OMR, Ambattur, and central Chennai.',
    faqs: [
      {
        question: 'Can you help upgrade RAM and storage inside our existing office server?',
        answer:
          'Yes, share the server model and current bay layout on WhatsApp to confirm compatible ECC memory or enterprise drives and schedule support.',
      },
      {
        question: 'Do you assist businesses switching from a desktop file share to a dedicated server?',
        answer:
          'Yes, we can discuss both hardware selection and clean local network setup for small office transitions.',
      },
    ],
    relatedSlugs: ['used-server-sales-chennai', 'server-ram-chennai', 'it-infrastructure-support-chennai', 'computer-amc-chennai'],
    whatsappPrompt: 'Hello, we need server setup or support in Chennai. Our server/requirement details:',
    formKind: 'contact',
  },
  {
    slug: 'it-infrastructure-support-chennai',
    title: 'IT Infrastructure Support',
    shortTitle: 'IT Infrastructure',
    divisionId: 'networking',
    imageKey: 'officeNetworking',
    seoTitle: 'IT Infrastructure Support for Businesses in Chennai | KrishNex',
    seoDescription:
      'Consolidate hardware procurement, rentals, networking, servers, upgrades, and desktop support under one Chennai IT infrastructure partner.',
    h1: 'IT Infrastructure Support in Chennai',
    heroSubtitle:
      'Practical day-to-day IT infrastructure coordination for growing Chennai businesses that need dependable hardware and networking without full-time overhead.',
    overview: [
      'Managing separate vendors for laptops, RAM upgrades, LAN cabling, MacBook repairs, and buyback clearances drains management bandwidth. We unify all six pillars—rentals, buyback, components, pre-owned sales, repairs, and networking—under one accountable Chennai team.',
      'Tell us about your team size, office setup, and recurring hardware needs over WhatsApp to build a practical support roadmap.',
    ],
    benefits: [
      'Single responsive contact across hardware, repairs, and networking',
      'Faster turnaround during onboarding, desk moves, or hardware failures',
      'Sensible mix of buy, rent, upgrade, and repair recommendations',
      'Supports growing teams without premature full-time IT payroll',
    ],
    customerTypes: [
      'Scaling startups and mid-sized companies',
      'Branch offices without dedicated on-site IT staff',
      'Multi-floor workspaces undergoing expansion',
    ],
    serviceNotes: [
      { label: 'Core Pillars', detail: 'Endpoints, peripherals, LAN/Wi-Fi, servers, repairs & buyback' },
      { label: 'Engagement', detail: 'Project-based support or recurring AMC arrangements' },
    ],
    localityNote:
      'Serving corporate corridors from West Mambalam and Guindy to OMR, Sholinganallur, Porur, and Ambattur.',
    faqs: [
      {
        question: 'Can you help us plan hardware for an upcoming office move in Chennai?',
        answer:
          'Yes—we can assist with retiring surplus gear, setting up LAN/Wi-Fi at the new space, and providing temporary rentals if needed during the transition.',
      },
      {
        question: 'Do we need a large seat count to request infrastructure support?',
        answer:
          'No, both compact 5–10 seat offices and larger teams can enquire directly for tailored support.',
      },
    ],
    relatedSlugs: ['computer-amc-chennai', 'office-networking-solutions-chennai', 'server-setup-support-chennai', 'corporate-it-asset-disposal'],
    whatsappPrompt: 'Hello, we are looking for IT Infrastructure Support for our office in Chennai. Team size & requirements:',
    formKind: 'contact',
  },
  {
    slug: 'computer-amc-chennai',
    title: 'Annual Maintenance Contracts (AMC)',
    shortTitle: 'Computer AMC',
    divisionId: 'networking',
    imageKey: 'officeNetworking',
    seoTitle: 'Computer AMC Services in Chennai – Office IT Maintenance | KrishNex',
    seoDescription:
      'Tailored Annual Maintenance Contracts (AMC) in Chennai for office desktops, laptops, servers, and LAN networks. Request a custom quote via WhatsApp.',
    h1: 'Annual Maintenance Contracts (AMC) in Chennai',
    heroSubtitle:
      'Structured preventive maintenance and dependable support agreements designed to keep your Chennai office systems healthy all year.',
    overview: [
      'Waiting until an accounting PC dies or a server drive fails costs far more than steady preventive maintenance. Our customized AMC plans cover scheduled health checks, hardware troubleshooting, software/OS hygiene, and coordinated part replacement support tailored to your asset count.',
      'Share your approximate number of laptops, desktops, servers, and network equipment on WhatsApp so we can discuss a clear, tailored scope.',
    ],
    benefits: [
      'Predictable annual upkeep tailored to your exact asset list',
      'Preventive dust cleaning, thermal checks & drive health reviews',
      'Streamlined access to repair bench, upgrades & spare components',
      'Direct local support channel based in West Mambalam, Chennai',
    ],
    customerTypes: [
      'Offices running 5 to 100+ desktops and laptops',
      'CA firms, hospitals, clinics, and educational centres',
      'SMB owners wanting reliable, hassle-free IT upkeep',
    ],
    serviceNotes: [
      { label: 'Scope Options', detail: 'Non-comprehensive or tailored hybrid maintenance agreements' },
      { label: 'Pricing', detail: 'Quoted clearly based on device counts, types & visit frequency' },
    ],
    localityNote:
      'AMC coverage offered across West Mambalam, T. Nagar, Ashok Nagar, Guindy, Saidapet, Adyar, Velachery, Anna Nagar, and wider Chennai subject to service scope.',
    faqs: [
      {
        question: 'How is an office Computer AMC quoted?',
        answer:
          'Pricing depends on the number of laptops, desktops, MacBooks, servers, and network devices—plus whether you require scheduled preventive visits or spare-parts coverage.',
      },
      {
        question: 'Can we inspect your team with a one-time service before committing to an AMC?',
        answer:
          'Certainly! Many offices begin with a single repair or LAN troubleshooting task before setting up an ongoing maintenance agreement.',
      },
    ],
    relatedSlugs: ['it-infrastructure-support-chennai', 'computer-hardware-services-chennai', 'office-networking-solutions-chennai', 'server-setup-support-chennai'],
    whatsappPrompt: 'Hello, we would like to discuss a Computer AMC plan for our office in Chennai. Asset count & location:',
    formKind: 'contact',
  },
];
