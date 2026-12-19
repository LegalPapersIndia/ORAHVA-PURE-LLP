import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import PageHeader from "../components/common/PageHeader";
import ProductCard from "../components/common/ProductCard";
import Button from "../components/common/Button";
import { products } from "../data/productsData";
import { getWhatsAppLink } from "../config/siteConfig";
import KnowYourBotanicals from "../components/products/KnowYourBotanicals";
import FindYourPowder from "../components/products/FindYourPowder";
import ComparePowders from "../components/products/ComparePowders";

export default function Products() {
  return (
    <>
      <PageHeader
        image="/images/header-products.png"
        eyebrow="Our Collection"
        title="Products"
      />
        <FindYourPowder />
      <KnowYourBotanicals />
      <ComparePowders />

      <section className="section-y relative overflow-hidden bg-cream-100">
        <div className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-blush-100/70 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-20 h-72 w-72 rounded-full bg-sage-100/60 blur-3xl" />

        <div className="container-x relative">
          {/* Cards: the last row stays centered */}
          <div className="flex flex-wrap justify-center gap-6 lg:gap-8">
            {products.map((product, index) => (
              <div
                key={product.id}
                className="flex w-full sm:w-[calc((100%_-_1.5rem)/2)] lg:w-[calc((100%_-_4rem)/3)]"
              >
                <ProductCard product={product} index={index} />
              </div>
            ))}
          </div>

          {/* Help strip */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7 }}
            className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl bg-berry-700 px-6 py-8 text-center shadow-soft sm:px-10 md:flex-row md:text-left"
          >
            <div>
              <h2 className="text-3xl font-semibold !text-cream-50">
                Not sure which one to pick?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-cream-100/75 sm:text-base">
                Message us on WhatsApp and we will help you choose the right
                powder, or share details about quantity and delivery.
              </p>
            </div>
            <Button
              href={getWhatsAppLink(
                "Hi, I need help choosing an Orahva Pure powder.",
              )}
              variant="gold"
              size="lg"
              icon={MessageCircle}
              className="shrink-0"
            >
              Chat With Us
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
