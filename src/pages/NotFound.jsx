import { motion } from "framer-motion";
import { ArrowRight, Home, Leaf } from "lucide-react";
import Button from "../components/common/Button";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden bg-berry-700 py-20">
      {/* Decorative background */}
      <Leaf
        aria-hidden="true"
        strokeWidth={0.6}
        className="pointer-events-none absolute -left-16 top-0 -z-10 h-80 w-80 rotate-[-25deg] text-gold-400/10 sm:h-[26rem] sm:w-[26rem]"
      />
      <Leaf
        aria-hidden="true"
        strokeWidth={0.6}
        className="pointer-events-none absolute -bottom-20 -right-16 -z-10 h-80 w-80 rotate-[35deg] text-gold-400/10 sm:h-[26rem] sm:w-[26rem]"
      />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-72 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-berry-500/30 blur-3xl" />

      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-300">
            Page Not Found
          </p>

          {/* 404 with a leaf in place of the zero */}
          <h1 className="mt-4 flex items-center justify-center gap-2 font-heading text-[7rem] font-semibold leading-none !text-cream-50 sm:gap-4 sm:text-[10rem]">
            4
            <span className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-gold-400 text-gold-300 sm:h-36 sm:w-36">
              <Leaf className="h-12 w-12 animate-float sm:h-20 sm:w-20" strokeWidth={1.2} />
            </span>
            4
          </h1>

          <div className="mt-6 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold-400" />
            <Leaf size={16} className="text-gold-400" strokeWidth={1.5} />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold-400" />
          </div>

          <h2 className="mt-6 text-3xl font-semibold !text-cream-50 sm:text-4xl">
            Looks like this path wandered off
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-cream-100/75">
            The page you are looking for does not exist or may have been moved.
            Let&apos;s get you back to something fresh.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button to="/" variant="gold" size="lg" icon={Home}>
              Back to Home
            </Button>
            <Button
              to="/products"
              variant="outlineLight"
              size="lg"
              icon={ArrowRight}
              iconPosition="right"
            >
              Explore Powders
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}