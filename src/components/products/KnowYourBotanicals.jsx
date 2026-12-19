import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Leaf, MessageCircle, ArrowRight } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import Button from "../common/Button";
import { products } from "../../data/productsData";
import { getWhatsAppLink } from "../../config/siteConfig";

function BotanicalRow({ product, index }) {
  const [imageFailed, setImageFailed] = useState(false);
  const isReversed = index % 2 === 1;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
      {/* Image */}
      <motion.div
        initial={{ opacity: 0, x: isReversed ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className={`relative mx-auto w-full max-w-md lg:max-w-none ${
          isReversed ? "lg:order-2" : ""
        }`}
      >
        <div
          className={`absolute inset-0 rounded-[2rem] border border-gold-400/70 ${
            isReversed
              ? "-translate-x-3 translate-y-3 sm:-translate-x-4 sm:translate-y-4"
              : "translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4"
          }`}
        />

        <div
          className={`relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-soft ${product.accent.bg}`}
        >
          {!imageFailed ? (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sage-500/50">
              <Leaf size={72} strokeWidth={1} />
            </div>
          )}
        </div>

        {/* Big faded number */}
        <span
          className={`pointer-events-none absolute -top-8 font-heading text-8xl font-semibold text-blush-200/80 sm:text-9xl ${
            isReversed ? "-right-2" : "-left-2"
          }`}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className={isReversed ? "lg:order-1" : ""}
      >
        <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.3em] text-sage-600">
          <span className={`h-2 w-2 rounded-full ${product.accent.dot}`} />
          Orahva Pure
        </p>

        <h3 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
          {product.name}
        </h3>

        <p className={`mt-2 font-heading text-xl italic sm:text-2xl ${product.accent.text}`}>
          {product.tagline}
        </p>

        <div className="mt-5 flex items-center gap-3">
          <span className="h-px w-14 bg-gradient-to-r from-gold-400 to-transparent" />
          <Leaf size={16} className="text-gold-500" strokeWidth={1.5} />
        </div>

        <p className="mt-5 text-base leading-relaxed text-berry-700/80 sm:text-lg">
          {product.description}
        </p>

        {/* Top 3 benefits */}
        <ul className="mt-6 space-y-3">
          {product.benefits.slice(0, 3).map((benefit) => (
            <li key={benefit} className="flex items-start gap-3 text-sm leading-relaxed text-berry-700/85 sm:text-base">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-500 text-white">
                <Check size={12} strokeWidth={3} />
              </span>
              {benefit}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button
            to={`/products/${product.slug}`}
            variant="primary"
            size="md"
            icon={ArrowRight}
            iconPosition="right"
          >
            View Details
          </Button>
          <Button
            href={getWhatsAppLink(
              `Hi, I would like to order ${product.name}. Please share the details.`
            )}
            variant="outline"
            size="md"
            icon={MessageCircle}
          >
            Order on WhatsApp
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

export default function KnowYourBotanicals() {
  return (
   <section className="section-y relative overflow-hidden bg-cream-100">
      <div className="pointer-events-none absolute -left-24 top-40 h-80 w-80 rounded-full bg-blush-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-40 h-80 w-80 rounded-full bg-sage-100/70 blur-3xl" />

      <div className="container-x relative">
        <SectionTitle
          eyebrow="Know Your Botanicals"
          title="Get to Know Each Powder"
          subtitle="A closer look at what makes every Orahva Pure powder special."
        />

        <div className="mt-16 space-y-20 sm:space-y-24 lg:mt-20 lg:space-y-32">
          {products.map((product, index) => (
            <BotanicalRow key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}