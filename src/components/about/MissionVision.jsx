import { motion } from "framer-motion";
import { Target, Eye } from "lucide-react";

const items = [
  {
    icon: Target,
    label: "Our Mission",
    title: "Pure Botanicals for Everyday Rituals",
    text: "To bring honest, high-quality plant-based powders into everyday life, prepared with care and free from unnecessary additives.",
  },
  {
    icon: Eye,
    label: "Our Vision",
    title: "A More Mindful, Natural Way of Living",
    text: "To be a trusted name in natural wellness, inspiring people to slow down, choose simple ingredients and reconnect with nature.",
  },
];

export default function MissionVision() {
  return (
    <section className="section-y bg-blush-50">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {items.map(({ icon: Icon, label, title, text }, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="group relative overflow-hidden rounded-3xl bg-berry-700 p-8 text-cream-100 shadow-soft transition-transform duration-500 hover:-translate-y-2 sm:p-10"
            >
              <Icon
                aria-hidden="true"
                strokeWidth={0.6}
                className="pointer-events-none absolute -bottom-10 -right-10 h-56 w-56 text-gold-400/10 transition-transform duration-700 group-hover:scale-110"
              />
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-400/50 text-gold-300">
                <Icon size={24} strokeWidth={1.5} />
              </span>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
                {label}
              </p>
              <h3 className="mt-3 text-3xl font-semibold leading-snug !text-cream-50 sm:text-4xl">
                {title}
              </h3>
              <span className="my-4 block h-px w-12 bg-gold-400 transition-all duration-500 group-hover:w-24" />
              <p className="text-sm leading-relaxed text-cream-100/75 sm:text-base">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}