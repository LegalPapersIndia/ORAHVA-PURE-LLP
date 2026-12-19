import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MessageCircle, Leaf, Sprout, Flower2 } from "lucide-react";
import Button from "../common/Button";
import { getWhatsAppLink } from "../../config/siteConfig";

const slides = [
  { src: "/images/hero-1.png", alt: "Botanical powders in ceramic bowls with fresh leaves and petals" },
  { src: "/images/hero-2.png", alt: "Fresh neem and moringa leaves in soft golden light" },
  { src: "/images/hero-3.png", alt: "Rose petals and blue butterfly pea flowers with colourful powders" },
];

const SLIDE_DURATION = 6500; // ms

const highlights = [
  { icon: Leaf, label: "100% Natural" },
  { icon: Sprout, label: "Single Ingredient" },
  { icon: Flower2, label: "Mindfully Crafted" },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: "easeOut" },
});

export default function Hero() {
  const [current, setCurrent] = useState(0);

  // Auto change the slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <section className="relative isolate flex min-h-[88vh] items-center overflow-hidden bg-berry-800 sm:min-h-[92vh]">
      {/* Background slideshow */}
      <div className="absolute inset-0 -z-20">
        <AnimatePresence initial={false}>
          <motion.img
            key={current}
            src={slides[current].src}
            alt={slides[current].alt}
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: 1, scale: 1.12 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.6, ease: "easeInOut" },
              scale: { duration: (SLIDE_DURATION + 1600) / 1000, ease: "linear" },
            }}
            onError={(e) => (e.currentTarget.style.display = "none")}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
      </div>

      {/* Overlays for text readability */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-berry-800/90 via-berry-800/60 to-berry-800/10 max-md:from-berry-800/85 max-md:via-berry-800/65 max-md:to-berry-800/50" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-berry-800/70 to-transparent" />

      {/* Content */}
      <div className="container-x py-20 sm:py-28">
        <div className="max-w-2xl">
          <motion.p
            {...fadeUp(0.1)}
            className="mb-5 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.35em] text-gold-300 sm:text-xs"
          >
            <span className="h-px w-10 bg-gold-400" />
            Natural Botanical Powders
          </motion.p>

          <motion.h1
            {...fadeUp(0.25)}
            className="!text-cream-50 text-[2.6rem] font-semibold leading-[1.08] sm:text-6xl lg:text-7xl"
          >
            Pure by Nature,
            <br />
            <span className="italic text-gold-300">Mindful</span> by Choice
          </motion.h1>

          <motion.p
            {...fadeUp(0.4)}
            className="mt-6 max-w-xl text-base leading-relaxed text-cream-100/85 sm:text-lg"
          >
            Premium plant-based powders inspired by purity, simplicity and mindful
            living. Neem, Moringa, Rose, Orange Peel and Blue Pea, carefully
            prepared from nature to your daily ritual.
          </motion.p>

          <motion.div {...fadeUp(0.55)} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button to="/products" variant="gold" size="lg" icon={ArrowRight} iconPosition="right">
              Explore Powders
            </Button>
            <Button
              href={getWhatsAppLink()}
              variant="outlineLight"
              size="lg"
              icon={MessageCircle}
            >
              Order on WhatsApp
            </Button>
          </motion.div>

          {/* Highlights */}
          <motion.ul
            {...fadeUp(0.7)}
            className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-cream-100/80"
          >
            {highlights.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon size={16} className="text-gold-400" strokeWidth={1.6} />
                {label}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-3 sm:bottom-8">
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={`Show slide ${index + 1}`}
            className="group relative h-6 w-10 sm:w-14"
          >
            <span className="absolute left-0 right-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/30">
              {index === current && (
                <motion.span
                  key={`progress-${current}`}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: SLIDE_DURATION / 1000, ease: "linear" }}
                  className="block h-full rounded-full bg-gold-400"
                />
              )}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}