import { MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { useEnquiryCart } from '../context/EnquiryCartContext';
import { buildWhatsAppUrl, formatEnquiryListMessage } from '../config/whatsapp';

export function EnquiryBagDrawer() {
  const { entries, isDrawerOpen, closeDrawer, updateQty, removeItem, clearCart } = useEnquiryCart();

  if (!isDrawerOpen) return null;

  const waMessage = formatEnquiryListMessage(
    entries.map((e) => ({
      name: e.item.name,
      category: e.item.category,
      qty: e.qty,
      skuGroup: e.item.skuGroup,
    }))
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B1F3A]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Hardware enquiry list"
      onClick={closeDrawer}
    >
      <div
        className="flex h-full w-full max-w-full sm:max-w-md min-w-0 flex-col bg-white shadow-2xl border-l border-[#DDE7F2] overflow-x-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-[#DDE7F2]">
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold text-[#0B1F3A]">Enquiry List</h2>
            <p className="text-xs text-[#4A5D7A]">Bundle multiple items for one WhatsApp quote</p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close enquiry list"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#4A5D7A] hover:bg-[#F0F9FF] hover:text-[#0B1F3A] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 sm:px-6 py-4">
          {entries.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-sm font-medium text-[#0B1F3A]">Your enquiry list is empty</p>
              <p className="mt-1.5 text-sm text-[#4A5D7A]">
                Add laptops, desktops, RAM, or storage categories from the product catalogue to
                request a combined quote on WhatsApp.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#DDE7F2]">
              {entries.map(({ item, qty }) => (
                <li key={item.id} className="py-4 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-3 min-w-0">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#4A5D7A]">{item.category}</p>
                      <h3 className="font-display text-sm font-semibold text-[#0B1F3A] mt-0.5 break-words">
                        {item.name}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[#4A5D7A] hover:text-red-600 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#DDE7F2] rounded-lg">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, qty - 1)}
                        aria-label="Decrease quantity"
                        className="px-2.5 py-1.5 text-[#0B1F3A] hover:bg-[#F0F9FF] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-sm font-medium tabular-nums text-[#0B1F3A]">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, qty + 1)}
                        aria-label="Increase quantity"
                        className="px-2.5 py-1.5 text-[#0B1F3A] hover:bg-[#F0F9FF] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-xs text-[#4A5D7A]">Quote on WhatsApp</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {entries.length > 0 && (
          <div className="px-4 sm:px-6 py-5 border-t border-[#DDE7F2] bg-[#F0F9FF]/60 space-y-3">
            <p className="text-xs text-[#4A5D7A]">
              Submitting opens WhatsApp with your itemized list. No payment is processed on this
              website.
            </p>
            <a
              href={buildWhatsAppUrl(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-lg btn-whatsapp px-4 py-3 text-sm font-bold text-white transition-all text-center"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              Send Enquiry List on WhatsApp
            </a>
            <button
              type="button"
              onClick={clearCart}
              className="w-full py-2 text-xs font-medium text-[#4A5D7A] hover:text-[#0B1F3A] cursor-pointer"
            >
              Clear list
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
