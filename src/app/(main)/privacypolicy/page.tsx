import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Fuvii",
  description:
    "Learn how Fuvii collects, uses, and protects your personal information. Our Privacy Policy explains your rights and how we ensure data security.",
  keywords: [
    "privacy policy",
    "data protection",
    "personal information",
    "Fuvii privacy",
    "restaurant software privacy",
    "cookies policy",
    "user data security",
    "GDPR",
    "data retention",
    "customer rights",
  ],
  openGraph: {
    title: "Privacy Policy | Fuvii",
    description:
      "Understand how Fuvii handles your personal information, protects data, and ensures compliance with privacy laws.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Fuvii",
    description:
      "Fuvii values your privacy. Read our Privacy Policy to learn how we collect, use, and protect your data while you use our platform.",
  },
};

export default function PrivacyPolicy() {
  return (
    <div className="w-[90%] mx-auto">
      <h2 className="text-xl font-bold">Privacy Policy</h2>
      <div className="mt-5 text-sm flex flex-col gap-5">
        <p className="font-medium">Effective date: April 19, 2025</p>
        <p>
          Edlar Business Service Private Limited (“Fuvii,” “we,” “us,” or “our”)
          values your privacy. This Privacy Policy describes how we collect,
          use, and protect your personal information when you use our website
          www.fuvii.com, mobile applications, or services (together, the
          “Platform”).
        </p>
        <p>
          By using our Platform, you consent to the practices described in this
          Privacy Policy.
        </p>
        <div>
          <h3 className="text-base font-bold">1. Information We Collect</h3>
          <p>We may collect the following types of information:</p>

          <h4 className="text-sm font-bold mt-3">a. Information You Provide</h4>
          <p>
            1. Name, email address, phone number, restaurant/business details.
            <br />
            2. Payment and billing details when subscribing to our services.
            <br />
            3. Feedback, reviews, or other content you submit.
          </p>

          <h4 className="text-sm font-bold mt-3">
            b. Information Collected Automatically
          </h4>
          <p>
            1. Log data (IP address, browser type, device type, access times).
            <br />
            2. Cookies or similar technologies to improve user experience.
            <br />
            3. Usage information about how you interact with our Platform.
          </p>

          <h4 className="text-sm font-bold mt-3">
            c. Information from Third Parties
          </h4>
          <p>
            1. Business listing data (e.g., from Google Business Profile, Maps,
            or partner APIs, with your authorization).
            <br />
            2. Publicly available business information used to generate
            SEO/restaurant pages.
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold">
            2. How We Use Your Information
          </h3>
          <p>We use your information to:</p>
          <p>
            a. Provide, improve, and personalize our services.
            <br />
            b. Create and manage your account.
            <br />
            c. Communicate with you (service updates, marketing offers,
            support).
            <br />
            d. Process payments and billing.
            <br />
            e. Detect and prevent fraud or misuse.
            <br />
            f. Comply with legal obligations.
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold">3. Sharing of Information</h3>
          <p>
            We do <strong>not</strong> sell your personal data. We may share
            information only with:
          </p>
          <p>
            a. <strong>Service providers</strong> (hosting, payment gateways,
            analytics, customer support).
            <br />
            b. <strong>Business partners</strong> (e.g., Google for GBP
            integrations, Maps API, email/SMS providers).
            <br />
            c. <strong>Legal authorities</strong> if required by law,
            regulation, or court order.
            <br />
            d. <strong>In case of merger or acquisition</strong>, your data may
            transfer to the new entity.
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold">4. Data Security</h3>
          <p>
            We use reasonable technical and organizational measures to protect
            your personal data. However, no method of transmission over the
            Internet or electronic storage is 100% secure. You use our Platform
            at your own risk.
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold">5. Data Retention</h3>
          <p>
            a. We retain your information for as long as necessary to provide
            services and comply with legal obligations.
            <br />
            b. If you close your account, we may still retain limited data for
            compliance and dispute resolution.
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold">6. Your Rights</h3>
          <p>Depending on applicable law, you may have the right to:</p>
          <p>
            a. Access, update, or correct your personal data.
            <br />
            b. Request deletion of your data (subject to legal obligations).
            <br />
            c. Opt out of marketing emails or SMS by clicking “unsubscribe” or
            contacting us.
            <br />
            d. Withdraw consent for specific data use (where applicable).
          </p>
          <p>
            For requests, contact us at <strong>syed@fuvii.com.</strong>
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold">7. Cookies & Tracking</h3>
          <p>
            We use cookies and similar technologies for functionality,
            analytics, and advertising. You can control cookies through your
            browser settings, but disabling them may affect Platform
            performance.
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold">8. Children&apos;s Privacy</h3>
          <p>
            Our Platform is not directed to individuals under 18 years of age.
            We do not knowingly collect data from children. If we learn that a
            child has provided us with data, we will delete it.
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold">9. International Transfers</h3>
          <p>
            Although Fuvii is based in India, some of our service providers may
            process data outside India (e.g., U.S., EU). By using our Platform,
            you consent to such transfers, which will be protected with
            appropriate safeguards.
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold">10. Changes to Privacy Policy</h3>
          <p>
            We may update this Privacy Policy from time to time. Changes will be
            posted on our Website with a revised effective date. Continued use
            after changes means you accept the updated Privacy Policy.
          </p>
        </div>

        <div>
          <h3 className="text-base font-bold">11. Contact Us</h3>
          <p>
            Edlar Business Service Private Limited
            <br />
            34, Marutham Street, Fathima Nagar,
            <br />
            Valasaravakkam, Chennai - 600087, India
            <br />
            Email: <strong>syed@fuvii.com</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
