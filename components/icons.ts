import {
  AppWindow,
  Cloud,
  Code2,
  FileText,
  Globe,
  Link2,
  Mail,
  MapPin,
  Megaphone,
  MousePointerClick,
  Search,
  Settings2,
  Share2,
  Wrench,
} from "lucide-react";

export const groupIcons = { "it-services": Code2, "digital-marketing": Megaphone, seo: Search } as const;

export const serviceIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "Custom Software Development": Code2,
  "Web Design & Development": AppWindow,
  "Cloud & IT Consulting": Cloud,
  "Maintenance & Support": Wrench,
  "Social Media Marketing (SMM)": Share2,
  "Pay-Per-Click (PPC) Advertising": MousePointerClick,
  "Content Marketing": FileText,
  "Email Marketing": Mail,
  "On-Page SEO": Globe,
  "Off-Page SEO": Link2,
  "Technical SEO": Settings2,
  "Local SEO": MapPin,
};
