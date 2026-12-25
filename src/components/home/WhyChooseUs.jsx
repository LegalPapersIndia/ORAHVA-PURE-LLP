import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Sprout, MessageCircle } from "lucide-react";
import SectionTitle from "../common/SectionTitle";

const features = [
  {
    icon: Leaf,
    title: "Pure, Nothing Added",
    text: "Every powder is made from a single natural ingredient, so you get nothing but the plant itself.",
  },
  {
    icon: ShieldCheck,
    title: "No Additives",
    text: "No artificial colours, fragrances, fillers or preservatives. Just honest, plant-based goodness.",
  },
  {
    icon: Sprout,
    title: "Carefully Prepared",
    text: "Selected, dried and finely ground with care to keep the natural colour, aroma and character.",
  },
  {
    icon: MessageCircle,
    title: "Easy WhatsApp Ordering",
    text: "Pick your powder and order directly on WhatsApp. Simple, quick and personal.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-y relative isolate overflow-hidden bg-[#243D2D]">
      {/* Decorative background */}
      <Leaf
        aria-hidden="true"
        strokeWidth={0.6}
        className="pointer-events-none absolute -left-16 top-10 -z-10 h-72 w-72 rotate-[-25deg] text-gold-400/10 sm:h-96 sm:w-96"
      />
      <Leaf
        aria-hidden="true"
        strokeWidth={0.6}
        className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-80 w-80 rotate-[35deg] text-gold-400/10 sm:h-[26rem] sm:w-[26rem]"
      />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-berry-500/30 blur-3xl" />

      <div className="container-x">
        <SectionTitle
          light
          eyebrow="Why Orahva Pure"
          title="Simple. Pure. Honest."
          subtitle="We believe the best ingredients need nothing extra. Here is what you can expect from every Orahva Pure powder."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {features.map(({ icon: Icon, title, text }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-colors duration-500 hover:border-gold-400/50 hover:bg-white/[0.08]"
            >
              {/* Number */}
              <span className="absolute right-5 top-4 font-heading text-5xl font-semibold text-white/[0.06] transition-colors duration-500 group-hover:text-gold-400/20">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Icon */}
              <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-gold-400/40 bg-gradient-to-br from-gold-400/20 to-transparent text-gold-300 transition-all duration-500 group-hover:scale-110 group-hover:border-gold-400 group-hover:bg-gold-400 group-hover:text-berry-800">
                <Icon size={24} strokeWidth={1.5} />
              </span>

              <h3 className="mt-6 text-2xl font-semibold !text-cream-50">{title}</h3>

              <span className="my-3 block h-px w-10 bg-gold-400 transition-all duration-500 group-hover:w-20" />

              <p className="text-sm leading-relaxed text-cream-100/70">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}