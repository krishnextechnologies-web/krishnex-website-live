import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { COMPANY } from '../config/company';

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title={`Privacy Policy | ${COMPANY.name}`}
        description={`Privacy policy describing how ${COMPANY.name} handles enquiry information shared via this website and WhatsApp.`}
        canonicalPath="/privacy-policy"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Privacy Policy', path: '/privacy-policy' },
          ]),
        ]}
      />
      <section className="bg-white w-full max-w-full overflow-x-clip py-12 sm:py-14 lg:py-20">
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#0B1F3A]">
            Privacy Policy
          </h1>
          <div className="space-y-6 text-[15px] leading-relaxed text-[#4A5D7A] break-words">
            <p>
              This website for {COMPANY.name} ({COMPANY.addressSingleLine}) is designed primarily
              as an informational catalogue and enquiry gateway. Forms on this website format your
              entered details locally in your browser so you can initiate a direct conversation with
              us on WhatsApp.
            </p>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B1F3A] mb-2">
                1. Information You Choose to Share
              </h2>
              <p>
                We do not silently submit form inputs to third-party marketing databases. When you
                click &ldquo;Open in WhatsApp&rdquo;, the message you review—such as your name,
                phone number, Chennai locality, hardware requirements, or repair symptoms—is sent by
                you via WhatsApp under WhatsApp&apos;s own privacy policy.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B1F3A] mb-2">
                2. Browser Storage
              </h2>
              <p>
                Your optional multi-item Enquiry List is stored locally in your browser&apos;s{' '}
                <code className="font-mono text-xs">localStorage</code> solely to preserve selected
                categories between pages until you clear it.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B1F3A] mb-2">
                3. Embedded Third-Party Services
              </h2>
              <p>
                Our Contact page and footer include an embedded Google Maps view showing our West
                Mambalam address, and links open WhatsApp directly. Interactions with those services
                are governed by Google and Meta/WhatsApp policies respectively.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B1F3A] mb-2">
                4. Contact Regarding Privacy
              </h2>
              <p>
                For any questions about this policy, contact us at {COMPANY.phoneDisplay} or visit{' '}
                {COMPANY.addressSingleLine}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <SeoHead
        title={`Terms & Conditions | ${COMPANY.name}`}
        description={`Terms and conditions governing hardware enquiries, rentals, buybacks, repairs, and services from ${COMPANY.name}, Chennai.`}
        canonicalPath="/terms-and-conditions"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Terms & Conditions', path: '/terms-and-conditions' },
          ]),
        ]}
      />
      <section className="bg-white w-full max-w-full overflow-x-clip py-12 sm:py-14 lg:py-20">
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Terms & Conditions' }]} />
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#0B1F3A]">
            Terms &amp; Conditions
          </h1>
          <div className="space-y-6 text-[15px] leading-relaxed text-[#4A5D7A] break-words">
            <p>
              By browsing or submitting enquiries through the {COMPANY.name} website, you
              acknowledge the following general service terms.
            </p>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B1F3A] mb-2">
                1. Availability, Quotes &amp; Orders
              </h2>
              <p>
                This website does not process online payments or guarantee live stock counts. All
                product availability, rental configurations, RAM/storage prices, buyback offers, and
                applicable warranty terms are confirmed individually via direct quotation before any
                transaction takes place.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B1F3A] mb-2">
                2. Rentals &amp; Corporate Buyback
              </h2>
              <p>
                Rental handovers require agreed duration, commercial terms, and applicable
                verification. Corporate IT buyback quotations remain preliminary until physical
                inspection verifies model specifications, condition, and release of corporate MDM
                or activation locks where applicable.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B1F3A] mb-2">
                3. Repairs &amp; Data Responsibility
              </h2>
              <p>
                Customers are advised to maintain independent backups of personal or business data
                prior to submitting devices for hardware diagnostics, SSD upgrades, or OS
                installation. Licensed software setups require valid customer-owned or OEM keys.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B1F3A] mb-2">
                4. Service Locations
              </h2>
              <p>
                On-site visits, rental deliveries, and buyback pickups across Chennai depend on
                service type, volume, distance from West Mambalam, and scheduling availability.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
