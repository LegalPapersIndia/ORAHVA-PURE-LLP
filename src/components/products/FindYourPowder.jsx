import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Sparkles, Wind, Coffee, Droplets, ArrowUpRight, Leaf } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import { getProductBySlug } from "../../data/productsData";

const categories = [
  {
    icon: Sparkles,
    title: "Face Packs",
    text: "Simple DIY face pack ingredients to mix with rose water, curd or honey.",
    slugs: ["neem-powder", "rose-petal-powder", "orange-peel-powder", "moringa-powder"],
    bar: "from-blush-300 to-blush-400",
  },
  {
    icon: Wind,
    title: "Hair Care",
    text: "Natural powders for homemade hair masks and traditional hair rituals.",
    slugs: ["neem-powder", "moringa-powder"],
    bar: "from-sage-300 to-sage-500",
  },
  {
    icon: Coffee,
    title: "Drinks & Colour",
    text: "Add natural colour and a fresh touch to drinks, tea and recipes.",
    slugs: ["blue-pea-powder", "moringa-powder", "orange-peel-powder"],
    bar: "from-gold-300 to-gold-500",
  },
  {
    icon: Droplets,
    title: "Bath & Scrubs",
    text: "Soothing ingredients for herbal baths and homemade scrubs.",
    slugs: ["rose-petal-powder", "neem-powder", "orange-peel-powder"],
    bar: "from-blush-200 to-gold-400",
  },
];

// Soft floating leaves in the background
const floatingLeaves = [
  { className: "left-[5%] top-16 h-14 w-14", duration: 7, delay: 0, rotate: 25 },
  { className: "right-[7%] top-24 h-20 w-20", duration: 9, delay: 1, rotate: -30 },
  { className: "left-[12%] bottom-20 h-24 w-24", duration: 10, delay: 2, rotate: 35 },
  { className: "right-[14%] bottom-14 h-12 w-12", duration: 8, delay: 0.5, rotate: -20 },
];

function CategoryCard({ category, index }) {
  const { icon: Icon, title, text, slugs, bar } = category;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8, delay: index * 0.14, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -10 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-blush-200 bg-cream-50 shadow-card transition-shadow duration-500 hover:border-gold-400/60 hover:shadow-soft"
    >
      {/* Dark fill that slides up on hover */}
      <div className="absolute inset-0 z-0 translate-y-full bg-berry-700 transition-transform duration-500 ease-out group-hover:translate-y-0" />

      {/* Colour strip at the top */}
      <div className={`relative z-10 h-1.5 w-full bg-gradient-to-r ${bar}`} />

      <div className="relative z-10 flex flex-1 flex-col p-7">
        {/* Big faded number */}
        <span className="pointer-events-none absolute right-5 top-3 font-heading text-6xl font-semibold text-blush-200/80 transition-colors duration-500 group-hover:text-white/10">
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Icon with a slowly rotating dashed ring */}
        <div className="relative flex h-20 w-20 items-center justify-center">
          <motion.span
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-dashed border-gold-500/60"
          />
          <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-blush-100 text-berry-600 transition-all duration-500 group-hover:scale-110 group-hover:bg-gold-400 group-hover:text-berry-800">
            <Icon size={24} strokeWidth={1.5} />
          </span>
        </div>

        <h3 className="mt-5 text-2xl font-semibold text-berry-600 transition-colors duration-500 group-hover:text-cream-50">
          {title}
        </h3>
        <span className="my-3 block h-px w-10 bg-gold-400 transition-all duration-500 group-hover:w-24" />
        <p className="flex-1 text-sm leading-relaxed text-berry-700/75 transition-colors duration-500 group-hover:text-cream-100/80">
          {text}
        </p>

        {/* Powder chips */}
        <div className="mt-6">
          <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-sage-600 transition-colors duration-500 group-hover:text-gold-300">
            Best with
          </p>
          <div className="flex flex-wrap gap-2">
            {slugs.map((slug) => {
              const product = getProductBySlug(slug);
              if (!product) return null;
              return (
                <Link
                  key={slug}
                  to={`/products/${slug}`}
                  className="inline-flex items-center gap-1 rounded-full border border-blush-300 px-3 py-1.5 text-xs font-medium text-berry-600 transition-all duration-300 group-hover:border-gold-400/40 group-hover:text-cream-100 hover:!border-gold-400 hover:!bg-gold-400 hover:!text-berry-800"
                >
                 {product.shortName || product.name.replace(" Powder", "")}
                  <ArrowUpRight size={12} />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function FindYourPowder() {
  return (
    <section className="section-y relative isolate overflow-hidden bg-blush-50">
      {/* Soft pulsing glows */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.5, 0.9, 0.5], scale: [1, 1.15, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 top-10 -z-10 h-96 w-96 rounded-full bg-blush-200/50 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.4, 0.8, 0.4], scale: [1.1, 1, 1.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-sage-100/80 blur-3xl"
      />

      {/* Floating leaves */}
      {floatingLeaves.map((leaf) => (
        <motion.div
          key={leaf.className}
          aria-hidden="true"
          animate={{ y: [0, -22, 0], rotate: [leaf.rotate, leaf.rotate + 12, leaf.rotate] }}
          transition={{
            duration: leaf.duration,
            delay: leaf.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`pointer-events-none absolute -z-10 text-sage-500/20 ${leaf.className}`}
        >
          <Leaf className="h-full w-full" strokeWidth={0.8} />
        </motion.div>
      ))}

      {/* Dotted texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.25]"
        style={{
          backgroundImage: "radial-gradient(circle, #D9C5A0 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />

      <div className="container-x relative">
        <SectionTitle
          eyebrow="Find Your Powder"
          title="Choose by How You Want to Use It"
          subtitle="Not sure where to start? Pick a ritual and see which powders suit it."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {categories.map((category, index) => (
            <CategoryCard key={category.title} category={category} index={index} />
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-berry-700/60">
          These are traditional, everyday uses. Please do a small patch test before
          applying anything on your skin.
        </p>
      </div>
    </section>
  );
}