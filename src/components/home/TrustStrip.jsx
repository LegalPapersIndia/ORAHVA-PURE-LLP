import { motion, useReducedMotion } from "framer-motion";
import { Leaf, Sprout, Heart, MapPin, MessageCircle, ShieldCheck } from "lucide-react";

const items = [
  { icon: Leaf, label: "Plant-Based Powders" },
  { icon: Sprout, label: "Single Ingredient" },
  { icon: Heart, label: "Made with Care" },
  { icon: MapPin, label: "Made in Kolkata" },
  { icon: ShieldCheck, label: "Nothing Artificial Added" },
  { icon: MessageCircle, label: "Order on WhatsApp" },
];

// One full set of items. It is rendered twice so the loop never shows a gap.
function Group({ hidden = false }) {
  return (
    <div
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
    >
      {items.map(({ icon: Icon, label }) => (
        <div key={label} className="flex items-center gap-10 sm:gap-14">
          <span className="flex items-center gap-2.5 whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.22em] text-berry-800 sm:text-[13px]">
            <Icon size={16} strokeWidth={1.8} />
            {label}
          </span>
          {/* Small diamond separator */}
          <span className="h-1.5 w-1.5 rotate-45 bg-berry-800/50" />
        </div>
      ))}
    </div>
  );
}

export default function TrustStrip() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Why Orahva Pure"
      className="relative overflow-hidden border-y border-gold-300/60 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 py-4"
      style={{
        // Soft fade on both edges
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        maskImage:
          "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
      }}
    >
      <motion.div
        className="flex w-max"
        animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 32, ease: "linear", repeat: Infinity }}
      >
        <Group />
        <Group hidden />
      </motion.div>
    </section>
  );
}