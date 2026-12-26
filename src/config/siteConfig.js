export const siteConfig = {
  brandName: "Orahva Pure",
  legalName: "Orahva Pure LLP",
  tagline: "Nature, Kept Simple.",
  description:
    "Orahva Pure makes simple plant-based powders, prepared slowly and honestly, so you always know exactly what you are using.",

  whatsappNumber: "918276068185",
  phoneDisplay: "+91 82760 68185",

  // Partner contact card on the Contact page (shown only when partnerPhone is filled)
  partnerName: "Call us",
  partnerPhone: "+917595902445", // digits only with country code, e.g. "919XXXXXXXXX"
  partnerPhoneDisplay: "+91 7595902445", // e.g. "+91 9XXXX XXXXX"

  email: "orahvapure@gmail.com",
  city: "Kolkata, West Bengal",
  address: "Kolkata, West Bengal",

  // Replace these generic links with the client's real profile links
  socialLinks: [
    { name: "Instagram", url: "https://www.instagram.com/orahvapure?evlk=MzZkNGxrOHRlcmw4" },
    { name: "Facebook", url: "https://www.facebook.com/share/1SsCVV3WSo/" },
    // { name: "X", url: "https://x.com/" },
    // { name: "LinkedIn", url: "https://www.linkedin.com/" },
  ],

  navLinks: [
    { label: "Home", path: "/" },
    { label: "Products", path: "/products" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ],
};

// Helper to build a WhatsApp link with a pre-filled message
export const getWhatsAppLink = (
  message = "Hi, I would like to know more about Orahva Pure products."
) =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;