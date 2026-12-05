// Central place for all company details. Update here and every page follows.

export const site = {
  name: "Wrendford Technologies LLP",
  shortName: "Wrendford",
  // TODO: confirm the real email address with the client.
  // The brief says "Info@wrendford Technologies", which is not a valid address.
  email: "info@wrendfordtechnologies.com",
  phone: "+91-9877959299",
  phoneHref: "tel:+919877959299",
  hours: "Monday – Friday: 9:00 AM – 6:00 PM",
  address: {
    line1: "GR Tower, 4th Floor, Plot No. D-258",
    line2: "Phase 8A, Sector 75 Industrial Area",
    line3: "Mohali, Godrej Chowk, Punjab – 140307",
  },
  mapQuery:
    "GR Tower, Plot No. D-258, Phase 8A, Sector 75 Industrial Area, Mohali, Punjab 140307",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Career", href: "/career" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
];

export const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

// TODO: replace "#" with the client's real social profile URLs.
export const socials = [
  { label: "LinkedIn", href: "#" },
  { label: "X (Twitter)", href: "#" },
  { label: "YouTube", href: "#" },
  { label: "Instagram", href: "#" },
];

// TODO: figures from the design mockup — confirm the real numbers with the client.
export const stats = [
  { value: 100, suffix: "+", label: "Happy Clients" },
  { value: 3, suffix: "+", label: "Years of Excellence" },
  { value: 99, suffix: "%", label: "Client Satisfaction" },
];

export type ServiceItem = { title: string; text: string };
export type ServiceGroup = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  items: ServiceItem[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "it-services",
    tag: "A",
    title: "IT & Service-Based Projects",
    summary:
      "Scalable software, websites and infrastructure built around the way your business actually works.",
    items: [
      {
        title: "Custom Software Development",
        text: "Building scalable web and mobile applications tailored to your business workflows.",
      },
      {
        title: "Web Design & Development",
        text: "Creating responsive, fast, and secure websites that act as a strong foundation for your brand.",
      },
      {
        title: "Cloud & IT Consulting",
        text: "Expert guidance on cloud migration, infrastructure management, and IT strategy.",
      },
      {
        title: "Maintenance & Support",
        text: "Ongoing support to ensure your systems are always up and running.",
      },
    ],
  },
  {
    id: "digital-marketing",
    tag: "B",
    title: "Digital Marketing",
    summary:
      "Campaigns and content that build your brand community and turn attention into qualified leads.",
    items: [
      {
        title: "Social Media Marketing (SMM)",
        text: "Engaging content and strategies to build your brand community and drive engagement across Facebook, LinkedIn, and Instagram.",
      },
      {
        title: "Pay-Per-Click (PPC) Advertising",
        text: "High-converting ad campaigns on Google and social media to generate immediate leads.",
      },
      {
        title: "Content Marketing",
        text: "Strategic content creation that positions your brand as an industry authority.",
      },
      {
        title: "Email Marketing",
        text: "Targeted campaigns to nurture leads and retain customers.",
      },
    ],
  },
  {
    id: "seo",
    tag: "C",
    title: "SEO (Search Engine Optimization)",
    summary:
      "Sustainable organic visibility — from technical foundations to local “near me” dominance.",
    items: [
      {
        title: "On-Page SEO",
        text: "Optimizing website structure, content, and meta tags for maximum relevance.",
      },
      {
        title: "Off-Page SEO",
        text: "Building high-quality backlinks to increase domain authority.",
      },
      {
        title: "Technical SEO",
        text: "Ensuring your website meets all technical requirements for fast indexing and crawling.",
      },
      {
        title: "Local SEO",
        text: "Helping local businesses dominate the “Near Me” search results.",
      },
    ],
  },
];

export const faqs = [
  {
    q: "Do you offer support after the project is complete?",
    a: "Yes, we offer comprehensive maintenance packages so your website, application or campaign keeps performing long after launch.",
  },
  {
    q: "How long does a typical SEO campaign take to show results?",
    a: "SEO is a long-term strategy; visible results typically appear within 3–6 months, depending on competition and the current state of your website.",
  },
  {
    q: "What is your pricing model?",
    a: "We offer both fixed-price models (for projects) and retainer-based models (for marketing and SEO).",
  },
];

// TODO: the name below comes from the design mockup — use real, client-approved testimonials before launch.
export const testimonials = [
  {
    quote:
      "Wrendford Technologies transformed our online presence. Their SEO team is top-notch.",
    name: "Rahul Sharma",
    role: "CEO, TechVista",
  },
  {
    quote: "[Add a second client testimonial here once approved by the client.]",
    name: "[Client Name]",
    role: "[Role], [Company]",
  },
];

export const jobs = [
  { title: "Full Stack Developer", exp: "2+ Years", location: "Mohali, Punjab", type: "Full-time" },
  { title: "SEO Specialist", exp: "1+ Years", location: "Mohali, Punjab", type: "Full-time" },
  { title: "Business Development Executive", exp: "Freshers / Experienced", location: "Mohali, Punjab", type: "Full-time" },
];
