export const siteConfig = {
  brandName: "Orahva Pure",
  legalName: "Orahva Pure LLP",
  tagline: "Pure by Nature. Mindful by Choice.",
  description:
    "Orahva Pure is a natural wellness brand offering premium-quality plant-based powders, inspired by purity, simplicity and mindful living.",

  whatsappNumber: "918276068185",
  phoneDisplay: "+91 82760 68185",

  email: "orahvapure@gmail.com",
  city: "Kolkata, West Bengal",
  address:
    "Village - Goyalbati, Ucchepota, Narendrapur, District - South 24 Parganas, Kolkata - 700150",

      // Replace the "#" values with the client's real profile links
  socialLinks: [
    { name: "Instagram", url: "https://www.instagram.com/" },
    { name: "Facebook", url: "https://www.facebook.com/" },
    { name: "X", url: "https://x.com/" },
    { name: "LinkedIn", url: "https://www.linkedin.com/" },
  ],

  navLinks: [
    { label: "Home", path: "/" },
    { label: "Products", path: "/products" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ],
};

// Pre-filled WhatsApp link banane ka helper
export const getWhatsAppLink = (message = "Hi, I would like to know more about Orahva Pure products.") =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;