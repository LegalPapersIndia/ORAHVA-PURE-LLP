import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, Leaf } from "lucide-react";

export default function PageHeader({ title, subtitle, eyebrow, image }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="relative isolate overflow-hidden bg-berry-700 py-16 sm:py-20 lg:py-24">
      {/* Background image (same for all pages) */}
      {image && !imageFailed ? (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
      ) : (
        <>
          {/* Fallback decoration when the image is not available */}
          <Leaf
            aria-hidden="true"
            strokeWidth={0.6}
            className="pointer-events-none absolute -left-16 -top-10 -z-10 h-72 w-72 rotate-[-25deg] text-gold-400/10 sm:h-96 sm:w-96"
          />
          <Leaf
            aria-hidden="true"
            strokeWidth={0.6}
            className="pointer-events-none absolute -bottom-20 -right-16 -z-10 h-72 w-72 rotate-[35deg] text-gold-400/10 sm:h-96 sm:w-96"
          />
        </>
      )}

      {/* Overlays for text readability */}
      <div className="absolute inset-0 -z-10 bg-berry-800/70" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-berry-800/30 via-transparent to-berry-800/50" />

      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] text-cream-100/70"
          >
            <Link to="/" className="transition-colors hover:text-gold-300">
              Home
            </Link>
            <ChevronRight size={14} className="text-gold-400" />
            <span className="text-gold-300">{title}</span>
          </nav>

          {eyebrow && (
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
              {eyebrow}
            </p>
          )}

          <h1 className="text-5xl font-semibold leading-tight !text-cream-50 sm:text-6xl">
            {title}
          </h1>

          <div className="mt-5 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold-400" />
            <Leaf size={16} className="text-gold-400" strokeWidth={1.5} />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold-400" />
          </div>

          {subtitle && (
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-cream-100/80 sm:text-lg">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>

      {/* Gold line at the bottom */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" />
    </section>
  );
}