import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { EnquiryCartProvider } from './context/EnquiryCartContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { EnquiryBagDrawer } from './components/EnquiryBagDrawer';
import { HomePage } from './pages/HomePage';

const DivisionLandingPage = lazy(() =>
  import('./pages/DivisionLandingPage').then((m) => ({ default: m.DivisionLandingPage }))
);
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.TermsPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteFallback() {
  return <div className="min-h-[60vh] w-full bg-white" aria-hidden="true" />;
}

function ScrollToTopOnNavigate() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-white text-[#172B4D]">
      <ScrollToTopOnNavigate />
      <Header onOpenSearch={() => setSearchOpen(true)} />

      <main className="flex-1 w-full max-w-full min-w-0">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />

            {/* 6 Major Business Divisions */}
            <Route path="/rentals" element={<DivisionLandingPage divisionId="rentals" />} />
            <Route
              path="/corporate-buyback"
              element={<DivisionLandingPage divisionId="corporate-buyback" />}
            />
            <Route path="/ram-storage" element={<DivisionLandingPage divisionId="ram-storage" />} />
            <Route
              path="/used-computers"
              element={<DivisionLandingPage divisionId="used-computers" />}
            />
            <Route path="/repairs" element={<DivisionLandingPage divisionId="repairs" />} />
            <Route path="/networking" element={<DivisionLandingPage divisionId="networking" />} />

            {/* All 46 Dedicated SEO Service Pages */}
            <Route path="/services/:slug" element={<ServiceDetailPage />} />

            {/* Catalogue, Company & Legal Pages */}
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />

            {/* Custom 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <FloatingActions />
      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <EnquiryBagDrawer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <EnquiryCartProvider>
        <AppShell />
      </EnquiryCartProvider>
    </BrowserRouter>
  );
}
