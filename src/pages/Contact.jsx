import { motion } from "framer-motion";
import PageHeader from "../components/common/PageHeader";
import ContactForm from "../components/contact/ContactForm";
import ContactInfo from "../components/contact/ContactInfo";
import { siteConfig } from "../config/siteConfig";

export default function Contact() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    siteConfig.address
  )}&output=embed`;

  return (
    <>
      <PageHeader
  image="/images/header-contact.png"
  eyebrow="Get in Touch"
  title="Contact Us"
      />

      <section className="section-y relative overflow-hidden bg-cream-100">
        <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-blush-100/70 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-sage-100/60 blur-3xl" />

        <div className="container-x relative">
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-10">
            {/* Contact details */}
            <div className="rounded-3xl bg-berry-700 p-6 shadow-soft sm:p-8">
              <h2 className="text-3xl font-semibold !text-cream-50 sm:text-4xl">
                Contact Details
              </h2>
              <p className="mt-2 mb-7 text-sm leading-relaxed text-cream-100/70">
                Reach out in whichever way is easiest for you.
              </p>
              <ContactInfo />
            </div>

            {/* Form */}
            <ContactForm />
          </div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8 }}
            className="relative mt-10 overflow-hidden rounded-3xl border border-blush-200 shadow-soft"
          >
            <iframe
              title="Orahva Pure location map"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full border-0 sm:h-96"
            />
          </motion.div>
        </div>
      </section>
    </>
  );
}