export type NavLink = {
  href: string;
  label: string;
};

export const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/certifications", label: "Certifications" },
  { href: "/other-work", label: "Other work" },
];

export type CardItem = {
  heading: string;
  subheading: string;
  description: string;
  initials: string;
  color: string;
};

export const experience: CardItem[] = [
  {
    heading: "Software Engineer | Manhattan Associates @ Atlanta, GA",
    subheading: "Aug 2025 - Jun 2026",
    description:
      "I was completely taken by the exceptional naming power and attention to detail from this service. I wanted to find a way to get attention for my creatures of great wonder and beauty in this world's great garden, and Namedly delivered.",
    initials: "MA",
    color: "bg-zinc-900",
  },
  {
    heading: "Software Engineering Intern | USAA @ Plano, TX",
    subheading: "May 2024 - Jul 2024",
    description:
      "I was completely taken by the exceptional naming power and attention to detail from this service. I wanted to find a way to get attention for my creatures of great wonder and beauty in this world's great garden, and Namedly delivered.",
    initials: "USAA",
    color: "bg-blue-950",
  },
  {
    heading: "Software Engineering Intern | Fidelity Investments @ Westlake, TX",
    subheading: "Jun 2023 - Aug 2023",
    description:
      "I was completely taken by the exceptional naming power and attention to detail from this service. I wanted to find a way to get attention for my creatures of great wonder and beauty in this world's great garden, and Namedly delivered.",
    initials: "FI",
    color: "bg-green-700",
  },
];

export const projects: CardItem[] = [
  {
    heading: "Personal Portfolio | Jun 2026 - Present",
    subheading: "Figma • TypeScript • Python • FastAPI • RAG • Claude Code",
    description:
      "I was completely taken by the exceptional naming power and attention to detail from this service. I wanted to find a way to get attention for my creatures of great wonder and beauty in this world's great garden, and Namedly delivered.",
    initials: "PP",
    color: "bg-sky-500",
  },
  {
    heading: "Emission Analyzer | Jan 2025 - May 2025",
    subheading: "Python • Django • Figma • PostgreSQL",
    description:
      "I was completely taken by the exceptional naming power and attention to detail from this service. I wanted to find a way to get attention for my creatures of great wonder and beauty in this world's great garden, and Namedly delivered.",
    initials: "EA",
    color: "bg-red-600",
  },
  {
    heading: "Emergency360 | Aug 2024 - Dec 2024",
    subheading: "PHP • MySQL",
    description:
      "I was completely taken by the exceptional naming power and attention to detail from this service. I wanted to find a way to get attention for my creatures of great wonder and beauty in this world's great garden, and Namedly delivered.",
    initials: "E360",
    color: "bg-orange-600",
  },
];

export const otherWork: CardItem[] = [
  {
    heading: "Google Business Analytics Case Competition | Mar 2025",
    subheading: "Business Analytics • Data Analytics",
    description:
      "I was completely taken by the exceptional naming power and attention to detail from this service. I wanted to find a way to get attention for my creatures of great wonder and beauty in this world's great garden, and Namedly delivered.",
    initials: "G",
    color: "bg-sky-500",
  },
];

export const certifications: CardItem[] = [];

export const aboutMe =
  "On the one hand, all you need to do is say what you mean, in your words, in your voice. On the other, there are so many rules to consider! Are you thinking of keywords you should rank for? Are you including links in your text to additional information? Do those links refer back to your own website, which helps boost your SEO? Is what you've written easy to scan? There's a theory that people read in an F-shape pattern, and that this should influence how you structure content on your website. Lots of ins and outs—it's no wonder writers rule the world.";
