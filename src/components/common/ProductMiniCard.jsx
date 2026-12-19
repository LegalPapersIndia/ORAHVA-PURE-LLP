import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Leaf, MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "../../config/siteConfig";

export default function ProductMiniCard({ product, index = 0 }) {
  const [imageFailed, setImageFailed] = useState(false);

  const orderLink = getWhatsAppLink(
    `Hi, I would like to order ${product.name}. Please share the details.`
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-blush-100 bg-cream-50 shadow-card transition-shadow duration-500 hover:border-gold-400/60 hover:shadow-soft sm:rounded-3xl"
    >
      {/* Image (shorter height) */}
      <Link
        to={`/products/${product.slug}`}
        aria-label={`View ${product.name}`}
        className={`relative block aspect-[5/4] overflow-hidden ${product.accent.bg}`}
      >
        {!imageFailed ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sage-500/50">
            <Leaf size={40} strokeWidth={1} />
          </div>
        )}

        {/* Gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-berry-800/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {/* Number tag */}
        <span className="absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-cream-50/90 font-heading text-sm font-semibold text-berry-600 backdrop-blur-sm sm:h-8 sm:w-8">
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Quick view pill (slides up on hover, desktop) */}
        <span className="absolute inset-x-0 bottom-3 hidden translate-y-4 justify-center opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 lg:flex">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cream-50 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-berry-600 shadow-card">
            Quick View
            <ArrowUpRight size={13} />
          </span>
        </span>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col items-center px-3 pb-4 pt-4 text-center sm:px-4 sm:pb-5">
        <h3 className="text-lg font-semibold leading-tight sm:text-xl">
          {product.name}
        </h3>

        {/* Small gold divider */}
        <span className="my-2.5 h-px w-8 bg-gold-400 transition-all duration-500 group-hover:w-14" />

        {/* Tagline */}
        <p className={`text-xs font-medium leading-snug sm:text-[13px] ${product.accent.text}`}>
          {product.tagline}
        </p>

        {/* Short description */}
        <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-berry-700/70">
          {product.shortDescription}
        </p>

        {product.price && (
          <p className="mt-2 font-heading text-xl font-semibold text-berry-600">
            ₹{product.price}
          </p>
        )}

        {/* Actions */}
        <div className="mt-4 flex w-full items-center gap-2">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex flex-1 items-center justify-center rounded-full border border-berry-600/80 px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-berry-600 transition-all duration-300 hover:bg-berry-600 hover:text-cream-50 sm:py-2.5"
          >
            Details
          </Link>
          <a
            href={orderLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${product.name} on WhatsApp`}
            title="Order on WhatsApp"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold-400 to-gold-500 text-berry-800 transition-transform duration-300 hover:scale-110 sm:h-9 sm:w-9"
          >
            <MessageCircle size={15} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}