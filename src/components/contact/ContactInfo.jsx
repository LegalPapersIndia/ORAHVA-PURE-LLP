import { motion } from "framer-motion";
import { MapPin, Phone, Mail, MessageCircle, Users } from "lucide-react";
import { siteConfig, getWhatsAppLink } from "../../config/siteConfig";

const cards = [
  {
    icon: Phone,
    label: "Call Us",
    value: siteConfig.phoneDisplay,
    href: `tel:+${siteConfig.whatsappNumber}`,
  },
  // Partner card is shown only when a partner phone number is set in siteConfig.js
  ...(siteConfig.partnerPhone
    ? [
        {
          icon: Users,
          label: siteConfig.partnerName || "Partner",
          value: siteConfig.partnerPhoneDisplay || siteConfig.partnerPhone,
          href: `tel:+${siteConfig.partnerPhone}`,
        },
      ]
    : []),
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with us",
    href: getWhatsAppLink(),
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: siteConfig.address,
  },
];

export default function ContactInfo() {
  return (
    <div className="space-y-4">
      {cards.map(({ icon: Icon, label, value, href, external }, index) => {
        const content = (
          <>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-400/50 text-gold-300 transition-all duration-500 group-hover:bg-gold-400 group-hover:text-berry-800">
              <Icon size={20} strokeWidth={1.5} />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">
                {label}
              </p>
              <p className="mt-1 break-words text-sm leading-relaxed text-cream-100/85">
                {value}
              </p>
            </div>
          </>
        );

        const className =
          "group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-500 hover:border-gold-400/50 hover:bg-white/[0.08]";

        return (
          <motion.div
            key={label}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            {href ? (
              <a
                href={href}
                className={className}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {content}
              </a>
            ) : (
              <div className={className}>{content}</div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}