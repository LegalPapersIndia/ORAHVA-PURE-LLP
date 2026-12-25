import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Leaf,
  MessageCircle,
  Sprout,
  Flower2,
} from "lucide-react";
import Button from "../components/common/Button";
import SectionTitle from "../components/common/SectionTitle";
import ProductMiniCard from "../components/common/ProductMiniCard";
import { getProductBySlug, getOtherProducts } from "../data/productsData";
import { getWhatsAppLink } from "../config/siteConfig";

const trustPoints = [
  { icon: Leaf, label: "Naturally Made" },
  { icon: Sprout, label: "Single Ingredient" },
  { icon: Flower2, label: "Mindfully Crafted" },
];

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const [imageFailed, setImageFailed] = useState(false);

  // Product not found
  if (!product) {
    return (
      <section className="section-y container-x text-center">
        <SectionTitle
          eyebrow="Oops"
          title="Product Not Found"
          subtitle="The product you are looking for does not exist or may have been moved."
        />
        <div className="mt-10">
          <Button to="/products" icon={ArrowLeft}>
            Back to Products
          </Button>
        </div>
      </section>
    );
  }

  const related = getOtherProducts(product.slug, 4);

  const orderLink = getWhatsAppLink(
    `Hi, I would like to order ${product.name}. Please share the details.`
  );
  const askLink = getWhatsAppLink(
    `Hi, I have a question about ${product.name}.`
  );

  return (
    <>
      {/* Breadcrumb strip */}
      <div className="border-b border-blush-100 bg-cream-50">
        <nav
          aria-label="Breadcrumb"
          className="container-x flex flex-wrap items-center gap-2 py-4 text-xs uppercase tracking-[0.15em] text-berry-700/60"
        >
          <Link to="/" className="transition-colors hover:text-berry-600">
            Home
          </Link>
          <ChevronRight size={13} className="text-gold-500" />
          <Link to="/products" className="transition-colors hover:text-berry-600">
            Products
          </Link>
          <ChevronRight size={13} className="text-gold-500" />
          <span className="text-berry-600">{product.name}</span>
        </nav>
      </div>

      {/* Main product section */}
      <section className="section-y relative overflow-hidden bg-cream-100">
        <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-blush-100/70 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-sage-100/60 blur-3xl" />

        <div className="container-x relative">
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative mx-auto w-full max-w-lg lg:sticky lg:top-28 lg:max-w-none"
            >
              {/* Gold offset frame */}
              <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border border-gold-400/70 sm:translate-x-4 sm:translate-y-4" />

              <div
                className={`relative aspect-square overflow-hidden rounded-[2rem] shadow-soft ${product.accent.bg}`}
              >
                {!imageFailed ? (
                  <img
                    key={product.slug}
                    src={product.image}
                    alt={product.name}
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-sage-500/50">
                    <Leaf size={80} strokeWidth={1} />
                  </div>
                )}

                <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-cream-50/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-berry-600 backdrop-blur-sm">
                  <span className={`h-1.5 w-1.5 rounded-full ${product.accent.dot}`} />
                  Pure &amp; Natural
                </span>
              </div>
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sage-600">
                Orahva Pure
              </p>

              <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                {product.name}
              </h1>

              <p className={`mt-3 font-heading text-xl italic sm:text-2xl ${product.accent.text}`}>
                {product.tagline}
              </p>

              <div className="mt-5 flex items-center gap-3">
                <span className="h-px w-14 bg-gradient-to-r from-gold-400 to-transparent" />
                <Leaf size={16} className="text-gold-500" strokeWidth={1.5} />
              </div>

              {/* Price and pack sizes (shown only if available) */}
              {(product.price || product.packSizes?.length > 0) && (
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {product.price && (
                    <span className="font-heading text-3xl font-semibold text-berry-600">
                      ₹{product.price}
                    </span>
                  )}
                  {product.packSizes?.map((size) => (
                    <span
                      key={size}
                      className="rounded-full border border-blush-300 px-4 py-1 text-sm text-berry-600"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              )}

              <p className="mt-6 text-base leading-relaxed text-berry-700/80 sm:text-lg">
                {product.description}
              </p>

              {/* Benefits */}
              <div className="mt-8">
                <h2 className="text-2xl font-semibold">Why You&apos;ll Love It</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {product.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 rounded-2xl border border-blush-100 bg-cream-50 p-4 text-sm leading-relaxed text-berry-700/85 shadow-card"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-500 text-white">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Uses */}
              <div className="mt-8 rounded-3xl bg-blush-50 p-6 sm:p-7">
                <h2 className="text-2xl font-semibold">How to Use</h2>
                <ul className="mt-4 space-y-3">
                  {product.uses.map((use, index) => (
                    <li key={use} className="flex items-start gap-3 text-sm leading-relaxed text-berry-700/85 sm:text-base">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold-400 to-gold-500 text-xs font-semibold text-berry-800">
                        {index + 1}
                      </span>
                      {use}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-blush-200 pt-4 text-xs leading-relaxed text-berry-700/60">
                  Do a small patch test before applying on skin. If you have any
                  allergy or health concern, please check with a qualified
                  professional before use.
                </p>
              </div>

              {/* CTAs */}
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Button href={orderLink} variant="primary" size="lg" icon={MessageCircle}>
                  Order on WhatsApp
                </Button>
                <Button href={askLink} variant="outline" size="lg">
                  Ask a Question
                </Button>
              </div>

              {/* Trust points */}
              <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3 border-t border-blush-200 pt-6 text-sm text-berry-700/75">
                {trustPoints.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-2">
                    <Icon size={16} className="text-gold-500" strokeWidth={1.6} />
                    {label}
                  </li>
                ))}
              </ul>

              <Link
                to="/products"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-berry-600 transition-colors hover:text-gold-500"
              >
                <ArrowLeft size={16} />
                Back to all products
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related products */}
      <section className="section-y bg-blush-50">
        <div className="container-x">
          <SectionTitle
            eyebrow="You May Also Like"
            title="Explore More Powders"
            subtitle="Discover the rest of our pure botanical collection."
          />

          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {related.map((item, index) => (
              <ProductMiniCard key={item.id} product={item} index={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}