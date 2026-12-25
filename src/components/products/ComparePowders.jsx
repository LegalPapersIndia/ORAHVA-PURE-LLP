import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, MoveHorizontal } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import { products } from "../../data/productsData";

// Extra comparison details, keyed by product slug
const details = {
  "neem-powder": {
    colour: "Deep green",
    swatch: "bg-sage-600",
    aroma: "Earthy and herbal",
    use: "Face packs, hair masks",
  },
  "moringa-powder": {
    colour: "Vibrant green",
    swatch: "bg-sage-500",
    aroma: "Fresh and leafy",
    use: "Masks, drinks, recipes",
  },
  "rose-petal-powder": {
    colour: "Soft pink",
    swatch: "bg-blush-400",
    aroma: "Gentle floral",
    use: "Face packs, bath soaks",
  },
  "orange-peel-powder": {
    colour: "Golden orange",
    swatch: "bg-gold-400",
    aroma: "Fresh citrus",
    use: "Face packs, scrubs, recipes",
  },
  "blue-pea-powder": {
    colour: "Natural blue",
    swatch: "bg-berry-500",
    aroma: "Mild and subtle",
    use: "Drinks, desserts, colouring",
  },
};

const headCell =
  "px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300 sm:px-6";

export default function ComparePowders() {
  return (
    <section className="section-y relative overflow-hidden bg-blush-50">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-blush-200/40 blur-3xl" />

      <div className="container-x relative">
        <SectionTitle
          eyebrow="Compare"
          title="Powders at a Glance"
          subtitle="A quick side-by-side look at all five powders to help you choose."
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8 }}
          className="mt-12"
        >
          {/* Scroll hint (mobile only) */}
          <p className="mb-3 flex items-center justify-center gap-2 text-xs text-berry-700/60 lg:hidden">
            <MoveHorizontal size={14} />
            Swipe to see more
          </p>

          <div className="overflow-x-auto rounded-3xl border border-blush-200 bg-cream-50 shadow-soft">
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr className="bg-berry-700">
                  <th className={`${headCell} sticky left-0 z-10 bg-berry-700`}>Powder</th>
                  <th className={headCell}>Colour</th>
                  <th className={headCell}>Aroma</th>
                  <th className={headCell}>Popular Uses</th>
                  <th className={headCell}>
                    <span className="sr-only">View</span>
                  </th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => {
                  const info = details[product.slug];
                  if (!info) return null;

                  return (
                    <tr
                      key={product.id}
                      className="group border-t border-blush-100 transition-colors duration-300 hover:bg-blush-50/80"
                    >
                      <td className="sticky left-0 z-10 bg-cream-50 px-5 py-5 transition-colors duration-300 group-hover:bg-blush-50 sm:px-6">
                        <span className="font-heading text-xl font-semibold text-berry-600 sm:text-2xl">
                          {product.shortName || product.name.replace(" Powder", "")}
                        </span>
                      </td>

                      <td className="px-5 py-5 sm:px-6">
                        <span className="inline-flex items-center gap-2.5 text-sm text-berry-700/85">
                          <span className={`h-4 w-4 rounded-full ring-2 ring-cream-50 shadow-card ${info.swatch}`} />
                          {info.colour}
                        </span>
                      </td>

                      <td className="px-5 py-5 text-sm text-berry-700/85 sm:px-6">
                        {info.aroma}
                      </td>

                      <td className="px-5 py-5 text-sm text-berry-700/85 sm:px-6">
                        {info.use}
                      </td>

                      <td className="px-5 py-5 text-right sm:px-6">
                        <Link
                          to={`/products/${product.slug}`}
                          className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold uppercase tracking-wider text-berry-600 transition-colors hover:text-gold-500"
                        >
                          View
                          <ArrowUpRight size={14} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="mt-5 text-center text-xs leading-relaxed text-berry-700/60">
            Natural colour and aroma may vary slightly from batch to batch.
          </p>
        </motion.div>
      </div>
    </section>
  );
}