export interface BusinessHourItem {
  day: string;
  hours: string;
}

export const COMPANY = {
  name: 'KrishNex Technologies',
  shortName: 'KrishNex',
  tagline: 'Complete IT Hardware Solutions. All Under One Roof.',
  /**
   * Drop your official uploaded logo file into /public/logo.png (or import it)
   * and set logoUrl to '/logo.png'. While empty, a clean geometric brand mark is shown.
   */
  logoUrl: '',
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

export const SITE_IMAGES = {
  heroSuite: '/src/assets/images/hero_it_hardware_suite_1797964882081.jpg',
  rentalFleet: '/src/assets/images/service_rental_fleet_1797964882939.jpg',
  corporateBuyback: '/src/assets/images/service_corporate_buyback_1797964883927.jpg',
  ramStorage: '/src/assets/images/service_ram_storage_1797964884101.jpg',
  macbookRepair: '/src/assets/images/service_macbook_repair_1797964883020.jpg',
  officeNetworking: '/src/assets/images/service_office_networking_1797964885337.jpg',
} as const;

export type SiteImageKey = keyof typeof SITE_IMAGES;
