export type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  image: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "1",
    title: "SocialNest",
    description:
      "Unified social media management platform. Create, schedule, and publish posts across Twitter, LinkedIn, and more with one click.",
    technologies: ["NextJs", "ReactJs", "NodeJs", "ExpressJs", "Zustand", "Prisma", "Motion"],
    liveUrl: "",
    githubUrl: "https://github.com/Shivanipalya26/SocialNest/",
    image: "/socialnest.png",
    featured: true,
  },
  {
    id: "2",
    title: "VoltKV-Go",
    description: "A Redis-inspired in-memory key-value data store, implemented in Go.",
    technologies: ["Go"],
    liveUrl: "",
    githubUrl: "https://github.com/Shivanipalya26/VoltKV-Go",
    image: "/voltkv.png",
  },
  {
    id: "3",
    title: "Aurena",
    description: "A high-performance, minimal terminal-based tool that converts images, GIFs, and videos to sixel graphics with optional audio playback support.",
    technologies: ["Rust"],
    liveUrl: "",
    githubUrl: "https://github.com/Shivanipalya26/aurena",
    image: "/aurena.png",
  },
  {
    id: "4",
    title: "Neonyx",
    description:
      "Neonyx is a sleek, terminal-styled chat interface built for AI interactions.",
    technologies: ["NextJs", "TypeScript", "Zustand", "TailwindCss"],
    liveUrl: "",
    githubUrl: "https://github.com/Shivanipalya26/Neonyx",
    image: "/neonyx.png",
  },
  {
    id: "5",
    title: "BlogScape",
    description:
      "A minimal blogging platform with Markdown support. Write, edit, and publish in a distraction-free environment.",
    technologies: ["ReactJs", "TypeScript", "Express", "NodeJs", "TailwindCss", "MongoDB"],
    liveUrl: "",
    githubUrl: "https://github.com/Shivanipalya26/BlogScape",
    image: "/blogscape.png",
  }
  // {
  //   id: "5",
  //   title: "Chat-Zone",
  //   description:
  //     "A real-time chat app with multiple rooms, built for instant, interactive conversations.",
  //   technologies: ["WebSockets", "ReactJs", "TypeScript", "NodeJs", "TailwindCss"],
  //   liveUrl: "",
  //   githubUrl: "https://github.com/Shivanipalya26/Real-time-chat",
  //   image: "/chatzone.png",
  // }
  // {
  //   id: "5",
  //   title: "InvoiceGen",
  //   description:
  //     "Create, preview, and download professional invoices with dynamic forms, live totals, and PDF export.",
  //   technologies: ["NextJs", "TypeScript", "PostgreSQL", "Prisma", "TailwindCss"],
  //   liveUrl: "",
  //   githubUrl: "https://github.com/Shivanipalya26/InvoiceGen",
  //   image: "",
  // },
];
