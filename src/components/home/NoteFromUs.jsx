import { motion } from "framer-motion";
import { Leaf, MessageCircle, Quote, Heart, Hourglass, HeartHandshake } from "lucide-react";
import Button from "../common/Button";
import { getWhatsAppLink } from "../../config/siteConfig";

const promises = [
  {
    icon: Heart,
    title: "Made with care",
    text: "Every batch is handled with attention, never rushed.",
  },
  {
    icon: Hourglass,
    title: "Built with patience",
    text: "Slow, honest work, because shortcuts always show.",
  },
  {
    icon: HeartHandshake,
    title: "Answered personally",
    text: "Real people reply to every message you send.",
  },
];

export default function NoteFromUs() {
  return (
    <section className="section-y relative overflow-hidden bg-cream-100">
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-blush-100/80 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-sage-100/70 blur-3xl" />

      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="grid overflow-hidden rounded-[2rem] border border-blush-200 bg-cream-50 shadow-soft lg:grid-cols-[0.9fr_1.1fr]"
        >
          {/* Left: dark statement panel */}
          <div className="relative isolate flex flex-col justify-between overflow-hidden bg-berry-700 p-8 text-cream-100 sm:p-12">
            {/* Decorative layers */}
            <motion.span
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full border border-dashed border-gold-400/25"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 -z-10 h-44 w-44 rounded-full border border-gold-400/20"
            />
            <Leaf
              aria-hidden="true"
              strokeWidth={0.6}
              className="pointer-events-none absolute -bottom-16 -left-12 -z-10 h-72 w-72 rotate-[25deg] text-gold-400/10"
            />
            <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-48 w-80 -translate-x-1/2 rounded-full bg-berry-500/40 blur-3xl" />

            <div>
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-400/50 text-gold-300">
                <Quote size={22} strokeWidth={1.5} />
              </span>

              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
                A Note From Us
              </p>

              <h2 className="mt-4 text-4xl font-semibold leading-[1.1] !text-cream-50 sm:text-5xl">
                Behind every pouch,{" "}
                <span className="italic text-gold-300">a person who cares.</span>
              </h2>

              <span className="mt-6 block h-px w-16 bg-gradient-to-r from-gold-400 to-transparent" />
            </div>

            {/* Signature */}
            <div className="mt-10">
              <p className="text-sm text-cream-100/65">With gratitude,</p>
              <p className="mt-1 font-heading text-3xl font-semibold italic text-gold-300 sm:text-4xl">
                Team Orahva Pure
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.25em] text-cream-100/50">
                Kolkata, West Bengal
              </p>
            </div>
          </div>

          {/* Right: the note */}
          <div className="p-8 sm:p-12">
            <p className="font-heading text-3xl italic text-berry-600 sm:text-4xl">
              Dear friend,
            </p>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-berry-700/80 sm:text-[17px]">
              <p>
                Thank you for stopping by. We are a small team in Kolkata, building
                Orahva Pure with a lot of heart.
              </p>
              <p>
                Choosing what goes on your skin or into your day should never feel
                confusing. That is why every powder is a single ingredient, and we
                always tell you exactly what it is.
              </p>
              <p>
                Getting here has taken patience, long days and many small lessons.
                We are still learning, and we never take an order lightly.
              </p>
            </div>

            {/* Promises */}
            <ul className="mt-8 divide-y divide-blush-200 border-y border-blush-200">
              {promises.map(({ icon: Icon, title, text }, index) => (
                <motion.li
                  key={title}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.12 }}
                  className="group flex items-center gap-4 py-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-400/50 text-berry-600 transition-all duration-500 group-hover:bg-berry-600 group-hover:text-gold-300">
                    <Icon size={18} strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="font-heading text-xl font-semibold text-berry-600">
                      {title}
                    </p>
                    <p className="text-sm text-berry-700/70">{text}</p>
                  </div>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button
                href={getWhatsAppLink("Hi, I read your note and would like to say hello.")}
                variant="primary"
                size="lg"
                icon={MessageCircle}
              >
                Say Hello on WhatsApp
              </Button>
              <p className="text-xs text-berry-700/60">We read every message ourselves.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}