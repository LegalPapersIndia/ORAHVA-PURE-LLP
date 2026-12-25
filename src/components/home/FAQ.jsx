import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, MessageCircle, HelpCircle } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import Button from "../common/Button";
import { getWhatsAppLink } from "../../config/siteConfig";

const faqs = [
  {
    question: "What are Orahva Pure powders made of?",
    answer:
      "Our powders are made from natural, plant-based ingredients such as neem leaves, moringa leaves, rose petals, orange peel and blue butterfly pea flowers. Each powder is prepared from a single ingredient.",
  },
  {
    question: "Which powders are available?",
    answer:
      "Currently we offer Neem Powder, Moringa Powder, Rose Petal Powder, Orange Peel Powder and Blue Pea Butterfly Flower Powder. You can see the details of each one on the Products page.",
  },
  {
    question: "How do I place an order?",
    answer:
      "Ordering is simple. Tap the Order on WhatsApp button, send us a message with the powder you would like, and we will confirm the details with you personally.",
  },
  {
    question: "How do delivery and payment work?",
    answer:
      "Once you message us on WhatsApp with your requirement and location, we will share the available delivery options, charges and payment details with you directly.",
  },
  {
    question: "How should I store the powders?",
    answer:
      "Keep the powder in a clean, dry, airtight container in a cool place, away from direct sunlight and moisture. Always use a dry spoon to take the powder out.",
  },
  {
    question: "Are there any precautions before using a powder?",
    answer:
      "Every body is different, so we suggest doing a small patch test before applying any powder on your skin. If you have allergies or any health concern, please check with a qualified professional before use.",
  },
];

function FaqItem({ faq, index, isOpen, onToggle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className={`overflow-hidden rounded-2xl border bg-cream-50 transition-all duration-300 ${
        isOpen
          ? "border-gold-400/60 shadow-soft"
          : "border-blush-100 shadow-card hover:border-blush-300"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7"
      >
        <span
          className={`font-heading text-xl font-semibold leading-snug transition-colors duration-300 sm:text-2xl ${
            isOpen ? "text-berry-500" : "text-berry-600"
          }`}
        >
          {faq.question}
        </span>

        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
            isOpen
              ? "rotate-45 border-gold-500 bg-gold-500 text-berry-800"
              : "border-blush-300 text-berry-600"
          }`}
        >
          <Plus size={18} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            <p className="px-5 pb-6 text-sm leading-relaxed text-berry-700/75 sm:px-7 sm:text-base">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section-y relative overflow-hidden bg-blush-50">
      {/* Soft decorative blobs */}
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-blush-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-sage-100/70 blur-3xl" />

      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          {/* Left side */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionTitle
              align="left"
              eyebrow="FAQ"
              title="Questions? We Have Answers"
              subtitle="Everything you may want to know about our powders and how to order them."
            />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-8 rounded-3xl bg-berry-700 p-6 text-cream-100 shadow-soft sm:p-7"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-400/50 text-gold-300">
                <HelpCircle size={22} strokeWidth={1.5} />
              </span>
              <h3 className="mt-4 text-2xl font-semibold !text-cream-50">
                Still have questions?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cream-100/75">
                Can&apos;t find what you are looking for? Message us and we will
                be happy to help.
              </p>
              <Button
                href={getWhatsAppLink("Hi, I have a question about Orahva Pure products.")}
                variant="gold"
                size="md"
                icon={MessageCircle}
                className="mt-5"
              >
                Ask on WhatsApp
              </Button>
            </motion.div>
          </div>

          {/* Right side: accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <FaqItem
                key={faq.question}
                faq={faq}
                index={index}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}