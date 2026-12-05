import { photos, type Photo } from "./images";
import { site } from "./site";

/* ───────────── Service detail pages (/services/[slug]) ───────────── */

export type ServiceDetail = {
  slug: string;
  hero: Photo;
  intro: string;
  itemPhotos: Photo[];
  benefits: string[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "it-services": {
    slug: "it-services",
    hero: photos.developers,
    intro:
      "From custom software to cloud infrastructure, our engineers design, build and maintain technology that fits the way your business works — not the other way round.",
    itemPhotos: [photos.code, photos.developer, photos.servers, photos.office],
    benefits: [
      "Scalable web and mobile applications built around your workflows",
      "Responsive, fast and secure websites",
      "Clear guidance on cloud migration and IT strategy",
      "Ongoing maintenance so your systems stay up and running",
    ],
  },
  "digital-marketing": {
    slug: "digital-marketing",
    hero: photos.meeting,
    intro:
      "Strategic, data-driven campaigns across social, search and email that build your brand community and turn attention into qualified leads.",
    itemPhotos: [photos.socialMedia, photos.dashboard, photos.writing, photos.workspace],
    benefits: [
      "Engaging social content across Facebook, LinkedIn and Instagram",
      "High-converting PPC campaigns on Google and social media",
      "Content that positions your brand as an industry authority",
      "Targeted email campaigns that nurture and retain customers",
    ],
  },
  seo: {
    slug: "seo",
    hero: photos.analytics,
    intro:
      "Sustainable organic growth — from technical foundations and on-page optimisation to authority-building backlinks and local “near me” visibility.",
    itemPhotos: [photos.workspace, photos.handshake, photos.code, photos.map],
    benefits: [
      "Website structure, content and meta tags optimised for relevance",
      "High-quality backlinks that grow domain authority",
      "Technical fixes for fast crawling and indexing",
      "Local SEO that puts you in “near me” results",
    ],
  },
};

export const process = [
  { step: "01", title: "Discover", text: "We learn your business, goals and audience." },
  { step: "02", title: "Plan", text: "A clear roadmap, scope and timeline you sign off." },
  { step: "03", title: "Build & Launch", text: "Design, development and campaign execution." },
  { step: "04", title: "Support & Grow", text: "Reporting, maintenance and continuous improvement." },
];

/* ───────────── Portfolio ───────────── */

// TODO: sample projects — replace titles, descriptions and photos with the client's real work.
// Only the two results marked "fromBrief" come from the client's content plan.
export const projects = [
  {
    title: "E-commerce Platform Development",
    client: "[Client Name]",
    category: "Web Development",
    photo: photos.ecommerce,
    text: "A fast, secure online store with a custom checkout and inventory integration.",
    result: "50% increase in sales",
    fromBrief: true,
  },
  {
    title: "SEO Strategy",
    client: "[Client Name]",
    category: "SEO",
    photo: photos.analytics,
    text: "Technical clean-up, content optimisation and link building for a service business.",
    result: "#1 on Google for target keywords",
    fromBrief: true,
  },
  {
    title: "Business Dashboard",
    client: "[Client Name]",
    category: "Custom Software",
    photo: photos.dashboard,
    text: "A real-time reporting dashboard that brings sales and operations data together.",
  },
  {
    title: "Mobile App",
    client: "[Client Name]",
    category: "Mobile App",
    photo: photos.mobile,
    text: "A cross-platform customer app with bookings, payments and push notifications.",
  },
  {
    title: "Social Media Campaign",
    client: "[Client Name]",
    category: "Digital Marketing",
    photo: photos.socialMedia,
    text: "An always-on social and paid campaign to grow brand awareness and leads.",
  },
  {
    title: "Cloud Migration",
    client: "[Client Name]",
    category: "Cloud & IT Consulting",
    photo: photos.servers,
    text: "Moving legacy systems to the cloud with zero planned downtime.",
  },
];

/* ───────────── FAQ page ───────────── */

export const faqGroups = [
  {
    title: "Working with us",
    items: [
      {
        q: "Do you offer support after the project is complete?",
        a: "Yes, we offer comprehensive maintenance packages so your website, application or campaign keeps performing long after launch.",
      },
      {
        q: "What is your pricing model?",
        a: "We offer both fixed-price models (for projects) and retainer-based models (for marketing and SEO).",
      },
      {
        q: "How quickly will you respond to my enquiry?",
        a: "We usually respond within 24 business hours.",
      },
    ],
  },
  {
    title: "Services",
    items: [
      {
        q: "What services do you offer?",
        a: "IT & service-based projects (custom software, web design & development, cloud & IT consulting, maintenance), digital marketing (SMM, PPC, content and email marketing) and SEO (on-page, off-page, technical and local).",
      },
      {
        q: "How long does a typical SEO campaign take to show results?",
        a: "SEO is a long-term strategy; visible results typically appear within 3–6 months.",
      },
    ],
  },
  {
    title: "Company",
    items: [
      { q: "Where is your office?", a: `${site.address.line1}, ${site.address.line2}, ${site.address.line3}.` },
      { q: "What are your business hours?", a: site.hours + "." },
      {
        q: "Are you hiring?",
        a: `We are always looking for passionate people. See our Career page or email your resume to ${site.email} with the subject “Application for [Job Title]”.`,
      },
    ],
  },
];
