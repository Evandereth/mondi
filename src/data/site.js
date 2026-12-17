/* ---------- IMAGES ----------
   null  -> black background fallback
   path  -> the <img> is rendered (put files in /public/images) */
export const images = {
  hero: null,                              // "/images/hero.jpg"
  aboutHome: null,                         // "/images/about-home.jpg"
  aboutProfile: "/mondi-about-graphic.png",
  services: [null, null, null],            // one per service card
};

/* ---------- FORM / MAP ---------- */
export const formEndpoint = "https://formspree.io/f/YOUR_FORM_ID";
export const mapEmbedUrl = null; // paste the Google Maps embed URL here

/* ---------- NAV ---------- */
export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/#services", label: "Services" },
  // { to: "/#clients", label: "Clients" },
  // { to: "/contact", label: "Contact" },
];

/* ---------- CONTACT ---------- */
export const contactInfo = [
  { icon: "◉", label: "Office Address", value: "[Office address, City, Nigeria]" },
  { icon: "✆", label: "Phone", value: "[Phone number]" },
  { icon: "✉", label: "Email", value: "[Email address]" },
  { icon: "◷", label: "Working Hours", value: "[Mon – Fri, 8:00am – 5:00pm]" },
];

/* ---------- HOME ---------- */
export const stats = [
  { n: 30, suffix: "+", label: "Years of experience" },
  { n: 3, label: "Core business sectors" },
  { text: "Nationwide", label: "Delivery network" },
  { text: "Corporate", label: "& government clients" },
];

export const services = [
  {
    n: "01",
    title: "Oil & Gas Services",
    text: "Supply and distribution of petroleum products, including AGO (Diesel), PMS, and other refined products to industrial, corporate, and government clients.",
  },
  {
    n: "02",
    title: "Construction",
    text: "Execution of civil and building construction projects, delivering quality infrastructure on time and within budget.",
  },
  {
    n: "03",
    title: "Procurement & Supply",
    text: "Sourcing and delivery of materials, equipment, and general supplies to major corporations and government agencies.",
  },
];

export const whyMondi = [
  { n: "30+", title: "Years of experience", text: "Decades of industry experience." },
  { n: "01", title: "Trusted by the best", text: "Major corporates and government agencies." },
  { n: "02", title: "Operational strength", text: "Strong capacity and a nationwide delivery network." },
  { n: "03", title: "Quality & integrity", text: "Committed to quality and timely execution." },
];

export const clients = ["NNPC", "Hitech Ltd", "Diamond Bank"];

/* ---------- ABOUT ---------- */
export const expertise = [
  { n: "01", title: "Oil & Gas Services", text: "Supply and distribution of AGO (Diesel), PMS and other refined products to industrial, corporate and government clients." },
  { n: "02", title: "Construction", text: "Civil and building construction projects, delivered on time and within budget." },
  { n: "03", title: "Procurement & Supply", text: "Sourcing and delivery of materials, equipment and general supplies to major corporations and government agencies." },
];

export const commitments = [
  { n: "01", title: "Quality", text: "High standards on every project and supply." },
  { n: "02", title: "Integrity", text: "A trusted name with major institutions." },
  { n: "03", title: "Timely execution", text: "Delivered on schedule, nationwide." },
  { n: "30+", title: "Years of experience", text: "Industry know-how you can build on." },
];