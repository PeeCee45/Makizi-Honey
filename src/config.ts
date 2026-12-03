// Central place for links and contact details.
// Contact details below come from the jar label. Confirm them before launch.
export const SITE = {
  name: "Makizi Raw Honey",
  academyUrl: "https://academy.makizihoney.com",
  // International format without "+" (used for wa.me links). Leave empty to hide WhatsApp links.
  whatsappNumber: "2347035211909",
  phoneDisplay: "+234 703 521 1909",
  email: "contact@igb.com.ng",
  location: "Umunwoko Amizi, Ikwuano LGA, Abia State, Nigeria",
};

export function whatsappLink(message = "Hello Makizi, I would like to make an enquiry.") {
  if (!SITE.whatsappNumber) return "#contact";
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Shop", href: "#shop" },
  { label: "Services", href: "#services" },
  { label: "Academy", href: "#academy" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];
