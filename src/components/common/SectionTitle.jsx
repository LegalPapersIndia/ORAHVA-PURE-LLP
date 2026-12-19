import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
  className = "",
}) {
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`max-w-2xl ${isCenter ? "mx-auto text-center" : "text-left"} ${className}`}
    >
      {eyebrow && (
        <p
          className={`mb-3 text-xs font-semibold uppercase tracking-[0.3em] ${
            light ? "text-gold-300" : "text-sage-600"
          }`}
        >
          {eyebrow}
        </p>
      )}

      <h2
        className={`text-4xl font-semibold leading-tight sm:text-5xl ${
          light ? "!text-cream-50" : ""
        }`}
      >
        {title}
      </h2>

      {/* Divider */}
      <div
        className={`mt-5 flex items-center gap-3 ${
          isCenter ? "justify-center" : "justify-start"
        }`}
      >
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold-400" />
        <Leaf size={16} className="text-gold-500" strokeWidth={1.5} />
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold-400" />
      </div>

      {subtitle && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            light ? "text-cream-100/75" : "text-berry-700/75"
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}