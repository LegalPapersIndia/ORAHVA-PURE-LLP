import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Leaf } from "lucide-react";
import SectionTitle from "../common/SectionTitle";

const ingredients = [
  {
    name: "Neem",
    note: "A familiar green in Indian homes for generations.",
    image: "/images/ingredient-neem.png",
    slug: "neem-powder",
  },
  {
    name: "Moringa",
    note: "The fresh, leafy green of the drumstick tree.",
    image: "/images/ingredient-moringa.png",
    slug: "moringa-powder",
  },
  {
    name: "Rose",
    note: "Soft petals with a gentle fragrance, loved for centuries.",
    image: "/images/ingredient-rose.png",
    slug: "rose-petal-powder",
  },
  {
    name: "Orange Peel",
    note: "Bright citrus aroma from a peel that is often thrown away.",
    image: "/images/ingredient-orange.png",
    slug: "orange-peel-powder",
  },
  {
    name: "Blue Pea",
    note: "A butterfly pea flower with a deep natural blue.",
    image: "/images/ingredient-bluepea.png",
    slug: "blue-pea-powder",
  },
];

function IngredientCard({ item, index }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="w-[calc((100%_-_1rem)/2)] sm:w-[calc((100%_-_2rem)/3)] lg:w-[calc((100%_-_6rem)/5)]"
    >
      <Link to={`/products/${item.slug}`} className="group block text-center">
        {/* Arch image with gold offset frame */}
        <div className="relative">
          <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-t-full rounded-b-2xl border border-gold-400/70 transition-transform duration-500 group-hover:translate-x-3 group-hover:translate-y-3" />

          <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-2xl bg-sage-100 shadow-card">
            {!imageFailed ? (
              <img
                src={item.image}
                alt={`${item.name} in natural light`}
                loading="lazy"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-sage-500/50">
                <Leaf size={44} strokeWidth={1} />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-berry-800/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </div>
        </div>

        {/* Text */}
        <h3 className="mt-6 flex items-center justify-center gap-1 text-2xl font-semibold transition-colors duration-300 group-hover:text-gold-500">
          {item.name}
          <ArrowUpRight
            size={16}
            className="-translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
          />
        </h3>
        <span className="mx-auto my-2.5 block h-px w-8 bg-gold-400 transition-all duration-500 group-hover:w-14" />
        <p className="mx-auto max-w-[14rem] text-xs leading-relaxed text-berry-700/70 sm:text-[13px]">
          {item.note}
        </p>
      </Link>
    </motion.div>
  );
}

export default function MeetIngredients() {
  return (
    <section className="section-y relative overflow-hidden bg-cream-100">
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-sage-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-blush-100/70 blur-3xl" />

      <div className="container-x relative">
        <SectionTitle
          eyebrow="Meet the Ingredients"
          title="Where Every Powder Begins"
          subtitle="Five plants, each used on its own. Here is a closer look at what goes into every pouch."
        />

        <div className="mt-14 flex flex-wrap justify-center gap-4 lg:mt-16 lg:gap-6">
          {ingredients.map((item, index) => (
            <IngredientCard key={item.name} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}