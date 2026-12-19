export const images = {
  hero: null,
  aboutHome: "/mondi-about-graphic.png",
  aboutProfile: "/mondi-about-graphic.png",
};

export const formEndpoint = "/contact.php";
export const mapEmbedUrl = null;

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
];

export const contactDetails = {
  phone: "+2341234567890",
  whatsapp: "+2341234567890",
  email: "admin@mondienterprises.com",
  location: "Lagos, Nigeria",
};

export const contactInfo = [
  { icon: "01", label: "Phone", value: contactDetails.phone, href: `tel:${contactDetails.phone}` },
  { icon: "02", label: "Email", value: contactDetails.email, href: `mailto:${contactDetails.email}` },
  { icon: "03", label: "Location", value: contactDetails.location },
];

export const stats = [
  { icon: "experience", n: 30, suffix: "+", label: "Years of experience" },
  { icon: "sectors", n: 3, label: "Core business sectors" },
  { icon: "coverage", text: "Nationwide", label: "Delivery network" },
  { icon: "clients", text: "Corporate", label: "and government clients" },
];

export const services = [
  {
    n: "01",
    icon: "energy",
    title: "Oil & Gas Services",
    text: "Supply and distribution of petroleum products, including AGO (Diesel), PMS, and other refined products to industrial, corporate, and government clients.",
    details: ["AGO (Diesel) and PMS", "Refined petroleum products", "Industrial and institutional supply"],
    image: "/services/oil-gas.jpg",
    imageAlt: "Illustrative view of an oil refinery",
  },
  {
    n: "02",
    icon: "construction",
    title: "Construction",
    text: "Execution of civil and building construction projects, delivering quality infrastructure on time and within budget.",
    details: ["Civil construction", "Building projects", "Quality and timely execution"],
    image: "/services/coastal.jpg",
    imageAlt: "Road construction in progress at a work site",
  },
  {
    n: "03",
    icon: "supply",
    title: "Procurement & Supply",
    text: "Sourcing and delivery of materials, equipment, and general supplies to major corporations and government agencies.",
    details: ["Materials and equipment", "General supplies", "Nationwide delivery"],
    image: "/services/coastal1.jpg",
    imageAlt: "Truck and loader at a materials site",
  },
];

export const workGallery = [
  {
    image: "/services/coastal.jpg",
    alt: "Aerial view of paving equipment and crew laying a road surface.",
    category: "Construction",
    caption: "Road paving in progress",
    featured: true,
  },
  {
    image: "/services/coastal1.jpg",
    alt: "Dump truck and wheel loader at a sandy construction site.",
    category: "Procurement & Supply",
    caption: "Moving materials on site",
    featured: true,
  },
  {
    image: "/services/crd2.jpg",
    alt: "Aerial view of a highway and coastal development under construction.",
    category: "Construction",
    caption: "A road corridor taking shape",
    featured: true,
  },
  {
    image: "/services/crd.jpg",
    alt: "Aerial view of road paving equipment and workers.",
    category: "Construction",
    caption: "Roadwork from above",
  },
  {
    image: "/services/coastal2.jpg",
    alt: "Reach stacker operating at a site alongside trucks and barriers.",
    category: "Equipment",
    caption: "Heavy lifting operations",
  },
  {
    image: "/services/coastal3.jpg",
    alt: "Front-end loader working beside a mound of sand.",
    category: "Materials & Supply",
    caption: "Earthmoving equipment at work",
  },
  {
    image: "/services/coastal4.jpg",
    alt: "Dump trucks parked at a large open materials yard.",
    category: "Materials & Supply",
    caption: "Fleet at the materials site",
  },
  {
    image: "/services/site1.jpg",
    alt: "Wheel loader on open sandy ground at a materials site.",
    category: "Materials & Supply",
    caption: "Working across the site",
  },
  {
    image: "/services/site2.jpg",
    alt: "Dump truck travelling along a muddy worksite road.",
    category: "Logistics",
    caption: "Getting materials where they need to be",
  },
  {
    image: "/services/oil-gas.jpg",
    alt: "Illustrative view of an oil refinery with processing towers and pipes.",
    category: "Oil & Gas · Illustrative",
    caption: "Energy infrastructure",
  },
];

export const whyMondi = [
  { n: "30+", title: "Years of experience", text: "Decades of industry experience." },
  { n: "01", title: "Trusted by the best", text: "Major corporates and government agencies." },
  { n: "02", title: "Operational strength", text: "Strong capacity and a nationwide delivery network." },
  { n: "03", title: "Quality & integrity", text: "Committed to quality and timely execution." },
];

// Set logo to a public asset path to show an image instead of the client name.
export const clients = [
  { name: "NNPC Limited", logo: "/clients/nnpc-limited.png" },
  { name: "Hitech Construction Company Limited", logo: "/clients/hitech-logo.png" },
  { name: "Access Bank", logo: "/clients/access-bank.png" },
];

export const expertise = services.map(({ n, title, text }) => ({ n, title, text }));

export const commitments = [
  { n: "01", title: "Quality", text: "High standards on every project and supply." },
  { n: "02", title: "Integrity", text: "A trusted name with major institutions." },
  { n: "03", title: "Timely execution", text: "Delivered on schedule, nationwide." },
  { n: "30+", title: "Years of experience", text: "Industry know-how you can build on." },
];