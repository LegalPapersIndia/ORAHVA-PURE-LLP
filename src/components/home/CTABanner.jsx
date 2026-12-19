import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Mail, MapPin } from "lucide-react";
import { siteConfig, getWhatsAppLink } from "../../config/siteConfig";

export default function CTABanner() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="relative isolate overflow-hidden bg-berry-800 py-24 lg:py-32">
      {/* Background image */}
      {!imageFailed && (
        <img
          src="/images/cta-bg.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
      )}

      {/* Overlays */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-berry-800/95 via-berry-800/70 to-berry-800/25 max-md:from-berry-800/90 max-md:via-berry-800/80 max-md:to-berry-800/60" />
      <div className="pointer-events-none absolute -left-20 bottom-0 -z-10 h-80 w-80 rounded-full bg-gold-500/20 blur-3xl" />

      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">
            <span className="h-px w-8 bg-gold-400" />
            Bring Nature Home
          </span>

          <h2 className="mt-4 text-4xl font-semibold leading-tight !text-cream-50 sm:text-5xl lg:text-6xl">
            Ready to Experience{" "}
            <span className="italic text-gold-300">Pure</span> Botanicals?
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-cream-100/80 sm:text-lg">
            Message us on WhatsApp to place your order or ask anything about our
            powders. We are happy to help you choose the right one.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-berry-800 shadow-[0_12px_30px_-10px_rgba(201,162,77,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-10px_rgba(201,162,77,0.9)]"
            >
              <MessageCircle size={18} />
              Order on WhatsApp
            </a>

            <Link
              to="/products"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-cream-50 backdrop-blur-sm transition-all duration-300 hover:border-gold-400 hover:bg-white/10"
            >
              Explore Powders
              <ArrowRight
                size={18}
                className="text-gold-400 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="mt-10 flex flex-col gap-3 text-sm text-cream-100/70 sm:flex-row sm:flex-wrap sm:gap-x-8">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-gold-300"
            >
              <Mail size={16} className="text-gold-400" />
              {siteConfig.email}
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-gold-400" />
              {siteConfig.city}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}