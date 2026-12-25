import { Link } from "react-router-dom";
import PageHeader from "../components/common/PageHeader";
import { siteConfig } from "../config/siteConfig";

const sections = [
  {
    title: "1. Information We Collect",
    content: [
      "When you contact us through our website, we may collect the details you choose to share, such as your name, mobile number, the product you are interested in and your message.",
      "Our website does not have user accounts, an online cart or an online payment system.",
    ],
  },
  {
    title: "2. How Your Information Reaches Us",
    content: [
      "Our contact form does not store your details on our website. When you submit the form, your message is prepared in WhatsApp so you can send it to us directly. Orders and enquiries are handled through WhatsApp, phone or email.",
    ],
  },
  {
    title: "3. How We Use Your Information",
    content: [
      "We use the information you share only to respond to your enquiries, take and confirm orders, arrange delivery and provide customer support.",
    ],
  },
  {
    title: "4. Sharing of Information",
    content: [
      "We do not sell or rent your personal information. We may share it only with delivery or logistics partners when needed to fulfil your order, or when required by law.",
    ],
  },
  {
    title: "5. Third-Party Services",
    content: [
      "Our website uses third-party services such as WhatsApp (for communication) and Google Fonts (for typography). These services have their own privacy policies and may collect technical data such as your IP address when you use them.",
      "Our social media links open external platforms (Instagram and Facebook) that are governed by their own policies.",
    ],
  },
  {
    title: "6. Cookies",
    content: [
      "Our website does not use cookies for tracking or advertising. Third-party services embedded on our pages may use their own cookies.",
    ],
  },
  {
    title: "7. Data Security",
    content: [
      "We take reasonable care to protect the information shared with us. However, no method of transmission over the internet is completely secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    title: "8. Your Choices",
    content: [
      "You may contact us at any time to ask what information of yours we hold, to correct it or to request its deletion. We will respond as soon as reasonably possible.",
    ],
  },
  {
    title: "9. Changes to This Policy",
    content: [
      "We may update this Privacy Policy from time to time. The latest version will always be available on this page with the updated date.",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="How Orahva Pure handles the information you share with us."
      />

      <section className="section-y bg-cream-100">
        <div className="container-x">
          <div className="mx-auto max-w-3xl rounded-3xl border border-blush-100 bg-cream-50 p-6 shadow-card sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-600">
              Last updated: December 2026
            </p>

            <p className="mt-5 text-base leading-relaxed text-berry-700/80">
              {siteConfig.legalName} (&ldquo;Orahva Pure&rdquo;, &ldquo;we&rdquo;,
              &ldquo;us&rdquo;) respects your privacy. This policy explains what
              information we collect when you visit our website, how we use it and
              the choices you have.
            </p>

            <div className="mt-8 space-y-8">
              {sections.map((section) => (
                <div key={section.title}>
                  <h2 className="text-2xl font-semibold sm:text-3xl">{section.title}</h2>
                  <span className="my-3 block h-px w-10 bg-gold-400" />
                  <div className="space-y-3 text-sm leading-relaxed text-berry-700/80 sm:text-base">
                    {section.content.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              ))}

              {/* Contact */}
              <div className="rounded-2xl bg-blush-50 p-6">
                <h2 className="text-2xl font-semibold sm:text-3xl">10. Contact Us</h2>
                <span className="my-3 block h-px w-10 bg-gold-400" />
                <p className="text-sm leading-relaxed text-berry-700/80 sm:text-base">
                  If you have any questions about this Privacy Policy, please
                  contact us:
                </p>
                <ul className="mt-3 space-y-1.5 text-sm text-berry-700/85 sm:text-base">
                  <li>
                    <span className="font-semibold text-berry-600">Email: </span>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="underline-offset-4 hover:text-gold-500 hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                  </li>
                  <li>
                    <span className="font-semibold text-berry-600">Phone / WhatsApp: </span>
                    {siteConfig.phoneDisplay}
                  </li>
                  {siteConfig.partnerPhone && (
                    <li>
                      <span className="font-semibold text-berry-600">Alternate Number: </span>
                      {siteConfig.partnerPhoneDisplay}
                    </li>
                  )}
                  <li>
                    <span className="font-semibold text-berry-600">Location: </span>
                    {siteConfig.address}
                  </li>
                </ul>
                <Link
                  to="/contact"
                  className="mt-4 inline-block text-sm font-medium text-berry-600 underline-offset-4 hover:text-gold-500 hover:underline"
                >
                  Go to Contact page
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}