export interface BusinessHourItem {
  day: string;
  hours: string;
}

export const COMPANY = {
  name: 'KrishNex Technologies',
  shortName: 'KrishNex',
  tagline: 'Complete IT Hardware Solutions. All Under One Roof.',
  /**
   * Official uploaded KrishNex Technologies logo (do not recolour, distort, or replace).
   */
  logoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.07.09_AM__2__be4f54ef.jpeg',
  addressLines: [
    '78, Brindavan Street',
    'West Mambalam',
    'Chennai – 600033',
    'Tamil Nadu, India',
  ],
  addressSingleLine: '78, Brindavan Street, West Mambalam, Chennai – 600033, Tamil Nadu, India',
  phoneDisplay: '+91 96006 37749',
  phoneTel: '+919600637749',
  phoneDigits: '9600637749',
  whatsappNumber: '919600637749',
  whatsappBaseUrl: 'https://wa.me/919600637749',
  city: 'Chennai',
  region: 'Tamil Nadu',
  country: 'India',
  postalCode: '600033',
  streetAddress: '78, Brindavan Street, West Mambalam',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=78%20Brindavan%20Street%2C%20West%20Mambalam%2C%20Chennai%20600033&t=&z=16&ie=UTF8&iwloc=&output=embed',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=78,+Brindavan+Street,+West+Mambalam,+Chennai+600033,+Tamil+Nadu,+India',
  /**
   * Configurable business hours. Intentionally left unpopulated with invented times;
   * update these entries directly to display your official operating schedule.
   */
  businessHoursNote:
    'Contact us on WhatsApp or call before visiting to confirm availability and operating hours.',
  businessHours: [
    { day: 'Monday – Saturday', hours: 'Confirm via WhatsApp / Call' },
    { day: 'Sunday & Public Holidays', hours: 'By prior appointment' },
  ] as BusinessHourItem[],
  serviceLocations: [
    'West Mambalam',
    'T. Nagar',
    'Ashok Nagar',
    'Kodambakkam',
    'Saidapet',
    'Guindy',
    'Nungambakkam',
    'Anna Nagar',
    'Vadapalani',
    'Porur',
    'Velachery',
    'Adyar',
    'Tambaram',
    'Pallavaram',
    'Chromepet',
    'Ambattur',
    'Mogappair',
    'Perungudi',
    'OMR',
    'Sholinganallur',
    'Medavakkam',
  ],
} as const;

/**
 * Strictly unique, 1-to-1 photo manifest (21 verified distinct images).
 * Each key is assigned to exactly ONE location across the entire website so no photo is ever repeated.
 */
export const SITE_IMAGES = {
  // HomePage Hero
  heroSuite: '/src/assets/images/hero_flagship_hardware_1797971077677.jpg',
  // HomePage Bento Division Cards
  bentoRentalStudio: '/src/assets/images/bento_rental_studio_1797971077238.jpg',
  bentoRamMacro: '/src/assets/images/bento_ram_nvme_macro_1797971078195.jpg',
  bentoUsedComputers: '/src/assets/images/bento_used_computers_1797973149936.jpg',
  bentoMacbookRepair: '/src/assets/images/bento_macbook_precision_1797971078991.jpg',
  bentoServerRack: '/src/assets/images/bento_server_networking_1797971079038.jpg',
  // HomePage Used Computer Sales Showcase Cards (5 unique studio product photos)
  usedBusinessLaptop: '/src/assets/images/used_business_laptop_1797973151188.jpg',
  usedOfficeDesktop: '/src/assets/images/used_office_desktop_1797973150481.jpg',
  usedMacbookPro: '/src/assets/images/used_macbook_pro_1797973150136.jpg',
  usedRackServer: '/src/assets/images/used_rack_server_1797973151425.jpg',
  usedWorkstationPc: '/src/assets/images/used_workstation_pc_1797973151234.jpg',
  // HomePage Authentic KrishNex Facility & Inventory Gallery (user-uploaded real photos)
  krishnexDellStock: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.07.09_AM__1__35a7d831.jpeg',
  krishnexHpMonitors: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.07.09_AM_a755f140.jpeg',
  krishnexShowroomDisplay: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.07.10_AM_af968f9c.jpeg',
  // AboutPage Hero (exclusive)
  hardwareLineup: '/src/assets/images/hero_it_hardware_suite_1797964882081.jpg',
  // Six Division Landing Pages (exclusive 1-to-1 per division)
  corporateRentalDesk: '/src/assets/images/service_rental_fleet_1797964882939.jpg',
  bentoBuybackVault: '/src/assets/images/bento_buyback_vault_1797971075864.jpg',
  memoryStorageFlatlay: '/src/assets/images/service_ram_storage_1797964884101.jpg',
  stagingWarehouse: '/src/assets/images/service_corporate_buyback_1797964883927.jpg',
  repairLabBench: '/src/assets/images/service_macbook_repair_1797964883020.jpg',
  networkRackBlue: '/src/assets/images/service_office_networking_1797964885337.jpg',
} as const;

export type SiteImageKey = keyof typeof SITE_IMAGES;
