import { motion } from "framer-motion";
import { Leaf, MessageCircle, Package } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import Button from "../common/Button";
import { getWhatsAppLink } from "../../config/siteConfig";

const steps = [
  {
    icon: Leaf,
    title: "Choose Your Powder",
    text: "Browse our collection and pick the botanical powder you love.",
  },
  {
    icon: MessageCircle,
    title: "Message Us on WhatsApp",
    text: "Tap the order button and send us a quick message with what you need.",
  },
  {
    icon: Package,
    title: "Confirm & Receive",
    text: "We confirm the details with you personally and arrange your order.",
  },
];

export default function HowToOrder() {
  return (
    <section className="section-y relative overflow-hidden bg-cream-100">
      {/* Soft decorative blobs */}
      <div className="pointer-events-none absolute -left-20 top-16 h-72 w-72 rounded-full bg-blush-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-sage-100/60 blur-3xl" />

      <div className="container-x relative">
        <SectionTitle
          eyebrow="How to Order"
          title="Ordering Made Simple"
          subtitle="No sign-ups, no carts. Just three easy steps and a friendly chat on WhatsApp."
        />

        <div className="relative mt-16">
          {/* Connecting line (desktop only) */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3, ease: "easeInOut" }}
            style={{ originX: 0 }}
            className="absolute left-[16.66%] right-[16.66%] top-10 hidden h-px border-t-2 border-dashed border-gold-400/60 lg:block"
          />

          <div className="grid gap-12 lg:grid-cols-3 lg:gap-8">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: index * 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex flex-col items-center text-center"
              >
                {/* Number circle */}
                <div className="relative">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full border border-gold-400/60 bg-cream-50 text-berry-600 shadow-card transition-all duration-500 group-hover:scale-110 group-hover:border-gold-500 group-hover:bg-berry-600 group-hover:text-gold-300 group-hover:shadow-soft">
                    <Icon size={30} strokeWidth={1.4} />
                  </span>
                  <span className="absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-gold-400 to-gold-500 font-heading text-base font-semibold text-berry-800 shadow-card">
                    {index + 1}
                  </span>
                </div>

                <h3 className="mt-7 text-2xl font-semibold">{title}</h3>

                <span className="my-3 block h-px w-10 bg-gold-400 transition-all duration-500 group-hover:w-20" />

                <p className="max-w-xs text-sm leading-relaxed text-berry-700/75 sm:text-base">
                  {text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 text-center"
        >
          <Button
            href={getWhatsAppLink()}
            variant="primary"
            size="lg"
            icon={MessageCircle}
          >
            Start Your Order
          </Button>
        </motion.div>
      </div>
    </section>
  );
}