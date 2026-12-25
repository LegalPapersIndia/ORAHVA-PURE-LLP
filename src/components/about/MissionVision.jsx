import { motion } from "framer-motion";
import { Heart, Compass, Check } from "lucide-react";

const items = [
  {
    icon: Heart,
    label: "Our Mission",
    title: "Make Everyday Wellness Simple Again",
    text: "To give every family simple, honest ingredients they can trust, made with patience and care, so you never have to wonder what you are putting on your skin or into your day.",
    points: [
      "Honest ingredients, nothing hidden",
      "Made slowly, never rushed",
      "A real person on WhatsApp for every order",
    ],
  },
  {
    icon: Compass,
    label: "Our Vision",
    title: "A Trusted Name in Every Home",
    text: "To grow from a small brand in Kolkata into a name that families across India and beyond turn to for pure, plant-based wellness, and to bring more people closer to nature along the way.",
    points: [
      "More plant-based essentials over time",
      "Families across India and beyond",
      "A brand people trust for years to come",
    ],
  },
];

export default function MissionVision() {
  return (
    <section className="section-y bg-blush-50">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {items.map(({ icon: Icon, label, title, text, points }, index) => (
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

              <p className="text-sm leading-relaxed text-cream-100/80 sm:text-base">{text}</p>

              <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                {points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-cream-100/85"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-400 text-berry-800">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}