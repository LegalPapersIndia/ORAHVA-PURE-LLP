import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import ProductMiniCard from "../common/ProductMiniCard";
import Button from "../common/Button";
import { products } from "../../data/productsData";

// Products shown on the home page (change the number to show more or fewer)
const FEATURED_COUNT = 4;

export default function FeaturedProducts() {
  const featured = products.slice(0, FEATURED_COUNT);

  return (
    <section className="section-y relative overflow-hidden bg-cream-100">
      {/* Soft decorative blobs */}
      <div className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-blush-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-sage-100/60 blur-3xl" />

      <div className="container-x relative">
        <SectionTitle
          eyebrow="Our Collection"
          title="Simple Powders, Pure Ingredients"
          subtitle="Each powder is carefully prepared to keep its natural colour, aroma and character. Simple, honest and 100% plant-based."
        />

        {/* 2 columns on mobile and tablet, 4 in one line on desktop */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-14 lg:grid-cols-4 lg:gap-6">
          {featured.map((product, index) => (
            <ProductMiniCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 text-center lg:mt-14"
        >
          <Button to="/products" variant="primary" size="lg" icon={ArrowRight} iconPosition="right">
            View All Products
          </Button>
        </motion.div>
      </div>
    </section>
  );
}