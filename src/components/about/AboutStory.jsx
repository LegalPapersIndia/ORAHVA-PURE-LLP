import { useState } from "react";
import { motion } from "framer-motion";
import { Leaf, Sprout, Search, Hammer, Compass, Quote } from "lucide-react";
import SectionTitle from "../common/SectionTitle";

const beats = [
  {
    icon: Search,
    label: "The Problem",
    text: "Wellness shelves are crowded with long ingredient lists and big promises. Finding something simple you can actually trust is harder than it should be.",
  },
  {
    icon: Hammer,
    label: "Our Effort",
    text: "Careful sourcing, patient drying and fine grinding. Slow, honest work, because shortcuts always show in the final product.",
  },
  {
    icon: Compass,
    label: "Our Vision",
    text: "To grow into a trusted name in everyday wellness, bringing simple, honest ingredients to homes across India and beyond.",
  },
];

export default function AboutStory() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="section-y relative overflow-hidden bg-cream-100">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-blush-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-20 h-72 w-72 rounded-full bg-sage-100/60 blur-3xl" />

      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Text */}
          <div>
            <SectionTitle
              align="left"
              eyebrow="Our Story"
              title="Born from a Simple Wish: Something Honest"
            />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-6 space-y-4 text-base leading-relaxed text-berry-700/80 sm:text-lg"
            >
              <p>
                It began with a question many of us ask while standing in front of
                a shelf: what is actually in this? Long lists of names we cannot
                pronounce, promises we cannot check. We wanted something simpler,
                for ourselves and for the people we love.
              </p>
              <p>
                So we went back to what has always worked. Leaves, petals, peels
                and flowers, dried with patience and ground with care, with
                nothing added and nothing hidden.
              </p>
              <p>
                It has not been easy. Getting it right takes patience: finding
                good raw material, drying it properly and never settling for
                &ldquo;good enough&rdquo;. Every powder from Kolkata carries that
                effort.
              </p>
              <p>
                Today, Orahva Pure is a handful of simple powders. Tomorrow, we
                dream bigger, and we are building towards it one honest batch at a
                time.
              </p>
            </motion.div>

            {/* Pull quote */}
            <motion.blockquote
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative mt-8 rounded-2xl border-l-4 border-gold-400 bg-blush-50 py-5 pl-6 pr-5"
            >
              <Quote
                aria-hidden="true"
                size={28}
                className="absolute right-4 top-3 text-gold-400/40"
                strokeWidth={1.2}
              />
              <p className="font-heading text-xl italic leading-snug text-berry-600 sm:text-2xl">
                If we would not use it in our own homes, we will not send it to
                yours.
              </p>
            </motion.blockquote>

            <div className="mt-8 flex flex-wrap gap-4">
              {[
                { icon: Leaf, label: "Plant-Based, Always" },
                { icon: Sprout, label: "5 Simple Powders" },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2.5 rounded-full border border-blush-200 bg-cream-50 px-5 py-2.5 text-sm font-medium text-berry-600 shadow-card"
                >
                  <Icon size={16} className="text-gold-500" strokeWidth={1.6} />
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-lg lg:max-w-none"
          >
            <div className="absolute inset-0 -translate-x-4 translate-y-4 rounded-[2rem] border border-gold-400/70" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-blush-100 shadow-soft">
              {!imageFailed ? (
                <img
                  src="/images/about.png"
                  alt="Fresh leaves and flowers laid out in soft daylight"
                  loading="lazy"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sage-500/50">
                  <Leaf size={72} strokeWidth={1} />
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Three beats: problem, effort, vision */}
        <div className="mt-16 grid gap-5 md:grid-cols-3 lg:mt-24 lg:gap-6">
          {beats.map(({ icon: Icon, label, text }, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: index * 0.14 }}
              className="group relative rounded-3xl border border-blush-200 bg-cream-50 p-7 shadow-card transition-all duration-500 hover:-translate-y-2 hover:border-gold-400/60 hover:shadow-soft"
            >
              <span className="absolute right-5 top-3 font-heading text-5xl font-semibold text-blush-200/80">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-400/60 text-berry-600 transition-all duration-500 group-hover:bg-berry-600 group-hover:text-gold-300">
                <Icon size={24} strokeWidth={1.4} />
              </span>
              <h3 className="mt-5 text-2xl font-semibold">{label}</h3>
              <span className="my-3 block h-px w-10 bg-gold-400 transition-all duration-500 group-hover:w-20" />
              <p className="text-sm leading-relaxed text-berry-700/75 sm:text-base">
                {text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}