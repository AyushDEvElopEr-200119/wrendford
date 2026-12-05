// Stock photography from Unsplash (free for commercial use under the Unsplash License).
// Swap any entry for the client's own photos later — e.g. "/images/office.jpg" placed in /public.

const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`;

export type Photo = { src: string; alt: string };

export const photos = {
  building: { src: u("1486406146926-c627a92ad1ab"), alt: "Modern glass office towers seen from below" },
  office: { src: u("1497366216548-37526070297c"), alt: "Bright modern office interior with workstations" },
  officeLobby: { src: u("1497366811353-6870744d04b2"), alt: "Open-plan office with meeting area" },
  team: { src: u("1522071820081-009f0129c71c"), alt: "Team collaborating around a table with laptops" },
  meeting: { src: u("1552664730-d307ca884978"), alt: "Team planning together in front of a whiteboard" },
  developers: { src: u("1551434678-e076c223a692"), alt: "Developers working together at their computers" },
  collaboration: { src: u("1531482615713-2afd69097998"), alt: "Colleagues discussing a project in the office" },
  handshake: { src: u("1521791136064-7986c2920216"), alt: "Business partners shaking hands" },
  presentation: { src: u("1542744173-8e7e53415bb0"), alt: "Presenting results to a client in a meeting room" },
  code: { src: u("1555066931-4365d14bab8c"), alt: "Source code on a laptop screen" },
  developer: { src: u("1573164713714-d95e436ab8d6"), alt: "Software engineer working on a laptop" },
  servers: { src: u("1558494949-ef010cbdcc31"), alt: "Cloud data-centre server racks" },
  analytics: { src: u("1460925895917-afdab827c52f"), alt: "Laptop showing website analytics charts" },
  dashboard: { src: u("1551288049-bebda4e38f71"), alt: "Business dashboard with charts on a screen" },
  workspace: { src: u("1432888498266-38ffec3eaf0a"), alt: "Workspace with laptop, notebook and coffee" },
  socialMedia: { src: u("1611162617213-7d7a39e9b1d7"), alt: "Social media apps on a smartphone" },
  mobile: { src: u("1512941937669-90a1b58e7e9c"), alt: "Mobile app open on a smartphone" },
  ecommerce: { src: u("1556742049-0cfed4f6a45d"), alt: "Customer paying online with a card and laptop" },
  writing: { src: u("1455390582262-044cdead277a"), alt: "Writing content at a desk" },
  map: { src: u("1524661135-423995f22d0b"), alt: "Map with location pins for local search" },
} satisfies Record<string, Photo>;
