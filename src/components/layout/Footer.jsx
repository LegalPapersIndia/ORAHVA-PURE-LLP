import { useState } from "react";
import { Link } from "react-router-dom";
import { Leaf, MapPin, Mail, Phone, Users, ArrowUp } from "lucide-react";
import { siteConfig } from "../../config/siteConfig";
import { products } from "../../data/productsData";
import SocialLinks from "../common/SocialLinks";

// Logo image at public/images/logo.png (brand name text is always shown beside it)
const LOGO_SRC = "/images/logo1.png";

export default function Footer() {
  const [logoFailed, setLogoFailed] = useState(false);
  const year = new Date().getFullYear();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const headingClass =
    "mb-5 font-heading text-xl font-semibold tracking-wide text-gold-300";
  const linkClass =
    "text-sm text-cream-100/75 transition-colors duration-300 hover:text-gold-300";

  return (
    <footer className="relative bg-berry-800 text-cream-100">
      {/* Gold gradient line at the top */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-400/70 to-transparent" />

      <div className="container-x py-14 sm:py-16 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.1fr_1.4fr] lg:gap-10">
          {/* Brand */}
          <div>
            <Link
              to="/"
              aria-label={`${siteConfig.brandName} home`}
              className="inline-flex items-center gap-3.5"
            >
              {!logoFailed ? (
                <img
                  src={LOGO_SRC}
                  alt=""
                  aria-hidden="true"
                  onError={() => setLogoFailed(true)}
                  className="h-14 w-auto rounded-full"
                />
              ) : (
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-400/60 text-gold-300">
                  <Leaf size={20} strokeWidth={1.5} />
                </span>
              )}

              {/* Brand name font comes from --font-brand in index.css */}
              <span className="font-brand text-2xl font-semibold uppercase tracking-[0.22em] text-cream-50 sm:text-3xl">
                Orahva
              </span>
            </Link>

            <p className="mt-5 font-heading text-xl italic text-gold-300">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream-100/70">
              {siteConfig.description}
            </p>

            {/* Social media */}
            <SocialLinks className="mt-7" />
          </div>

          {/* Quick links */}
          <div>
            <h3 className={headingClass}>Quick Links</h3>
            <ul className="space-y-3">
              {siteConfig.navLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/privacy-policy" className={linkClass}>
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className={headingClass}>Our Powders</h3>
            <ul className="space-y-3">
              {products.map((product) => (
                <li key={product.id}>
                  <Link to={`/products/${product.slug}`} className={linkClass}>
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className={headingClass}>Get in Touch</h3>
            <ul className="space-y-4 text-sm text-cream-100/75">
              <li className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-gold-400" />
                <span className="leading-relaxed">{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-gold-400" />
                <a
                  href={`tel:+${siteConfig.whatsappNumber}`}
                  className="transition-colors hover:text-gold-300"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </li>

              {/* Partner number (shown only when set in siteConfig.js) */}
              {siteConfig.partnerPhone && (
                <li className="flex items-center gap-3">
                  <Users size={18} className="shrink-0 text-gold-400" />
                  <a
                    href={`tel:+${siteConfig.partnerPhone}`}
                    className="transition-colors hover:text-gold-300"
                  >
                    {siteConfig.partnerPhoneDisplay || siteConfig.partnerPhone}
                  </a>
                </li>
              )}

              <li className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-gold-400" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all transition-colors hover:text-gold-300"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-5 text-center sm:flex-row sm:text-left">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
            <p className="text-xs tracking-wide text-cream-100/60">
              &copy; {year} {siteConfig.legalName}. All rights reserved.
            </p>
            <Link
              to="/privacy-policy"
              className="text-xs tracking-wide text-cream-100/70 underline-offset-4 transition-colors hover:text-gold-300 hover:underline"
            >
              Privacy Policy
            </Link>
            <p className="text-xs tracking-wide text-cream-100/60">
              Developed By{" "}
              <a
                href="https://www.legalpapersindia.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-300 hover:text-gold-300"
              >
                Legal Papers India
              </a>
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-cream-100/70 transition-colors hover:text-gold-300"
          >
            Back to top
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold-400/40 text-gold-300">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}