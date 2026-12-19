import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "../../config/siteConfig";

export default function WhatsAppButton() {
  return (
    <motion.a
      href={getWhatsAppLink("Hi, I would like to know more about Orahva Pure products.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 15 }}
      className="group fixed bottom-5 right-5 z-40 flex items-center sm:bottom-7 sm:right-7"
    >
      {/* Label (desktop only, on hover) */}
      <span className="pointer-events-none mr-3 hidden whitespace-nowrap rounded-full bg-berry-700 px-4 py-2 text-xs font-medium tracking-wide text-cream-50 opacity-0 shadow-soft transition-all duration-300 group-hover:opacity-100 sm:block">
        Chat with us
      </span>

      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,0.7)] transition-transform duration-300 group-hover:scale-110">
        {/* Pulse ring */}
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
        <MessageCircle size={26} className="relative" />
      </span>
    </motion.a>
  );
}