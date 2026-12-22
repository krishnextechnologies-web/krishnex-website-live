import { COMPANY } from './company';

const WA_DIVIDER = '────────────────────';
const WA_HEADER = '*KRISHNEX TECHNOLOGIES*';
const WA_FOOTER = 'Sent via KrishNex Technologies website';

/** Trims and collapses redundant horizontal whitespace while keeping intentional line breaks. */
function cleanValue(value: string): string {
  return value
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n')
    .trim();
}

/** Formats a single WhatsApp field line, indenting multi-line values cleanly underneath the label. */
function fieldLine(label: string, rawValue: string): string | null {
  const value = cleanValue(rawValue);
  if (!value) return null;
  if (value.includes('\n')) {
    const indented = value
      .split('\n')
      .map((line) => (line ? `  ${line}` : ''))
      .join('\n');
    return `• *${label}:*\n${indented}`;
  }
  return `• *${label}:* ${value}`;
}

/** Assembles a consistently structured, mobile-friendly WhatsApp enquiry message. */
function buildStructuredMessage(
  title: string,
  sections: Array<{ heading: string; lines: Array<string | null> }>,
  closingNote?: string
): string {
  const blocks: string[] = [WA_HEADER, title, WA_DIVIDER];

  for (const section of sections) {
    const validLines = section.lines.filter((line): line is string => Boolean(line));
    if (validLines.length === 0) continue;
    blocks.push('');
    blocks.push(`*${section.heading}*`);
    blocks.push(...validLines);
  }

  blocks.push('');
  blocks.push(WA_DIVIDER);
  if (closingNote) {
    blocks.push(closingNote);
  }
  blocks.push(WA_FOOTER);

  return blocks.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `${COMPANY.whatsappBaseUrl}?text=${encoded}`;
}

/** Wraps any one-click service/division/catalogue prompt in the clean KrishNex WhatsApp layout. */
export function formatQuickWhatsAppMessage(
  subject: string,
  message: string,
  meta?: Array<{ label: string; value?: string }>
): string {
  const cleaned = cleanValue(message);
  if (cleaned.startsWith(WA_HEADER)) {
    return cleaned;
  }

  const infoLines: Array<string | null> = [fieldLine('Service / Item', subject)];
  if (meta) {
    for (const entry of meta) {
      if (entry.value) {
        infoLines.push(fieldLine(entry.label, entry.value));
      }
    }
  }

  return buildStructuredMessage(
    'New Website Enquiry',
    [
      {
        heading: 'Enquiry Summary',
        lines: infoLines,
      },
      {
        heading: 'Customer Message',
        lines: [cleaned],
      },
    ],
    'Reply with your name, quantity, and Chennai location for a faster quote.'
  );
}

export const WHATSAPP_MESSAGES = {
  general: buildStructuredMessage(
    'General IT Hardware Enquiry',
    [
      {
        heading: 'Message',
        lines: ['Hello, I would like to enquire about your IT hardware solutions in Chennai.'],
      },
      {
        heading: 'Details (Please fill if needed)',
        lines: [
          '• *Requirement:* ',
          '• *Quantity:* ',
          '• *Chennai Location:* ',
        ],
      },
    ]
  ),
  rentalGeneral: buildStructuredMessage(
    'Laptop & Desktop Rental Enquiry',
    [
      {
        heading: 'Message',
        lines: ['Hello, I am interested in laptop/desktop rental in Chennai. Please share configurations and pricing.'],
      },
      {
        heading: 'Details (Please fill if needed)',
        lines: [
          '• *Device & Quantity:* ',
          '• *Duration:* ',
          '• *Delivery Location:* ',
        ],
      },
    ]
  ),
  buybackGeneral: buildStructuredMessage(
    'Corporate IT Buyback Enquiry',
    [
      {
        heading: 'Message',
        lines: ['Hello, we have corporate IT assets available for bulk sale and would like to discuss your buyback service.'],
      },
      {
        heading: 'Details (Please fill if needed)',
        lines: [
          '• *Asset Types & Count:* ',
          '• *Specs / Condition:* ',
          '• *Pickup Location:* ',
        ],
      },
    ]
  ),
  ramBuy: buildStructuredMessage(
    'RAM & Storage Purchase Enquiry',
    [
      {
        heading: 'Enquiry Details',
        lines: [
          '• *Request Type:* Buy',
          '• *Component (DDR4 / DDR5 / SSD / HDD):* ',
          '• *Capacity / Speed & Qty:* ',
          '• *Chennai Location:* ',
        ],
      },
    ],
    'Please share current availability and quotation.'
  ),
  ramSell: buildStructuredMessage(
    'RAM & Storage Buyback Enquiry',
    [
      {
        heading: 'Enquiry Details',
        lines: [
          '• *Request Type:* Sell',
          '• *Component (DDR4 / DDR5 / SSD / HDD):* ',
          '• *Capacity / Speed & Qty:* ',
          '• *Location:* ',
        ],
      },
    ],
    'Please share your evaluation process and offer.'
  ),
  repairGeneral: buildStructuredMessage(
    'MacBook / Laptop Repair Enquiry',
    [
      {
        heading: 'Message',
        lines: ['Hello, I would like to book a MacBook / laptop repair diagnostic.'],
      },
      {
        heading: 'Device Details (Please fill)',
        lines: [
          '• *Brand / Model:* ',
          '• *Issue / Upgrade:* ',
          '• *Locality:* ',
        ],
      },
    ]
  ),
  networkingGeneral: buildStructuredMessage(
    'Office Networking & IT Infrastructure Enquiry',
    [
      {
        heading: 'Message',
        lines: ['Hello, I am looking for office networking / IT hardware infrastructure support in Chennai.'],
      },
      {
        heading: 'Site Details (Please fill)',
        lines: [
          '• *Workstations / Ports:* ',
          '• *Office Location:* ',
        ],
      },
    ]
  ),
  usedSalesGeneral: buildStructuredMessage(
    'Pre-Owned IT Hardware Enquiry',
    [
      {
        heading: 'Message',
        lines: ['Hello, I am interested in used laptops, desktops, MacBooks, or servers. Please share availability and pricing.'],
      },
    ]
  ),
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
  return buildStructuredMessage('New Laptop & Desktop Rental Enquiry', [
    {
      heading: 'Requirement Details',
      lines: [
        fieldLine('Device', fields.device),
        fieldLine('Quantity', fields.quantity),
        fieldLine('Configuration', fields.configuration),
        fieldLine('Duration', fields.duration),
        fieldLine('Delivery Location', fields.location),
      ],
    },
    {
      heading: 'Customer Details',
      lines: [
        fieldLine('Name', fields.name),
        fieldLine('Phone', fields.phone),
      ],
    },
  ]);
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
  return buildStructuredMessage('New Corporate IT Buyback Enquiry', [
    {
      heading: 'Asset Details',
      lines: [
        fieldLine('Category', fields.assetType),
        fieldLine('Est. Quantity', fields.quantity),
        fieldLine('Specs / Condition', fields.details),
        fieldLine('Pickup Location', fields.location),
      ],
    },
    {
      heading: 'Customer Details',
      lines: [
        fieldLine('Company', fields.companyName),
        fieldLine('Name', fields.name),
        fieldLine('Phone', fields.phone),
      ],
    },
  ]);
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
  return buildStructuredMessage(`New RAM & Storage Enquiry — ${fields.intent.toUpperCase()}`, [
    {
      heading: 'Component Details',
      lines: [
        fieldLine('Request Type', fields.intent),
        fieldLine('Category', fields.category),
        fieldLine('Spec / Speed / Model', fields.specification),
        fieldLine('Quantity', fields.quantity),
        fieldLine('Location', fields.location),
      ],
    },
    {
      heading: 'Customer Details',
      lines: [
        fieldLine('Name', fields.name),
        fieldLine('Phone', fields.phone),
      ],
    },
  ]);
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
  return buildStructuredMessage('New Repair & Diagnostic Enquiry', [
    {
      heading: 'Device Details',
      lines: [
        fieldLine('Device Type', fields.device),
        fieldLine('Brand / Model', fields.model),
        fieldLine('Reported Issue', fields.issue),
        fieldLine('Service Option', fields.serviceMode),
        fieldLine('Locality', fields.location),
      ],
    },
    {
      heading: 'Customer Details',
      lines: [
        fieldLine('Name', fields.name),
        fieldLine('Phone', fields.phone),
      ],
    },
  ]);
}

export function formatContactEnquiryMessage(fields: {
  name: string;
  phone: string;
  topic: string;
  message: string;
}): string {
  return buildStructuredMessage('New Website Enquiry', [
    {
      heading: 'Enquiry Details',
      lines: [
        fieldLine('Service Topic', fields.topic),
        fieldLine('Message', fields.message),
      ],
    },
    {
      heading: 'Customer Details',
      lines: [
        fieldLine('Name', fields.name),
        fieldLine('Phone', fields.phone),
      ],
    },
  ]);
}

export function formatEnquiryListMessage(
  items: Array<{ name: string; category: string; qty: number; skuGroup?: string }>
): string {
  const totalUnits = items.reduce((sum, item) => sum + item.qty, 0);
  const itemLabel = items.length === 1 ? '1 item' : `${items.length} items`;
  const unitLabel = totalUnits === 1 ? '1 total unit' : `${totalUnits} total units`;

  const lines: string[] = [];
  items.forEach((item, idx) => {
    if (idx > 0) lines.push('');
    lines.push(`*${idx + 1}. ${cleanValue(item.name)}*`);
    lines.push(`• Category: ${cleanValue(item.category)}`);
    if (item.skuGroup) {
      lines.push(`• Code: ${cleanValue(item.skuGroup)}`);
    }
    lines.push(`• Quantity: ${item.qty}`);
  });

  return buildStructuredMessage(
    `New Hardware Enquiry List (${itemLabel} · ${unitLabel})`,
    [
      {
        heading: 'Requested Items',
        lines,
      },
    ],
    'Please share live availability, pricing, and delivery/pickup details in Chennai.'
  );
}
