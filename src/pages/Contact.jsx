import PageHeader from "../components/common/PageHeader";
import ContactForm from "../components/contact/ContactForm";
import ContactInfo from "../components/contact/ContactInfo";

export default function Contact() {
  return (
    <>
      <PageHeader
        image="/images/header-contact.png"
        eyebrow="Get in Touch"
        title="Contact Us"
        subtitle="Have a question or want to place an order? We would love to hear from you."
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
        </div>
      </section>
    </>
  );
}