// Content for the landing page.
// Products use the real jar labels. TODO: Makizi must confirm services, courses,
// testimonials and articles; those are still samples.

export const PRODUCTS = [
  { name: "Makizi Raw Honey", size: "220g", image: "/products/label-220g.webp", w: 702, h: 900 },
  { name: "Makizi Raw Honey", size: "361g", image: "/products/label-361g.webp", w: 643, h: 900 },
  { name: "Makizi Raw Honey", size: "510g", image: "/products/label-510g.webp", w: 620, h: 900 },
  { name: "Makizi Raw Honey", size: "700g", image: "/products/label-700g.webp", w: 505, h: 900 },
];

export const SERVICES = [
  {
    icon: "training",
    title: "Beekeeping Training",
    text: "Hands-on guidance for people starting out or growing an apiary.",
  },
  {
    icon: "apiary",
    title: "Apiary Setup",
    text: "Site selection, hives and equipment so your bees start strong.",
  },
  {
    icon: "consultancy",
    title: "Consultancy",
    text: "Practical advice for beekeeping projects and honey businesses.",
  },
  {
    icon: "processing",
    title: "Honey Processing",
    text: "Careful extraction and handling that protects quality.",
  },
  {
    icon: "packaging",
    title: "Honey Packaging",
    text: "Clean, labelled packaging that is ready for the shelf.",
  },
];

export const COURSES = [
  {
    title: "Beekeeping Basics",
    level: "Beginner",
    text: "Bee biology, hive types and your first season.",
    price: "Free",
  },
  {
    title: "Apiary Setup & Management",
    level: "Intermediate",
    text: "Plan, set up and look after a healthy apiary.",
    price: "Paid",
  },
  {
    title: "Honey Harvesting & Processing",
    level: "Intermediate",
    text: "Harvest, extract, filter and store honey well.",
    price: "Paid",
  },
];

export const WHY = [
  {
    icon: "pure",
    title: "Honest quality",
    text: "Raw honey handled with care from hive to jar.",
  },
  {
    icon: "people",
    title: "Real beekeeping",
    text: "We work with bees, not just bottles, and we share what we know.",
  },
  {
    icon: "learn",
    title: "Learn with us",
    text: "Structured courses that turn curiosity into practical skill.",
  },
  {
    icon: "impact",
    title: "Opportunity",
    text: "Beekeeping can create income. We help people get started.",
  },
];

export const TESTIMONIALS = [
  {
    quote: "Sample testimonial: the honey tastes the way honey should.",
    name: "Customer name",
    role: "Honey customer",
  },
  {
    quote: "Sample testimonial: the training made beekeeping feel doable.",
    name: "Student name",
    role: "Academy student",
  },
  {
    quote: "Sample testimonial: clear advice and a smooth setup.",
    name: "Client name",
    role: "Service client",
  },
];

// `image` tiles use real brand photos; the others are placeholders until photos are supplied.
export const GALLERY = [
  {
    label: "Honey, fresh from the hive",
    span: "col-span-2 row-span-2",
    tone: "bg-honey-400",
    image: "/brand/honey-dipper.webp",
  },
  { label: "Honeycomb", span: "", tone: "bg-gradient-to-br from-honey-300 to-honey-600" },
  { label: "The apiary", span: "", tone: "bg-gradient-to-br from-leaf-100 to-leaf-600" },
  { label: "Harvest day", span: "", tone: "bg-gradient-to-br from-honey-500 to-honey-800" },
  { label: "Training", span: "col-span-2", tone: "bg-gradient-to-br from-honey-100 to-honey-400" },
];

export const POSTS = [
  {
    category: "Beekeeping",
    title: "Five things to know before you keep your first hive",
    text: "A calm starting point for new beekeepers.",
  },
  {
    category: "Honey",
    title: "Raw honey and processed honey: what is the difference?",
    text: "What changes between the hive and the shelf.",
  },
  {
    category: "News",
    title: "Welcome to Makizi Academy",
    text: "What you can learn and how it works.",
  },
];
