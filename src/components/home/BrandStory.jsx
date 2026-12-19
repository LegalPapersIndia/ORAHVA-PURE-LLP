import { useState } from "react";
import { motion } from "framer-motion";
import { Leaf, Sparkles, Flower2 } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import Button from "../common/Button";

const values = [
  {
    icon: Leaf,
    title: "Purity",
    text: "Single-ingredient powders with no added colours or fillers.",
  },
  {
    icon: Sparkles,
    title: "Simplicity",
    text: "Honest, minimal products that fit easily into your daily rituals.",
  },
  {
    icon: Flower2,
    title: "Mindful Living",
    text: "Made with care, to help you slow down and reconnect with nature.",
  },
];

export default function BrandStory() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="section-y relative overflow-hidden bg-blush-50">
      {/* Soft decorative blobs */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-blush-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-sage-100/70 blur-3xl" />

      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            {/* Gold offset frame */}
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full rounded-b-[2rem] border border-gold-400/70 sm:translate-x-5 sm:translate-y-5" />

            {/* Image */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] bg-blush-100 shadow-soft">
              {!imageFailed ? (
                <img
                  src="/images/story1.png"
                  alt="Hands holding a bowl of natural botanical powder"
                  loading="lazy"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sage-500/50">
                  <Leaf size={80} strokeWidth={1} />
                </div>
              )}
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="absolute -bottom-6 left-2 flex items-center gap-3 rounded-2xl border border-blush-100 bg-cream-50 px-5 py-4 shadow-soft sm:-left-6"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-berry-600 text-gold-300">
                <Leaf size={22} strokeWidth={1.5} />
              </span>
              <div>
                <p className="font-heading text-2xl font-semibold leading-none text-berry-600">
                  5 Powders
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-berry-700/70">
                  Pure &amp; Botanical
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Content side */}
          <div className="pt-6 lg:pt-0">
            <SectionTitle
              align="left"
              eyebrow="Our Story"
              title="Rooted in Nature, Made with Care"
            />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-6 space-y-4 text-base leading-relaxed text-berry-700/80 sm:text-lg"
            >
              <p>
                Orahva Pure is a natural wellness brand that celebrates the beauty
                of nature through premium botanical powders. Every product begins
                with a simple belief: the purest ingredients need nothing more.
              </p>
              <p>
                From the cooling green of neem to the soft blush of rose petals,
                each powder is carefully prepared to keep its natural colour,
                aroma and character, so you can bring a little mindful nature into
                your everyday routine.
              </p>
            </motion.div>

            {/* Values */}
            <ul className="mt-9 grid gap-5 sm:grid-cols-3">
              {values.map(({ icon: Icon, title, text }, index) => (
                <motion.li
                  key={title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.25 + index * 0.12 }}
                  className="rounded-2xl border border-blush-100 bg-cream-50/80 p-5 shadow-card backdrop-blur-sm"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blush-100 text-berry-600">
                    <Icon size={20} strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-berry-700/70">
                    {text}
                  </p>
                </motion.li>
              ))}
            </ul>

            <div className="mt-10">
              <Button to="/about" variant="primary" size="lg">
                Read Our Story
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}