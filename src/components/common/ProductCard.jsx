import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Leaf, MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "../../config/siteConfig";

export default function ProductCard({ product, index = 0 }) {
  const [imageFailed, setImageFailed] = useState(false);

  const orderLink = getWhatsAppLink(
    `Hi, I would like to order ${product.name}. Please share the details.`
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.12, ease: "easeOut" }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-blush-100 bg-cream-50 shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-soft"
    >
      {/* Image */}
      <Link
        to={`/products/${product.slug}`}
        aria-label={`View ${product.name}`}
        className={`relative block aspect-square overflow-hidden ${product.accent.bg}`}
      >
        {!imageFailed ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sage-500/60">
            <Leaf size={56} strokeWidth={1} />
          </div>
        )}

        {/* Soft overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-berry-800/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {/* 100% natural badge */}
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-cream-50/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-berry-600 backdrop-blur-sm">
          <span className={`h-1.5 w-1.5 rounded-full ${product.accent.dot}`} />
          Pure &amp; Natural
        </span>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-2xl font-semibold leading-snug sm:text-[1.7rem]">
          {product.name}
        </h3>
        <p className={`mt-1 text-sm font-medium ${product.accent.text}`}>
          {product.tagline}
        </p>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-berry-700/75">
          {product.shortDescription}
        </p>

        {/* Price and pack sizes (shown only if available) */}
        {(product.price || product.packSizes?.length > 0) && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {product.price && (
              <span className="font-heading text-2xl font-semibold text-berry-600">
                ₹{product.price}
              </span>
            )}
            {product.packSizes?.map((size) => (
              <span
                key={size}
                className="rounded-full border border-blush-200 px-3 py-0.5 text-xs text-berry-600"
              >
                {size}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="mt-5 flex items-center gap-3">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-berry-600 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-berry-600 transition-all duration-300 hover:bg-berry-600 hover:text-cream-50"
          >
            View Details
            <ArrowRight size={14} />
          </Link>

          <a
            href={orderLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${product.name} on WhatsApp`}
            title="Order on WhatsApp"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-gold-400 to-gold-500 text-berry-800 shadow-[0_8px_20px_-8px_rgba(201,162,77,0.8)] transition-transform duration-300 hover:scale-110"
          >
            <MessageCircle size={18} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}