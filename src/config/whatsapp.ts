import { COMPANY } from './company';

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `${COMPANY.whatsappBaseUrl}?text=${encoded}`;
}

export const WHATSAPP_MESSAGES = {
  general:
    'Hello KrishNex Technologies, I would like to enquire about your IT hardware solutions in Chennai. Please share more details.',
  rentalGeneral:
    'Hello, I am interested in laptop/desktop rental in Chennai. Please share available configurations and rental pricing.',
  buybackGeneral:
    'Hello, we have corporate IT assets available for bulk sale. We would like to discuss your buyback service.',
  ramBuy:
    'Hello, I am interested in buying DDR4/DDR5 RAM or storage components in Chennai. Please share availability and pricing.',
  ramSell:
    'Hello, I would like to sell DDR4/DDR5 RAM or storage components in Chennai. Please contact me with your evaluation process.',
  repairGeneral:
    'Hello, I would like to book a MacBook/laptop repair service. Please guide me through the process.',
  networkingGeneral:
    'Hello, I am looking for office networking / IT hardware infrastructure support in Chennai. Please connect with me.',
  usedSalesGeneral:
    'Hello, I am interested in used/refurbished laptops, desktops, MacBooks, or servers. Please share current availability and quotation.',
};

export function formatRentalEnquiryMessage(fields: {
  device: string;
  quantity: string;
  configuration: string;
  duration: string;
  location: string;
  name: string;
  phone: string;
}): string {
  return [
    'Hello KrishNex Technologies, I would like to request a rental quotation.',
    '',
    `Device Required: ${fields.device}`,
    `Quantity: ${fields.quantity}`,
    `Preferred Configuration: ${fields.configuration}`,
    `Rental Duration: ${fields.duration}`,
    `Delivery Location: ${fields.location}`,
    `Name: ${fields.name}`,
    `Phone: ${fields.phone}`,
  ].join('\n');
}

export function formatBuybackEnquiryMessage(fields: {
  assetType: string;
  quantity: string;
  details: string;
  location: string;
  companyName: string;
  name: string;
  phone: string;
}): string {
  return [
    'Hello KrishNex Technologies, we have corporate IT assets available for buyback.',
    '',
    `Asset Category: ${fields.assetType}`,
    `Estimated Quantity: ${fields.quantity}`,
    `Specs / Condition Notes: ${fields.details}`,
    `Pickup Location: ${fields.location}`,
    fields.companyName ? `Company / Organization: ${fields.companyName}` : null,
    `Contact Name: ${fields.name}`,
    `Phone: ${fields.phone}`,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');
}

export function formatComponentEnquiryMessage(fields: {
  intent: 'Buy' | 'Sell';
  category: string;
  specification: string;
  quantity: string;
  location: string;
  name: string;
  phone: string;
}): string {
  return [
    `Hello KrishNex Technologies, I would like to ${fields.intent.toUpperCase()} RAM / storage components.`,
    '',
    `Request Type: ${fields.intent}`,
    `Component Category: ${fields.category}`,
    `Capacity / Speed / Model: ${fields.specification}`,
    `Quantity: ${fields.quantity}`,
    `Location: ${fields.location}`,
    `Name: ${fields.name}`,
    `Phone: ${fields.phone}`,
  ].join('\n');
}

export function formatRepairEnquiryMessage(fields: {
  device: string;
  model: string;
  issue: string;
  serviceMode: string;
  location: string;
  name: string;
  phone: string;
}): string {
  return [
    'Hello KrishNex Technologies, I would like to book a repair / diagnostic enquiry.',
    '',
    `Device Type: ${fields.device}`,
    `Brand / Model: ${fields.model}`,
    `Reported Issue: ${fields.issue}`,
    `Preferred Service Option: ${fields.serviceMode}`,
    `Location: ${fields.location}`,
    `Name: ${fields.name}`,
    `Phone: ${fields.phone}`,
  ].join('\n');
}

export function formatContactEnquiryMessage(fields: {
  name: string;
  phone: string;
  topic: string;
  message: string;
}): string {
  return [
    'Hello KrishNex Technologies, I have an enquiry from your website.',
    '',
    `Service Topic: ${fields.topic}`,
    `Name: ${fields.name}`,
    `Phone: ${fields.phone}`,
    `Details: ${fields.message}`,
  ].join('\n');
}

export function formatEnquiryListMessage(items: Array<{ name: string; category: string; qty: number }>): string {
  const lines = items.map((item, idx) => `${idx + 1}. ${item.name} (${item.category}) — Qty: ${item.qty}`);
  return [
    'Hello KrishNex Technologies, I would like availability and quotation for the following hardware enquiry list:',
    '',
    ...lines,
    '',
    'Please share available configurations, pricing, and delivery/pickup details in Chennai.',
  ].join('\n');
}
