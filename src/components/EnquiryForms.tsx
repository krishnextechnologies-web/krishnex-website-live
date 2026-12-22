import React, { useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatBuybackEnquiryMessage,
  formatComponentEnquiryMessage,
  formatContactEnquiryMessage,
  formatRentalEnquiryMessage,
  formatRepairEnquiryMessage,
} from '../config/whatsapp';

const inputCls =
  'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#050E1D] placeholder:text-slate-400 transition-all focus:border-[#0EA5E9] focus:ring-4 focus:ring-[#38BDF8]/15 focus:outline-none';
const labelCls = 'block text-xs font-semibold text-[#0F1E33] mb-1.5';
const errCls = 'mt-1 text-xs font-medium text-red-600';

function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 13;
}

/**
 * Renders the prepared WhatsApp handoff panel after validation.
 * Never fabricates a "form submitted" success message—instead presents the
 * exact WhatsApp message and a direct external anchor plus copy option.
 */
function WhatsAppReadyPanel({
  message,
  onEdit,
}: {
  message: string;
  onEdit: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const url = buildWhatsAppUrl(message);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-2xl border border-[#BAE6FD] bg-[#F4F8FC] p-5 sm:p-6 space-y-4">
      <div>
        <h4 className="font-display text-base font-bold text-[#050E1D]">
          Your WhatsApp enquiry is ready
        </h4>
        <p className="mt-1 text-xs text-[#52647D]">
          Click below to open WhatsApp with your details pre-filled. Press Send inside WhatsApp to
          complete your enquiry.
        </p>
      </div>
      <div className="rounded-xl bg-white border border-slate-200 p-4 text-[13px] text-[#0F1E33] leading-relaxed max-h-60 overflow-y-auto whitespace-pre-wrap break-words font-sans">
        {message.split('\n').map((line, i) => {
          if (line.trim() === '') {
            return <div key={i} className="h-2.5" aria-hidden="true" />;
          }
          if (/^─+$/.test(line.trim())) {
            return <hr key={i} className="my-1.5 border-slate-200" />;
          }
          const parts = line.split(/(\*[^*]+\*)/g);
          return (
            <div key={i} className="min-w-0">
              {parts.map((part, j) =>
                part.startsWith('*') && part.endsWith('*') && part.length > 2 ? (
                  <strong key={j} className="font-semibold text-[#050E1D]">
                    {part.slice(1, -1)}
                  </strong>
                ) : (
                  <span key={j}>{part}</span>
                )
              )}
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg btn-whatsapp px-4 sm:px-5 py-2.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 sm:whitespace-nowrap text-center"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          Open in WhatsApp
          <ExternalLink className="w-3.5 h-3.5 opacity-90 shrink-0" />
        </a>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#CFDCEB] bg-white px-4 py-2.5 text-sm font-medium text-[#0B1F3A] hover:border-[#0284C7] cursor-pointer whitespace-nowrap"
        >
          {copied ? <Check className="w-4 h-4 text-[#0284C7]" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied' : 'Copy text'}
        </button>
        <button
          type="button"
          onClick={onEdit}
          className="text-xs font-medium text-[#4A5D7A] underline hover:text-[#0B1F3A] cursor-pointer"
        >
          Edit details
        </button>
      </div>
    </div>
  );
}

export function RentalEnquiryForm({ defaultDevice = 'Business Laptop' }: { defaultDevice?: string }) {
  const [form, setForm] = useState({
    device: defaultDevice,
    quantity: '',
    configuration: '',
    duration: '1 Month',
    location: '',
    name: '',
    phone: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [readyMessage, setReadyMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.device.trim()) nextErrors.device = 'Select a device type.';
    if (!form.quantity.trim()) nextErrors.quantity = 'Enter approximate quantity.';
    if (!form.configuration.trim()) nextErrors.configuration = 'Mention required configuration.';
    if (!form.duration.trim()) nextErrors.duration = 'Specify rental duration.';
    if (!form.location.trim()) nextErrors.location = 'Enter delivery location in Chennai.';
    if (!form.name.trim()) nextErrors.name = 'Enter your name.';
    if (!isValidPhone(form.phone)) nextErrors.phone = 'Enter a valid 10-digit phone number.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setReadyMessage(formatRentalEnquiryMessage(form));
  };

  if (readyMessage) {
    return <WhatsAppReadyPanel message={readyMessage} onEdit={() => setReadyMessage(null)} />;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="rent-device" className={labelCls}>Required device *</label>
          <select
            id="rent-device"
            value={form.device}
            onChange={(e) => setForm({ ...form, device: e.target.value })}
            className={inputCls}
          >
            <option>Business Laptop</option>
            <option>High-Performance Laptop</option>
            <option>Desktop Computer</option>
            <option>MacBook Air / Pro</option>
            <option>Tiny PC / Mini Desktop</option>
            <option>Workstation</option>
            <option>Server</option>
          </select>
          {errors.device && <p className={errCls}>{errors.device}</p>}
        </div>
        <div>
          <label htmlFor="rent-qty" className={labelCls}>Quantity *</label>
          <input
            id="rent-qty"
            type="text"
            placeholder="e.g., 10 units"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
            className={inputCls}
          />
          {errors.quantity && <p className={errCls}>{errors.quantity}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="rent-config" className={labelCls}>Configuration *</label>
          <input
            id="rent-config"
            type="text"
            placeholder="e.g., i5/i7, 16GB RAM, 512GB SSD"
            value={form.configuration}
            onChange={(e) => setForm({ ...form, configuration: e.target.value })}
            className={inputCls}
          />
          {errors.configuration && <p className={errCls}>{errors.configuration}</p>}
        </div>
        <div>
          <label htmlFor="rent-duration" className={labelCls}>Rental duration *</label>
          <select
            id="rent-duration"
            value={form.duration}
            onChange={(e) => setForm({ ...form, duration: e.target.value })}
            className={inputCls}
          >
            <option>1 – 7 Days (Event / Short Term)</option>
            <option>1 Month</option>
            <option>3 Months</option>
            <option>6 Months</option>
            <option>12 Months+</option>
          </select>
          {errors.duration && <p className={errCls}>{errors.duration}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="rent-location" className={labelCls}>Delivery location *</label>
        <input
          id="rent-location"
          type="text"
          placeholder="e.g., Guindy / OMR / West Mambalam, Chennai"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          className={inputCls}
        />
        {errors.location && <p className={errCls}>{errors.location}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="rent-name" className={labelCls}>Your name *</label>
          <input
            id="rent-name"
            type="text"
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputCls}
          />
          {errors.name && <p className={errCls}>{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="rent-phone" className={labelCls}>Phone number *</label>
          <input
            id="rent-phone"
            type="tel"
            placeholder="10-digit mobile number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={`${inputCls} tabular-nums`}
          />
          {errors.phone && <p className={errCls}>{errors.phone}</p>}
        </div>
      </div>

      <button
        type="submit"
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg btn-sky-primary px-6 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 cursor-pointer"
      >
        <MessageCircle className="w-4 h-4" />
        Prepare Rental Enquiry for WhatsApp
      </button>
    </form>
  );
}

export function BuybackEnquiryForm() {
  const [form, setForm] = useState({
    assetType: 'Corporate Laptops',
    quantity: '',
    details: '',
    location: '',
    companyName: '',
    name: '',
    phone: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [readyMessage, setReadyMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.quantity.trim()) nextErrors.quantity = 'Enter approximate asset count.';
    if (!form.details.trim()) nextErrors.details = 'Provide rough model/spec or condition notes.';
    if (!form.location.trim()) nextErrors.location = 'Enter pickup location.';
    if (!form.name.trim()) nextErrors.name = 'Enter contact name.';
    if (!isValidPhone(form.phone)) nextErrors.phone = 'Enter a valid 10-digit phone number.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setReadyMessage(formatBuybackEnquiryMessage(form));
  };

  if (readyMessage) {
    return <WhatsAppReadyPanel message={readyMessage} onEdit={() => setReadyMessage(null)} />;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="bb-type" className={labelCls}>Asset category *</label>
          <select
            id="bb-type"
            value={form.assetType}
            onChange={(e) => setForm({ ...form, assetType: e.target.value })}
            className={inputCls}
          >
            <option>Corporate Laptops</option>
            <option>Corporate Desktops & Monitors</option>
            <option>Used MacBooks</option>
            <option>Workstations</option>
            <option>Servers & Rack Hardware</option>
            <option>Mixed Office IT Clearance</option>
          </select>
        </div>
        <div>
          <label htmlFor="bb-qty" className={labelCls}>Estimated quantity *</label>
          <input
            id="bb-qty"
            type="text"
            placeholder="e.g., 25 systems"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
            className={inputCls}
          />
          {errors.quantity && <p className={errCls}>{errors.quantity}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="bb-details" className={labelCls}>Specs / age / condition notes *</label>
        <textarea
          id="bb-details"
          rows={3}
          placeholder="e.g., Dell Latitude i5 10th Gen, 16GB RAM, working condition with chargers"
          value={form.details}
          onChange={(e) => setForm({ ...form, details: e.target.value })}
          className={inputCls}
        />
        {errors.details && <p className={errCls}>{errors.details}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="bb-company" className={labelCls}>Company name (optional)</label>
          <input
            id="bb-company"
            type="text"
            placeholder="Organization name"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="bb-location" className={labelCls}>Pickup location *</label>
          <input
            id="bb-location"
            type="text"
            placeholder="Locality in Chennai"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className={inputCls}
          />
          {errors.location && <p className={errCls}>{errors.location}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="bb-name" className={labelCls}>Contact name *</label>
          <input
            id="bb-name"
            type="text"
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputCls}
          />
          {errors.name && <p className={errCls}>{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="bb-phone" className={labelCls}>Phone number *</label>
          <input
            id="bb-phone"
            type="tel"
            placeholder="10-digit mobile number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={`${inputCls} tabular-nums`}
          />
          {errors.phone && <p className={errCls}>{errors.phone}</p>}
        </div>
      </div>

      <button
        type="submit"
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg btn-sky-primary px-6 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 cursor-pointer"
      >
        <MessageCircle className="w-4 h-4" />
        Prepare Buyback Quote for WhatsApp
      </button>
    </form>
  );
}

export function ComponentEnquiryForm({ defaultIntent = 'Buy' }: { defaultIntent?: 'Buy' | 'Sell' }) {
  const [form, setForm] = useState({
    intent: defaultIntent,
    category: 'DDR4 Desktop RAM',
    specification: '',
    quantity: '',
    location: '',
    name: '',
    phone: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [readyMessage, setReadyMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.specification.trim()) nextErrors.specification = 'Mention capacity, speed, or part info.';
    if (!form.quantity.trim()) nextErrors.quantity = 'Enter quantity.';
    if (!form.location.trim()) nextErrors.location = 'Enter location.';
    if (!form.name.trim()) nextErrors.name = 'Enter your name.';
    if (!isValidPhone(form.phone)) nextErrors.phone = 'Enter a valid 10-digit phone number.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setReadyMessage(formatComponentEnquiryMessage(form));
  };

  if (readyMessage) {
    return <WhatsAppReadyPanel message={readyMessage} onEdit={() => setReadyMessage(null)} />;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <span className={labelCls}>I want to *</span>
        <div className="flex w-full sm:w-auto sm:inline-flex flex-wrap sm:flex-nowrap gap-1 rounded-xl bg-[#F4F8FC] p-1 border border-slate-200/80 max-w-full">
          {(['Buy', 'Sell'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setForm({ ...form, intent: mode })}
              className={`flex-1 sm:flex-initial rounded-lg px-3 sm:px-5 py-2 text-xs font-semibold transition-all cursor-pointer text-center ${
                form.intent === mode
                  ? 'bg-[#050E1D] text-white shadow-sm'
                  : 'text-[#52647D] hover:text-[#050E1D]'
              }`}
            >
              {mode} RAM / Storage
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="comp-cat" className={labelCls}>Component category *</label>
          <select
            id="comp-cat"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className={inputCls}
          >
            <option>DDR4 Desktop RAM</option>
            <option>DDR4 Laptop RAM</option>
            <option>DDR4 Server RAM</option>
            <option>DDR5 Desktop RAM</option>
            <option>DDR5 Laptop RAM</option>
            <option>DDR5 Server RAM</option>
            <option>NVMe SSD</option>
            <option>SATA SSD</option>
            <option>Internal Hard Disk</option>
            <option>External Hard Disk</option>
            <option>Enterprise Storage Drive</option>
          </select>
        </div>
        <div>
          <label htmlFor="comp-qty" className={labelCls}>Quantity *</label>
          <input
            id="comp-qty"
            type="text"
            placeholder="e.g., 2 sticks / 50 pcs lot"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
            className={inputCls}
          />
          {errors.quantity && <p className={errCls}>{errors.quantity}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="comp-spec" className={labelCls}>Capacity / speed / model *</label>
        <input
          id="comp-spec"
          type="text"
          placeholder="e.g., 16GB 3200MHz, or 1TB M.2 NVMe"
          value={form.specification}
          onChange={(e) => setForm({ ...form, specification: e.target.value })}
          className={inputCls}
        />
        {errors.specification && <p className={errCls}>{errors.specification}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="comp-loc" className={labelCls}>Location *</label>
          <input
            id="comp-loc"
            type="text"
            placeholder="Chennai area"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className={inputCls}
          />
          {errors.location && <p className={errCls}>{errors.location}</p>}
        </div>
        <div>
          <label htmlFor="comp-name" className={labelCls}>Name *</label>
          <input
            id="comp-name"
            type="text"
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputCls}
          />
          {errors.name && <p className={errCls}>{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="comp-phone" className={labelCls}>Phone *</label>
          <input
            id="comp-phone"
            type="tel"
            placeholder="10-digit number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={`${inputCls} tabular-nums`}
          />
          {errors.phone && <p className={errCls}>{errors.phone}</p>}
        </div>
      </div>

      <button
        type="submit"
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg btn-sky-primary px-6 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 cursor-pointer"
      >
        <MessageCircle className="w-4 h-4" />
        Prepare {form.intent} Enquiry for WhatsApp
      </button>
    </form>
  );
}

export function RepairBookingForm() {
  const [form, setForm] = useState({
    device: 'Windows Laptop',
    model: '',
    issue: '',
    serviceMode: 'Visit West Mambalam Workshop',
    location: '',
    name: '',
    phone: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [readyMessage, setReadyMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.model.trim()) nextErrors.model = 'Enter brand/model (or MacBook A-number).';
    if (!form.issue.trim()) nextErrors.issue = 'Briefly describe the issue.';
    if (!form.location.trim()) nextErrors.location = 'Enter your locality.';
    if (!form.name.trim()) nextErrors.name = 'Enter your name.';
    if (!isValidPhone(form.phone)) nextErrors.phone = 'Enter a valid 10-digit phone number.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setReadyMessage(formatRepairEnquiryMessage(form));
  };

  if (readyMessage) {
    return <WhatsAppReadyPanel message={readyMessage} onEdit={() => setReadyMessage(null)} />;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="rep-device" className={labelCls}>Device type *</label>
          <select
            id="rep-device"
            value={form.device}
            onChange={(e) => setForm({ ...form, device: e.target.value })}
            className={inputCls}
          >
            <option>Windows Laptop</option>
            <option>Apple MacBook Air / Pro</option>
            <option>Desktop Computer</option>
            <option>Workstation / Server</option>
          </select>
        </div>
        <div>
          <label htmlFor="rep-model" className={labelCls}>Brand / Model *</label>
          <input
            id="rep-model"
            type="text"
            placeholder="e.g., Dell Latitude 5420 / MacBook A2338"
            value={form.model}
            onChange={(e) => setForm({ ...form, model: e.target.value })}
            className={inputCls}
          />
          {errors.model && <p className={errCls}>{errors.model}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="rep-issue" className={labelCls}>Reported issue / upgrade needed *</label>
        <textarea
          id="rep-issue"
          rows={3}
          placeholder="e.g., Cracked screen, not powering on, battery draining fast, SSD upgrade..."
          value={form.issue}
          onChange={(e) => setForm({ ...form, issue: e.target.value })}
          className={inputCls}
        />
        {errors.issue && <p className={errCls}>{errors.issue}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="rep-mode" className={labelCls}>Preferred option *</label>
          <select
            id="rep-mode"
            value={form.serviceMode}
            onChange={(e) => setForm({ ...form, serviceMode: e.target.value })}
            className={inputCls}
          >
            <option>Visit West Mambalam Workshop</option>
            <option>Enquire for Pickup Availability</option>
            <option>Request Office On-Site Visit</option>
          </select>
        </div>
        <div>
          <label htmlFor="rep-loc" className={labelCls}>Your locality *</label>
          <input
            id="rep-loc"
            type="text"
            placeholder="e.g., Ashok Nagar, Chennai"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className={inputCls}
          />
          {errors.location && <p className={errCls}>{errors.location}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="rep-name" className={labelCls}>Your name *</label>
          <input
            id="rep-name"
            type="text"
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputCls}
          />
          {errors.name && <p className={errCls}>{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="rep-phone" className={labelCls}>Phone number *</label>
          <input
            id="rep-phone"
            type="tel"
            placeholder="10-digit mobile number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={`${inputCls} tabular-nums`}
          />
          {errors.phone && <p className={errCls}>{errors.phone}</p>}
        </div>
      </div>

      <button
        type="submit"
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg btn-sky-primary px-6 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 cursor-pointer"
      >
        <MessageCircle className="w-4 h-4" />
        Prepare Repair Booking for WhatsApp
      </button>
    </form>
  );
}

export function GeneralContactForm({ defaultTopic = 'General IT Enquiry' }: { defaultTopic?: string }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    topic: defaultTopic,
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [readyMessage, setReadyMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = 'Enter your name.';
    if (!isValidPhone(form.phone)) nextErrors.phone = 'Enter a valid 10-digit phone number.';
    if (!form.message.trim()) nextErrors.message = 'Share a short note about your requirement.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setReadyMessage(formatContactEnquiryMessage(form));
  };

  if (readyMessage) {
    return <WhatsAppReadyPanel message={readyMessage} onEdit={() => setReadyMessage(null)} />;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cnt-name" className={labelCls}>Your name *</label>
          <input
            id="cnt-name"
            type="text"
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputCls}
          />
          {errors.name && <p className={errCls}>{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="cnt-phone" className={labelCls}>Phone number *</label>
          <input
            id="cnt-phone"
            type="tel"
            placeholder="10-digit mobile number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={`${inputCls} tabular-nums`}
          />
          {errors.phone && <p className={errCls}>{errors.phone}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="cnt-topic" className={labelCls}>Service topic</label>
        <select
          id="cnt-topic"
          value={form.topic}
          onChange={(e) => setForm({ ...form, topic: e.target.value })}
          className={inputCls}
        >
          <option>General IT Enquiry</option>
          <option>Laptop & Desktop Rental</option>
          <option>Corporate IT Buyback</option>
          <option>RAM & Storage Trading</option>
          <option>Used Computer Sales</option>
          <option>Laptop / MacBook Repair</option>
          <option>Office Networking / AMC</option>
        </select>
      </div>

      <div>
        <label htmlFor="cnt-msg" className={labelCls}>Requirement details *</label>
        <textarea
          id="cnt-msg"
          rows={3}
          placeholder="Tell us what you need, quantity, model, or Chennai locality..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={inputCls}
        />
        {errors.message && <p className={errCls}>{errors.message}</p>}
      </div>

      <button
        type="submit"
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg btn-sky-primary px-6 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 cursor-pointer"
      >
        <MessageCircle className="w-4 h-4" />
        Send Enquiry via WhatsApp
      </button>
    </form>
  );
}
