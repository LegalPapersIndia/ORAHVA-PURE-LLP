import { motion } from "framer-motion";
import { Leaf, Sun, Sparkles, Package } from "lucide-react";
import SectionTitle from "../common/SectionTitle";

const steps = [
  { icon: Leaf, title: "Selected", text: "Fresh leaves, petals, peels and flowers are carefully chosen." },
  { icon: Sun, title: "Dried", text: "Gently dried to keep their natural colour and aroma." },
  { icon: Sparkles, title: "Ground", text: "Finely ground into soft, smooth botanical powders." },
  { icon: Package, title: "Packed", text: "Packed with care so it reaches you pure and fresh." },
];

export default function Process() {
  return (
    <section className="section-y relative overflow-hidden bg-cream-100">
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-sage-100/60 blur-3xl" />

      <div className="container-x relative">
        <SectionTitle
          eyebrow="From Nature to You"
          title="How Our Powders Are Made"
          subtitle="A simple, careful process that lets the ingredient speak for itself."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              className="group relative rounded-3xl border border-blush-100 bg-cream-50 p-7 text-center shadow-card transition-all duration-500 hover:-translate-y-2 hover:border-gold-400/60 hover:shadow-soft"
            >
              <span className="absolute left-5 top-4 font-heading text-4xl font-semibold text-blush-200">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold-400/60 text-berry-600 transition-all duration-500 group-hover:bg-berry-600 group-hover:text-gold-300">
                <Icon size={26} strokeWidth={1.4} />
              </span>
              <h3 className="mt-5 text-2xl font-semibold">{title}</h3>
              <span className="mx-auto my-3 block h-px w-8 bg-gold-400 transition-all duration-500 group-hover:w-16" />
              <p className="text-sm leading-relaxed text-berry-700/75">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}