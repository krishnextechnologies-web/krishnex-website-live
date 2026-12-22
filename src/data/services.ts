import { DivisionId } from './divisions';
import { RENTAL_AND_BUYBACK_SERVICES, ServicePageData } from './servicesRentalsBuyback';
import { RAM_AND_PRODUCT_SERVICES } from './servicesRamProducts';
import { REPAIR_AND_NETWORKING_SERVICES } from './servicesRepairsNetworking';

export type { ServicePageData };

export const ALL_SERVICES: ServicePageData[] = [
  ...RENTAL_AND_BUYBACK_SERVICES,
  ...RAM_AND_PRODUCT_SERVICES,
  ...REPAIR_AND_NETWORKING_SERVICES,
];

export const SERVICE_BY_SLUG: Record<string, ServicePageData> = ALL_SERVICES.reduce(
  (acc, service) => {
    acc[service.slug] = service;
    return acc;
  },
  {} as Record<string, ServicePageData>
);

export function getServicesByDivision(divisionId: DivisionId): ServicePageData[] {
  return ALL_SERVICES.filter((service) => service.divisionId === divisionId);
}

export function getCoreSolutions(): ServicePageData[] {
  return ALL_SERVICES.filter((service) => Boolean(service.featuredCoreCard)).sort(
    (a, b) => (a.featuredCoreCard?.order ?? 99) - (b.featuredCoreCard?.order ?? 99)
  );
}
