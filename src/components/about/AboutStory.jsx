import { useState } from "react";
import { motion } from "framer-motion";
import { Leaf, Sprout } from "lucide-react";
import SectionTitle from "../common/SectionTitle";

export default function AboutStory() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="section-y relative overflow-hidden bg-cream-100">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-blush-100/70 blur-3xl" />

      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Text */}
          <div>
            <SectionTitle
              align="left"
              eyebrow="Who We Are"
              title="A Brand Born from Nature"
            />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-6 space-y-4 text-base leading-relaxed text-berry-700/80 sm:text-lg"
            >
              <p>
                Orahva Pure is a natural wellness brand offering premium-quality
                plant-based powders. We celebrate the beauty of nature through
                botanical powders inspired by purity, simplicity and mindful living.
              </p>
              <p>
                Our collection includes Neem, Moringa, Rose Petal, Orange Peel and
                Blue Pea Butterfly powders. Each one is prepared with care to keep
                its natural colour, aroma and character.
              </p>
              <p>
                Based in Kolkata, we believe that the best ingredients need nothing
                extra, so we keep our products simple, honest and close to nature.
              </p>
            </motion.div>

            <div className="mt-8 flex flex-wrap gap-4">
              {[
                { icon: Leaf, label: "100% Plant-Based" },
                { icon: Sprout, label: "5 Botanical Powders" },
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
                  alt="Fresh botanical leaves and petals being prepared"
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
      </div>
    </section>
  );
}