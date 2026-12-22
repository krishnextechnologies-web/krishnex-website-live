import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../config/whatsapp';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="fixed bottom-4 right-3.5 sm:bottom-5 sm:right-5 z-40 flex max-w-[calc(100vw-1.5rem)] flex-col items-end gap-2.5">
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#050E1D] border border-slate-200 shadow-lg transition-colors duration-150 hover:bg-[#050E1D] hover:text-white cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <a
        href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with KrishNex Technologies"
        className="inline-flex h-11 w-11 sm:h-12 sm:w-auto items-center justify-center gap-2 rounded-full btn-whatsapp px-0 sm:px-5 text-sm font-semibold text-white hover:-translate-y-0.5"
      >
        <MessageCircle className="w-5 h-5 sm:w-4 sm:h-4 shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp Enquiry</span>
      </a>
    </div>
  );
}
