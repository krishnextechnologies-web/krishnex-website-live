import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../config/whatsapp';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | KrishNex Technologies"
        description="The page you requested could not be found. Return to KrishNex Technologies home or contact us on WhatsApp."
      />
      <section className="bg-white w-full max-w-full overflow-x-clip py-20 sm:py-24 lg:py-32">
        <div className="mx-auto w-full max-w-xl px-4 sm:px-6 text-center">
          <p className="font-mono text-sm font-medium text-[#0284C7]">404</p>
          <h1 className="mt-3 font-display text-2xl sm:text-4xl font-bold text-[#0B1F3A]">
            Page not found
          </h1>
          <p className="mt-3 text-[15px] text-[#4A5D7A] leading-relaxed">
            The link you opened may have moved or no longer exists. Head back to explore our IT
            hardware divisions or reach us directly on WhatsApp.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-lg bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#132F55]"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              Back to Home
            </Link>
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-lg border border-[#CFDCEB] px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] hover:border-[#0284C7]"
            >
              <MessageCircle className="w-4 h-4 text-[#0284C7] shrink-0" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
