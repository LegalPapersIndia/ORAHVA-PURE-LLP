// import { useEffect, useState } from "react";
// import { Link, NavLink, useLocation } from "react-router-dom";
// import { AnimatePresence, motion } from "framer-motion";
// import { Menu, X, MessageCircle, Leaf } from "lucide-react";
// import { siteConfig, getWhatsAppLink } from "../../config/siteConfig";

// // Drop your logo at public/images/logo.png and it will replace the text logo automatically
// const LOGO_SRC = "/images/logo.png";

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [logoFailed, setLogoFailed] = useState(false);
//   const location = useLocation();

//   // Shrink the navbar slightly once the page is scrolled
//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 20);
//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   // Close the mobile menu on route change
//   useEffect(() => {
//     setIsOpen(false);
//   }, [location.pathname]);

//   // Lock body scroll while the mobile menu is open
//   useEffect(() => {
//     document.body.style.overflow = isOpen ? "hidden" : "";
//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [isOpen]);

//   const desktopLinkClass = ({ isActive }) =>
//     `group relative py-2 text-[13px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
//       isActive ? "text-gold-300" : "text-cream-100/80 hover:text-gold-300"
//     }`;

//   return (
//     <header
//       className={`sticky top-0 z-50 w-full bg-berry-700/95 backdrop-blur-lg transition-all duration-500 ${
//         scrolled ? "shadow-[0_10px_30px_-10px_rgba(51,23,31,0.6)]" : ""
//       }`}
//     >
//       <div
//         className={`container-x flex items-center justify-between transition-all duration-500 ${
//           scrolled ? "h-14" : "h-16 sm:h-[4.5rem]"
//         }`}
//       >
//         {/* Logo */}
//         <Link
//           to="/"
//           aria-label={`${siteConfig.brandName} home`}
//           className="flex items-center gap-2.5"
//         >
//           {!logoFailed ? (
//             <img
//               src={LOGO_SRC}
//               alt={siteConfig.brandName}
//               onError={() => setLogoFailed(true)}
//               className={`w-auto transition-all duration-500 ${
//                 scrolled ? "h-9" : "h-10 sm:h-11"
//               }`}
//             />
//           ) : (
//             <>
//               <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/60 text-gold-300 sm:h-10 sm:w-10">
//                 <Leaf size={18} strokeWidth={1.5} />
//               </span>
//               <span className="font-heading text-2xl font-semibold uppercase tracking-[0.3em] text-cream-50 sm:text-[1.7rem]">
//                 Orahva
//               </span>
//             </>
//           )}
//         </Link>

//         {/* Desktop links */}
//         <nav className="hidden items-center gap-10 lg:gap-12 md:flex" aria-label="Main navigation">
//           {siteConfig.navLinks.map((link) => (
//             <NavLink
//               key={link.path}
//               to={link.path}
//               end={link.path === "/"}
//               className={desktopLinkClass}
//             >
//               {({ isActive }) => (
//                 <>
//                   {link.label}
//                   <span
//                     className={`absolute -bottom-0.5 left-1/2 h-px -translate-x-1/2 bg-gold-400 transition-all duration-300 ${
//                       isActive ? "w-full" : "w-0 group-hover:w-full"
//                     }`}
//                   />
//                 </>
//               )}
//             </NavLink>
//           ))}
//         </nav>

//         {/* Desktop CTA */}
//         <a
//           href={getWhatsAppLink()}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-6 py-2.5 text-[13px] font-semibold uppercase tracking-wider text-berry-800 shadow-[0_8px_24px_-8px_rgba(201,162,77,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-8px_rgba(201,162,77,0.9)] md:inline-flex"
//         >
//           <MessageCircle size={16} />
//           Order Now
//         </a>

//         {/* Mobile toggle */}
//         <button
//           type="button"
//           onClick={() => setIsOpen((prev) => !prev)}
//           aria-label={isOpen ? "Close menu" : "Open menu"}
//           aria-expanded={isOpen}
//           className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/40 text-gold-300 transition-colors hover:bg-white/10 md:hidden"
//         >
//           <AnimatePresence mode="wait" initial={false}>
//             <motion.span
//               key={isOpen ? "close" : "open"}
//               initial={{ rotate: -90, opacity: 0 }}
//               animate={{ rotate: 0, opacity: 1 }}
//               exit={{ rotate: 90, opacity: 0 }}
//               transition={{ duration: 0.2 }}
//               className="flex"
//             >
//               {isOpen ? <X size={20} /> : <Menu size={20} />}
//             </motion.span>
//           </AnimatePresence>
//         </button>
//       </div>

//       {/* Gold gradient line at the bottom */}
//       <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-400/70 to-transparent" />

//       {/* Mobile menu */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: "auto" }}
//             exit={{ opacity: 0, height: 0 }}
//             transition={{ duration: 0.35, ease: "easeInOut" }}
//             className="overflow-hidden bg-berry-800 md:hidden"
//           >
//             <nav className="container-x flex flex-col py-5" aria-label="Mobile navigation">
//               {siteConfig.navLinks.map((link, index) => (
//                 <motion.div
//                   key={link.path}
//                   initial={{ opacity: 0, x: -16 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: 0.06 * index + 0.1 }}
//                 >
//                   <NavLink
//                     to={link.path}
//                     end={link.path === "/"}
//                     className={({ isActive }) =>
//                       `flex items-center justify-between border-b border-white/10 py-4 font-heading text-2xl transition-colors ${
//                         isActive ? "text-gold-300" : "text-cream-100/85"
//                       }`
//                     }
//                   >
//                     {({ isActive }) => (
//                       <>
//                         {link.label}
//                         {isActive && (
//                           <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
//                         )}
//                       </>
//                     )}
//                   </NavLink>
//                 </motion.div>
//               ))}

//               <motion.a
//                 href={getWhatsAppLink()}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.5 }}
//                 className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-berry-800 shadow-card"
//               >
//                 <MessageCircle size={18} />
//                 Order on WhatsApp
//               </motion.a>
//             </nav>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }



import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, MessageCircle, Leaf } from "lucide-react";
import { siteConfig, getWhatsAppLink } from "../../config/siteConfig";

// Logo image at public/images/logo.png (brand name text is always shown beside it)
const LOGO_SRC = "/images/logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const location = useLocation();

  // Shrink the navbar slightly once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const desktopLinkClass = ({ isActive }) =>
    `group relative py-2 text-[13px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
      isActive ? "text-gold-300" : "text-cream-100/80 hover:text-gold-300"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-berry-700/95 backdrop-blur-lg transition-all duration-500 ${
        scrolled ? "shadow-[0_10px_30px_-10px_rgba(51,23,31,0.6)]" : ""
      }`}
    >
      <div
        className={`container-x flex items-center justify-between transition-all duration-500 ${
          scrolled ? "h-14" : "h-16 sm:h-[4.5rem]"
        }`}
      >
        {/* Logo + brand name */}
        <Link
          to="/"
          aria-label={`${siteConfig.brandName} home`}
          className="flex items-center gap-3"
        >
          {!logoFailed ? (
            <img
              src={LOGO_SRC}
              alt=""
              aria-hidden="true"
              onError={() => setLogoFailed(true)}
              className={`w-auto rounded-full transition-all duration-500 ${
                scrolled ? "h-9" : "h-10 sm:h-11"
              }`}
            />
          ) : (
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/60 text-gold-300 sm:h-10 sm:w-10">
              <Leaf size={18} strokeWidth={1.5} />
            </span>
          )}

          <span
            className={`font-heading font-semibold uppercase tracking-[0.3em] text-cream-50 transition-all duration-500 ${
              scrolled ? "text-xl sm:text-[1.4rem]" : "text-xl sm:text-[1.6rem]"
            }`}
          >
            Orahva
          </span>
        </Link>

        {/* Desktop links */}
        <nav className="hidden items-center gap-10 lg:gap-12 md:flex" aria-label="Main navigation">
          {siteConfig.navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={desktopLinkClass}
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={`absolute -bottom-0.5 left-1/2 h-px -translate-x-1/2 bg-gold-400 transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-6 py-2.5 text-[13px] font-semibold uppercase tracking-wider text-berry-800 shadow-[0_8px_24px_-8px_rgba(201,162,77,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-8px_rgba(201,162,77,0.9)] md:inline-flex"
        >
          <MessageCircle size={16} />
          Order Now
        </a>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/40 text-gold-300 transition-colors hover:bg-white/10 md:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isOpen ? "close" : "open"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      {/* Gold gradient line at the bottom */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-400/70 to-transparent" />

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden bg-berry-800 md:hidden"
          >
            <nav className="container-x flex flex-col py-5" aria-label="Mobile navigation">
              {siteConfig.navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * index + 0.1 }}
                >
                  <NavLink
                    to={link.path}
                    end={link.path === "/"}
                    className={({ isActive }) =>
                      `flex items-center justify-between border-b border-white/10 py-4 font-heading text-2xl transition-colors ${
                        isActive ? "text-gold-300" : "text-cream-100/85"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {link.label}
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
                        )}
                      </>
                    )}
                  </NavLink>
                </motion.div>
              ))}

              <motion.a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-berry-800 shadow-card"
              >
                <MessageCircle size={18} />
                Order on WhatsApp
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}