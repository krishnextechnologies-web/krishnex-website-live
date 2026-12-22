import {
  Building2,
  Cable,
  Cpu,
  HardDrive,
  Laptop,
  MemoryStick,
  Monitor,
  Network,
  Package,
  RefreshCw,
  Server,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import type { CatalogCategory } from '../data/catalog';
import type { DivisionId } from '../data/divisions';

interface IconProps {
  className?: string;
  strokeWidth?: number;
}

export function getCatalogIcon(category: CatalogCategory, slug?: string) {
  if (slug?.includes('tiny') || slug?.includes('mini')) return Cpu;
  switch (category) {
    case 'Used Laptops':
      return Laptop;
    case 'Used Desktops':
      return Monitor;
    case 'Used MacBooks':
      return Laptop;
    case 'Used Servers':
      return Server;
    case 'Workstations':
      return Cpu;
    case 'RAM Modules':
      return MemoryStick;
    case 'SSD & Storage':
      return HardDrive;
    case 'Accessories':
      return Package;
    default:
      return Monitor;
  }
}

export function getServiceIcon(divisionId: DivisionId, slug: string) {
  if (slug.includes('server')) return Server;
  if (slug.includes('ram') || slug.includes('ddr')) return MemoryStick;
  if (slug.includes('ssd') || slug.includes('hard-disk') || slug.includes('storage')) return HardDrive;
  if (slug.includes('amc')) return ShieldCheck;
  if (slug.includes('lan') || slug.includes('network')) return Network;
  if (slug.includes('cabling')) return Cable;
  if (slug.includes('buyback') || slug.includes('clearance')) return RefreshCw;
  if (slug.includes('desktop') || slug.includes('tiny')) return Monitor;
  if (slug.includes('workstation')) return Cpu;
  if (slug.includes('macbook') || slug.includes('laptop')) return Laptop;

  switch (divisionId) {
    case 'rentals':
      return Laptop;
    case 'corporate-buyback':
      return Building2;
    case 'ram-storage':
      return MemoryStick;
    case 'used-computers':
      return Monitor;
    case 'repairs':
      return Wrench;
    case 'networking':
      return Network;
    default:
      return Monitor;
  }
}

export function CatalogIconGlyph({
  category,
  slug,
  className = 'w-6 h-6',
  strokeWidth = 1.6,
}: IconProps & { category: CatalogCategory; slug?: string }) {
  const Icon = getCatalogIcon(category, slug);
  return <Icon className={className} strokeWidth={strokeWidth} />;
}

export function ServiceIconGlyph({
  divisionId,
  slug,
  className = 'w-5 h-5',
  strokeWidth = 1.7,
}: IconProps & { divisionId: DivisionId; slug: string }) {
  const Icon = getServiceIcon(divisionId, slug);
  return <Icon className={className} strokeWidth={strokeWidth} />;
}
