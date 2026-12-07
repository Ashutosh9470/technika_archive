import {
  BUSINESS_ADDRESS_PLACEHOLDER,
  BUSINESS_EMAIL_PLACEHOLDER,
  BUSINESS_NAME,
  BUSINESS_PHONE,
  BUSINESS_PHONE_LINK,
  BUSINESS_RELATIONSHIP_NOTICE,
  PAN_HOLDER_NAME,
} from "../lib/businessInfo";

function PageFrame({ eyebrow, title, intro, children }) {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-[#16060b] to-black px-5 pb-24 pt-32 text-white sm:px-8">
      <div className="mx-auto max-w-4xl">
        <header className="mb-10">
          <p className="text-xs uppercase tracking-[0.4em] text-red-300">
            {eyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-semibold uppercase tracking-[0.12em] md:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-white/70 md:text-base">
            {intro}
          </p>
        </header>
        <div className="space-y-6">{children}</div>
      </div>
    </main>
  );
}

function InfoSection({ title, children }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-white/70">
        {children}
      </div>
    </section>
  );
}

function ApprovalNotice({ children }) {
  return (
    <aside className="rounded-2xl border border-amber-300/30 bg-amber-300/10 p-5 text-sm leading-relaxed text-amber-100">
      <h2 className="font-semibold">Information requiring confirmation</h2>
      <p className="mt-2">{children}</p>
    </aside>
  );
}

function ContactDetails({ includePanHolder = false }) {
  return (
    <dl className="grid gap-4 text-sm sm:grid-cols-2">
      <div>
        <dt className="text-white/50">Business name</dt>
        <dd className="mt-1 font-medium text-white">{BUSINESS_NAME}</dd>
      </div>
      {includePanHolder && (
        <div>
          <dt className="text-white/50">PAN holder name (merchant KYC)</dt>
          <dd className="mt-1 font-medium text-white">{PAN_HOLDER_NAME}</dd>
        </div>
      )}
      <div>
        <dt className="text-white/50">Business contact number</dt>
        <dd className="mt-1">
          <a
            href={BUSINESS_PHONE_LINK}
            className="font-medium text-red-200 underline decoration-white/25 underline-offset-4 hover:text-white"
          >
            {BUSINESS_PHONE}
          </a>
        </dd>
      </div>
      <div>
        <dt className="text-white/50">Official business email</dt>
        <dd className="mt-1 font-medium text-white">
          {BUSINESS_EMAIL_PLACEHOLDER}
        </dd>
      </div>
      <div>
        <dt className="text-white/50">Registered business address</dt>
        <dd className="mt-1 font-medium text-white">
          {BUSINESS_ADDRESS_PLACEHOLDER}
        </dd>
      </div>
    </dl>
  );
}

export function AboutUs() {
  return (
    <PageFrame
      eyebrow="Business information"
      title="About Us"
      intro={`${BUSINESS_NAME} is the business name provided for merchant verification. This page distinguishes that business identity from the event information presented on this website.`}
    >
      <InfoSection title="What this website presents">
        <p>
          The project describes Technika as the annual technical festival of
          Birla Institute of Technology, Patna (BIT Patna). Its pages provide
          information about technical, cultural, esports, art and craft, and
          photography-related events, including event descriptions, rules, and
          entry-fee listings.
        </p>
        <p>
          The website therefore represents event information for Technika; it
          does not document Innovadores&apos; own products or services beyond
          the business name supplied for this request.
        </p>
      </InfoSection>

      <ApprovalNotice>{BUSINESS_RELATIONSHIP_NOTICE} Confirm the legal
        operator and written authorization before using this website to collect
        fees or represent Innovadores as the merchant for any Technika or BIT
        Patna activity.
      </ApprovalNotice>

      <InfoSection title="Business contact details">
        <ContactDetails includePanHolder />
      </InfoSection>
    </PageFrame>
  );
}

export function ContactUs() {
  return (
    <PageFrame
      eyebrow="Customer support"
      title="Contact Us"
      intro={`Contact ${BUSINESS_NAME} using the details below. Support hours and response times have not been provided, so no service-level or response-time commitment is stated.`}
    >
      <InfoSection title="Business and support contacts">
        <ContactDetails includePanHolder />
        <p>
          For event-information questions, identify the event and your query
          when you call. Do not share card numbers, security codes, passwords,
          or other payment credentials by phone.
        </p>
      </InfoSection>
      <ApprovalNotice>
        {BUSINESS_RELATIONSHIP_NOTICE} The email and registered address remain
        placeholders until verified details are supplied. The BIT Patna campus
        location shown elsewhere on this site is not presented as
        Innovadores&apos; registered address.
      </ApprovalNotice>
    </PageFrame>
  );
}

export function PrivacyPolicy() {
  return (
    <PageFrame
      eyebrow="Privacy"
      title="Privacy Policy"
      intro={`This draft describes data practices visible in the current website project. Confirm the operator, vendors, retention periods, and contact process before adopting it as Innovadores' final policy.`}
    >
      <InfoSection title="Information collected and use">
        <p>
          The site is configured to send page-view paths to Google Analytics
          when a visitor opens a page. This supports website-usage measurement.
          Google may process information and use cookies or similar
          technologies under its own privacy terms.
        </p>
        <p>
          The routed website code contains no customer-registration form,
          customer database, or payment form. The code does not document
          collection of registration details through this website.
        </p>
      </InfoSection>

      <InfoSection title="Storage and protection">
        <p>
          This project does not define storage, retention, or security
          procedures for customer-submitted information. Do not submit payment
          credentials through this website. The hosting provider&apos;s log
          practices and any separate event-registration systems must be
          confirmed by the operator.
        </p>
      </InfoSection>

      <InfoSection title="Third-party services and payments">
        <p>
          Google Analytics is configured for page views. The site also loads
          third-party resources such as web fonts, maps, and event images.
          Those providers may receive technical request information when their
          resources load; their own policies apply.
        </p>
        <p>
          No payment processor or payment checkout is present in the current
          routed application. If a separate payment or registration service is
          used, identify its operator, data shared, purpose, and privacy terms
          here before directing customers to it.
        </p>
      </InfoSection>

      <InfoSection title="Your privacy choices">
        <p>
          You may request access to, correction of, or deletion of personal
          information handled by the business, withdraw consent where
          processing relies on consent, or raise a privacy concern. Contact the
          business using the phone number below. A verified privacy email and
          the process for handling such requests still need to be provided.
        </p>
        <ContactDetails />
      </InfoSection>
    </PageFrame>
  );
}

export function TermsAndConditions() {
  return (
    <PageFrame
      eyebrow="Website terms"
      title="Terms & Conditions"
      intro="These draft terms describe the current information website. They are not a confirmation that Innovadores is authorized to operate or collect money for Technika or BIT Patna."
    >
      <InfoSection title="Website use and event information">
        <p>
          You may use this website to view event descriptions, rules, and
          related information. Do not misuse the website, interfere with its
          operation, or submit unlawful or misleading information.
        </p>
        <p>
          Event details and entry fees shown on the site describe event
          participation, not a completed purchase. Confirm availability,
          current terms, and the authorized organizer before making any
          commitment.
        </p>
      </InfoSection>

      <InfoSection title="Products, services, and payments">
        <p>
          The project presents event information and participation listings;
          it does not contain a payment checkout or payment processor. No
          payment is collected through the current website. If a payment
          facility is added, the merchant identity, event or service being
          purchased, amount, and authorized payment recipient must be shown
          before payment.
        </p>
      </InfoSection>

      <InfoSection title="Cancellations and refunds">
        <p>
          The project contains no approved cancellation, refund-eligibility,
          or refund-timing rules. Refer to the Refund &amp; Cancellation Policy
          page for the items awaiting business approval. Do not rely on an
          unstated refund promise.
        </p>
      </InfoSection>

      <InfoSection title="Liability and disputes">
        <p>
          This site is provided for event information. No warranty or
          liability allocation has been approved for publication. The
          governing law, dispute-resolution process, and competent forum have
          not been supplied and must be confirmed by the business and its legal
          adviser before these terms are treated as final.
        </p>
      </InfoSection>

      <InfoSection title="Contact">
        <ContactDetails />
      </InfoSection>
    </PageFrame>
  );
}

export function RefundPolicy() {
  return (
    <PageFrame
      eyebrow="Payments and cancellations"
      title="Refund & Cancellation Policy"
      intro="This page makes unresolved refund decisions explicit. It is not a promise of eligibility, a processing deadline, or a declaration that any fee is non-refundable."
    >
      <InfoSection title="Refund eligibility">
        <p>
          Refund eligibility has not been supplied or approved. No
          event-specific refund conditions are documented in the website
          project. The business must define which, if any, paid registrations
          qualify before accepting payments.
        </p>
      </InfoSection>

      <InfoSection title="How to ask about cancelling">
        <p>
          For a cancellation or refund enquiry, call the business contact
          number below and identify the event and the registration or payment
          reference, if one exists. Do not share card numbers, security codes,
          passwords, or one-time passcodes. This enquiry route and any
          cancellation procedure must be confirmed by the business before
          payments are accepted.
        </p>
      </InfoSection>

      <InfoSection title="Processing time and non-refundable transactions">
        <p>
          No refund processing timeline has been verified, so no number of
          business days is promised. No fee or transaction category has been
          confirmed as non-refundable; do not treat any listed fee as
          automatically refundable or non-refundable until the organizer
          approves the applicable rule.
        </p>
      </InfoSection>

      <ApprovalNotice>
        The current website has no checkout or payment processor. Before
        collecting money, approve refund eligibility, cancellation steps,
        refund timelines, non-refundable categories (if any), and the
        authorized merchant/organizer identity.
      </ApprovalNotice>

      <InfoSection title="Refund contact">
        <ContactDetails />
      </InfoSection>
    </PageFrame>
  );
}
